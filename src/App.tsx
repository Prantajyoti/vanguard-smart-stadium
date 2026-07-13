import { StadiumProvider } from './context/StadiumContext';
import { LiveHUD } from './components/Dashboard/LiveHUD';
import { FlowAdvisor } from './components/DecisionEngine/FlowAdvisor';
import { ArenaMap } from './components/Map/ArenaMap';
import { Compass, ShieldCheck } from 'lucide-react';

function App() {
  return (
    <StadiumProvider>
      <div style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box'
      }}>
        
        {/* TOP GLOWING HEADER */}
        <header style={{
          padding: '20px 40px',
          borderBottom: '1px solid var(--card-border)',
          backgroundColor: 'rgba(3, 7, 18, 0.9)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '15px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid var(--color-accent)',
              borderRadius: 'var(--border-radius-sm)',
              padding: '6px',
              boxShadow: '0 0 10px rgba(34, 197, 94, 0.2)'
            }}>
              <Compass size={24} style={{ color: 'var(--color-accent)' }} />
            </div>
            <div>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: '900',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'white',
                margin: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                VANGUARD <span style={{ fontSize: '10px', backgroundColor: 'var(--color-accent)', color: 'black', padding: '2px 6px', borderRadius: '4px', verticalAlign: 'middle' }}>V2.5</span>
              </h1>
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                AI Match-Day Operational Decision Engine
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-muted)', border: '1px solid var(--card-border)', padding: '6px 12px', borderRadius: '20px' }}>
            <ShieldCheck size={14} style={{ color: 'var(--color-accent)' }} />
            <span>SECURE GEMINI PROXY SYSTEM ENABLED</span>
          </div>
        </header>

        {/* MAIN BODY DOCK GRID */}
        <main style={{
          flex: '1',
          padding: '30px 40px',
          display: 'grid',
          gridTemplateColumns: 'minmax(300px, 380px) 1fr',
          gap: '30px',
          maxWidth: '1440px',
          width: '100%',
          margin: '0 auto',
          boxSizing: 'border-box'
        }}>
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
