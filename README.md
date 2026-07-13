# Vanguard: FIFA 2026 Smart Stadium Match-Day Operational Decision Engine

Vanguard is an active, production-grade **Match-Day Operational Decision Engine** engineered for football fans attending the FIFA World Cup 2026 at **Estadio Azteca**. 

Vanguard is **not** a passive navigation map, nor is it a generic chatbot. While navigation is one of its capabilities, Vanguard serves as an active decision assistant that continuously fuses real-time stadium operations data (concession queues, gate blockages, match phases, transit frequency) to recommend time-saving, safe, and accessible actions for stadium attendees.

---

## 🏆 Hackathon Submission Details
- **Hackathon Challenge Name**: FIFA World Cup 2026 Smart Stadiums & Tournament Operations
- **Chosen Vertical / Persona**: Football Fan (with support for accessibility requirements)

---

## 📝 Problem Statement
During major tournament events like the FIFA World Cup, stadium attendees face significant operational friction. Static signage, standard map applications, and simple chatbots fail to solve overlapping, real-time problems. If a gate bottlenecks, a concession stand experiences a halftime queue surge, or a transit line goes down under sudden rain, fans are left stranded in long queues. The challenge is to build a Generative AI-enabled system that fuzes real-time telemetry, weather alerts, predictive forecasts, and accessibility constraints to guide fans proactively.

---

## 💡 Approach and Logic
Vanguard approaches stadium operations as a **fuzed constraint satisfaction problem**. Instead of treating navigation, queuing, safety, weather, and sustainability as isolated features, the engine feeds all signals into a single, unified context builder. The Gemini Decision Engine performs structured semantic reasoning over this multi-dimensional state to output optimized pathing, customized timeline recommendations, and safety-override instructions.

---

## 🛠️ How the Solution Works
Vanguard consists of a React client powered by a Node.js Express server. 
1. **Context Building**: The client collects user seat data, accessibility preferences, language selection, and simulated operational metrics (match phase, gate queues, restroom lines, weather conditions).
2. **AI Proxy Call**: This state is sent to the Express proxy `/api/decision` endpoint.
3. **Gemini Reasoning**: The server queries Gemini 2.5 Flash, feeding it the combined telemetry and strict formatting constraints.
4. **Interactive Dashboard**: The client renders the JSON response in the **FlowAdvisor** panel, plotting active routes on the interactive **SVG Arena Map** and showing a custom **Personal Match Timeline**.

---

## 🤖 How Generative AI is Used
Google Gemini 2.5 Flash is the core reasoning brain. Rather than generating raw conversational text, Gemini consumes a structured JSON schema template and outputs formatted parameters (`decision`, `targetLocationId`, `estimatedTimeSaved`, `confidenceScore`, `reasoning`, `personalTimeline`, `sustainabilityTip`, `weatherAlertFactor`, `predictedCongestionTrend`). 

This ensures:
- **Indentifiability**: Returns exact stadium coordinates and node IDs to draw overlays.
- **Deduplication**: Dynamically alters the best arrival, gate, food, and departure timings in the fan's timeline based on live transit backlogs and weather parameters.
- **Failover Safety**: If the API key is not supplied, a local mock reasoning engine ground truth simulates identical behavior.

---

## 🏗️ System Architecture & AI Pipeline

```
[Live Stadium Data & Operations Feeds] (Crowds, Gate Status, Queue Times, PA Announcements)
                 │
                 ▼
[Predictive Intelligence Layer] (Forecasts queue growth & congestion gradients)
                 │
                 ▼
[Context Builder (Express Backend)] (Consolidates ticket seats, alerts & accessibility profile)
                 │
                 ▼
[Prompt Builder (Express Backend)] (Generates prompt vectors & strict JSON schema constraints)
                 │
                 ▼
[Gemini Decision Engine] (Google Gemini 2.5 Flash performing operational reasoning)
                 │
                 ▼
[Validation Layer & Safety Guardrails] (Validates JSON structure & physical safety limits)
                 │
                 ▼
[Decision State Manager (React Context)] (Updates application state or invokes local mock fallbacks)
                 │
                 ▼
[FlowAdvisor (Presentation Panel)] (Organizes suggestions into actionable cards with time metrics)
                 │
                 ▼
[Live HUD / SVG Arena Map / Alerts Ticker] (Renders OLED layout and glowing active pathing overlay)
```

---

## 🌟 Key Features

1.  **AI Match Timeline**: Adaptive schedule recommending the best arrival times, gates, concession orders, restroom breaks, and transit choices based on live conditions.
2.  **Predictive Bottleneck Management**: Reasons about crowd gradients (e.g., halftime concessions) before queues form, preemptively routing fans away.
3.  **Weather-Aware Guidance**: Automatically reroutes to covered concourse corridors during rain and flags hydration stations during extreme heat.
4.  **AI-Driven Sustainability**: Guides fans to water refill stations, suggests eco-recycling bins, and recommends walking vs tournament shuttles to lower carbon footprints.
5.  **Interactive SVG Arena Map**: Custom glowing 2D Aztec floor plan mapping real-time gate densities, concession points, and path overlays.
6.  **Judge Simulator Control Panel**: Let evaluators cycle match phases, toggle weather/accessibility, and trigger emergency state alerts.

---

## 💻 Technologies Used
- **Frontend**: React, TypeScript, Vite, Lucide React Icons
- **Backend**: Node.js, Express, Cors, Dotenv
- **AI Models**: Google Gemini 2.5 Flash API
- **Testing**: Built-in native Node.js test runner and assertions (`node --test`)
- **Styling**: Vanilla CSS OLED glassmorphic stylesheet

---

## ⚙️ Installation & Local Setup

### Prerequisites
- Node.js (v18.0.0 or higher)

### Setup Steps
1. Navigate to the project directory:
   ```bash
   cd "c:/Users/Pinak/App Building/#5 Challenge 4"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your Gemini API key:
   - Create a `.env` file in the root folder.
   - Add: `GEMINI_API_KEY=your_actual_api_key_here`
   - *If no API key is supplied, Vanguard will automatically engage its high-fidelity mock decision engine.*
4. Start both the Express backend and the Vite frontend concurrently:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:3001` (Express server hosts the built React app).

---

## 🔒 Environment Variables
Configure these variables in your `.env` file:
- `GEMINI_API_KEY`: Google Gemini API key.
- `PORT`: Port to run the Express backend (default is `3001`).
- `UI_UX_PRO_MAX_SCRIPT_PATH`: *(Optional)* Path to the local python database search tool.

---

## 📦 Build & Deployment Instructions

### Production Build
To build the static assets and verify TypeScript type safety:
```bash
npm run build
```
This compiles the files into `dist/`.

### Vercel Readiness
Vanguard is pre-configured for instant deployment on Vercel:
- Production bundling compiles with zero errors.
- No broken imports or missing assets.
- To deploy, configure `Build Command: npm run build`, `Output Directory: dist`, and link your environment variable `GEMINI_API_KEY` in the Vercel dashboard.

---

## 📌 Assumptions Made
1. Estadio Azteca is equipped with IoT sensors to push real-time gate and queue telemetry to the server.
2. The user has access to a smartphone or mobile web browser to load the dashboard on match-days.
3. Access to public transit schedules and local weather feeds is available via API aggregators.
