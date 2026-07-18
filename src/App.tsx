import { StadiumProvider } from './context/StadiumContext';
import { LiveHUD } from './components/Dashboard/LiveHUD';
import { FlowAdvisor } from './components/DecisionEngine/FlowAdvisor';
import { ArenaMap } from './components/Map/ArenaMap';
import { Compass, ShieldCheck } from 'lucide-react';

function App() {
  return (
    <StadiumProvider>
      <div className="app-container">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        
        {/* TOP GLOWING HEADER */}
        <header className="app-header">
          <div className="logo-wrapper">
            <div className="logo-icon-bg">
              <Compass size={24} style={{ color: 'var(--color-accent)' }} />
            </div>
            <div>
              <h1 className="logo-title">
                VANGUARD <span className="version-badge">V2.5</span>
              </h1>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                AI Match-Day Operational Decision Engine
              </span>
            </div>
          </div>

          <div className="security-status-badge">
            <ShieldCheck size={14} style={{ color: 'var(--color-accent)' }} />
            <span>SECURE GEMINI PROXY SYSTEM ENABLED</span>
          </div>
        </header>

        {/* MAIN BODY DOCK GRID */}
        <main id="main-content" className="app-main">
          {/* LEFT SIDEBAR: Live Stats & Judge Simulation controls */}
          <section>
            <LiveHUD />
          </section>

          {/* RIGHT VIEW: FlowAdvisor & Dynamic SVG map */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <FlowAdvisor />
            <ArenaMap />
          </section>
        </main>

        {/* FOOTER */}
        <footer style={{
          padding: '20px 40px',
          borderTop: '1px solid var(--card-border)',
          textAlign: 'center',
          fontSize: '11px',
          color: 'var(--text-muted)'
        }}>
          Vanguard Decision Engine • Designed for FIFA World Cup 2026 Stadium Operations Challenge • Powered by Google Gemini AI
        </footer>

      </div>
    </StadiumProvider>
  );
}

export default App;
