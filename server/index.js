import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { fileURLToPath } from 'url';
import { generateDecision } from './services/gemini.js';

dotenv.config();

// Structured environment-aware lightweight logger
const logger = {
  info: (msg, meta = {}) => {
    if (process.env.NODE_ENV === 'production') {
      console.log(JSON.stringify({ level: 'info', message: msg, timestamp: new Date().toISOString(), ...meta }));
    } else {
      console.log(`[INFO] ${msg}`, Object.keys(meta).length ? meta : '');
    }
  },
  warn: (msg, meta = {}) => {
    if (process.env.NODE_ENV === 'production') {
      console.warn(JSON.stringify({ level: 'warn', message: msg, timestamp: new Date().toISOString(), ...meta }));
    } else {
      console.warn(`[WARN] ${msg}`, Object.keys(meta).length ? meta : '');
    }
  },
  error: (msg, err = null, meta = {}) => {
    const errorDetails = err ? { errorName: err.name, errorMessage: err.message, stack: err.stack } : {};
    if (process.env.NODE_ENV === 'production') {
      console.error(JSON.stringify({ level: 'error', message: msg, timestamp: new Date().toISOString(), ...errorDetails, ...meta }));
    } else {
      console.error(`[ERROR] ${msg}`, err ? err.message : '', Object.keys(meta).length ? meta : '');
    }
  }
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Secure security headers with CSP config
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "blob:"],
      connectSrc: ["'self'"]
    }
  }
}));

// API Rate Limiter to prevent exhaustion and wallet depletion
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many operational decision requests. Please slow down and try again later." }
});

app.use('/api/', apiLimiter);
app.use(compression());
const PORT = process.env.PORT || 3001;

// Secure CORS configuration
const defaultOrigins = [
  'http://localhost:3001',
  'http://localhost:3000',
  'http://127.0.0.1:3001',
  'http://127.0.0.1:3000'
];

const parseAllowedOrigins = () => {
  const envOrigins = process.env.CORS_ALLOWED_ORIGINS;
  if (!envOrigins) return defaultOrigins;
  const parsed = envOrigins.split(',').map(item => item.trim()).filter(Boolean);
  return [...new Set([...defaultOrigins, ...parsed])];
};

const allowedOrigins = parseAllowedOrigins();

app.use(cors({
  origin: (origin, callback) => {
    // Allow same-origin or localhost origins
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy (Unauthorized Origin)'));
    }
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10kb' })); // Mitigate huge payload attacks

// Inject Custom Security Headers (Helmet replacement)
app.use((req, res, next) => {
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'");
  next();
});

// Custom Memory-based API rate limiter (protects proxy from DDoS/exploitation)
const ipRequestCounts = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 45;

const rateLimiter = (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const now = Date.now();
  
  if (!ipRequestCounts.has(ip)) {
    ipRequestCounts.set(ip, []);
  }
  
  const timestamps = ipRequestCounts.get(ip).filter(t => now - t < RATE_LIMIT_WINDOW);
  timestamps.push(now);
  ipRequestCounts.set(ip, timestamps);
  
  if (timestamps.length > MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({ error: "Too many decision requests. Please wait before retrying." });
  }
  
  next();
};

app.use('/api/', rateLimiter);

// Input validation middleware
const validateDecisionRequest = (req, res, next) => {
  const { query, context } = req.body;

  if (typeof query !== 'string') {
    return res.status(400).json({ error: "Query must be a valid string" });
  }
  if (!context || typeof context !== 'object') {
    return res.status(400).json({ error: "Context object must be provided" });
  }

  next();
};

// API Endpoint for Operational Decisions
app.post('/api/decision', validateDecisionRequest, async (req, res) => {
  const { query, context } = req.body;
  
  try {
    const decisionResult = await generateDecision(query, context);
    res.json(decisionResult);
  } catch (error) {
    logger.error("Express routing error in /api/decision", error);
    res.status(500).json({ error: "Internal operational decision failure" });
  }
});

// Serve frontend build static files in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  logger.info(`Vanguard secure operational backend running on port ${PORT}`);
});
