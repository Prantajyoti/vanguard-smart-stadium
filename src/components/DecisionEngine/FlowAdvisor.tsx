import React, { useState } from 'react';
import { useStadiumState } from '../../hooks/useStadiumState';
import { Card } from '../UI/Card';
import { 
  Cpu, 
  Clock, 
  CornerDownRight, 
  ArrowRight,
  Route,
  Activity
} from 'lucide-react';

export const FlowAdvisor: React.FC = () => {
  const { activeDecision, isLoading, askAdvisor } = useStadiumState();
  const [query, setQuery] = useState('');

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      askAdvisor(query);
      setQuery('');
    }
  };

  // Quick Action triggers
  const quickActions = [
    { label: "🍔 Find Food", query: "I'm hungry, show me concessions near my seat." },
    { label: "🚻 Restroom", query: "Show me the nearest restroom queue status." },
    { label: "♿ Lift/Elevator", query: "Where are the elevator lifts for Section 105?" },
    { label: "🚇 Exit & Metro", query: "Show me post-match exits and metro connection timings." },
    { label: "🚨 Lost Child", query: "My child is lost, alert security and show nearest point." }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* FLOW ADVISOR MAIN AI DECISION HUD CARD */}
      <Card style={{ 
        border: '1px solid rgba(34, 197, 94, 0.2)', 
        background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.9) 0%, rgba(3, 7, 18, 0.95) 100%)' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-accent)',
              boxShadow: '0 0 10px var(--color-accent)',
              display: 'inline-block'
            }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '14px', letterSpacing: '2px', color: 'var(--color-accent)' }}>
              FLOWADVISOR ACTIVE DECISION ENGINE
            </h3>
          </div>
          
          {isLoading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)' }} role="status" aria-live="polite">
              <span style={{ fontSize: '11px', fontFamily: 'var(--font-display)', animation: 'pulse 1.5s infinite' }}>REASONING...</span>
              <span className="sr-only">AI advisor is reasoning and processing stadium conditions.</span>
              <Activity size={14} style={{ animation: 'spin 2s linear infinite' }} />
            </div>
          )}
        </div>

         {activeDecision ? (
          <div role="status" aria-live="polite">
            {activeDecision.isDegraded && (
              <div style={{
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                padding: '12px 15px',
                borderRadius: 'var(--border-radius-md)',
                color: '#ef4444',
                fontSize: '12px',
                lineHeight: '1.4',
                marginBottom: '20px',
                fontWeight: 'bold',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <div>⚠️ DEGRADED LOCAL FALLBACK MODE</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 'normal' }}>
                  Live operational AI calculations are offline because the server lacks a valid GEMINI_API_KEY. Contextual timeline reasoning, congestion warnings, and weather routing are disabled.
                </div>
              </div>
            )}

            {/* Primary Decision Banner */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', borderBottom: '1px solid var(--card-border)', paddingBottom: '20px' }}>
              <div style={{ flex: '1', minWidth: '250px' }}>
                <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '1px' }}>Operational Decision Recommendation</span>
                <h2 style={{ fontSize: '22px', fontWeight: '800', lineHeight: '1.3', color: 'white' }}>{activeDecision.decision}</h2>
              </div>
              
              {/* Estimated time saved HUD widget */}
              {activeDecision.estimatedTimeSaved > 0 && (
                <div style={{
                  padding: '12px 20px',
                  borderRadius: 'var(--border-radius-md)',
                  background: 'rgba(34, 197, 94, 0.1)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  textAlign: 'center',
                  minWidth: '120px'
                }}>
                  <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-accent)', letterSpacing: '1px', marginBottom: '4px' }}>Time Saved</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '900', color: 'var(--color-accent)' }}>
                    +{activeDecision.estimatedTimeSaved}m
                  </span>
                </div>
              )}
            </div>

            {/* AI Reasoning Details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px', marginBottom: '20px' }}>
              <div>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                  <Cpu size={14} /> Fused Signal Reasoning
                </span>
                <p style={{ fontSize: '14px', lineHeight: '1.5', color: 'var(--text-primary)' }}>{activeDecision.reasoning}</p>
              </div>

              {/* Weather, Predictive, and Sustainability Context Signals */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '15px', 
                backgroundColor: 'rgba(0, 0, 0, 0.2)', 
                padding: '15px', 
                borderRadius: 'var(--border-radius-md)', 
                border: '1px solid var(--card-border)' 
              }}>
                {/* Weather Signal */}
                <div>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px', fontWeight: 'bold' }}>
                    ☀️ weather signal influence
                  </span>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '0' }}>
                    {activeDecision.weatherAlertFactor}
                  </p>
                </div>

                {/* Predictive Intelligence */}
                <div>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#a855f7', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px', fontWeight: 'bold' }}>
                    📈 predictive forecast trend
                  </span>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '0' }}>
                    {activeDecision.predictedCongestionTrend}
                  </p>
                </div>

                {/* Sustainability Advice */}
                <div>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', color: '#22c55e', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px', fontWeight: 'bold' }}>
                    🌱 eco sustainability choice
                  </span>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: '0' }}>
                    {activeDecision.sustainabilityTip}
                  </p>
                </div>
              </div>

              {/* Trade-offs pill */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', borderTop: '1px solid var(--card-border)', paddingTop: '15px' }}>
                <div>
                  <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>Trade-Offs</span>
                  <span style={{ 
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: '12px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                    color: 'var(--color-warning)'
                  }}>
                    {activeDecision.tradeOffs}
                  </span>
                </div>

                <div>
                  <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>Confidence Score</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ flex: '1', height: '6px', backgroundColor: 'var(--card-border)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ 
                        height: '100%', 
                        width: `${activeDecision.confidenceScore * 100}%`, 
                        backgroundColor: 'var(--color-accent)',
                        borderRadius: '3px'
                      }} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', color: 'var(--color-accent)', fontWeight: 'bold' }}>
                      {Math.round(activeDecision.confidenceScore * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Alternative Action */}
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '12px 15px', borderRadius: 'var(--border-radius-md)', border: '1px dashed var(--card-border)' }}>
                <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px', marginBottom: '4px' }}>Alternative Option</span>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{activeDecision.alternativeOption}</p>
              </div>

              {/* Active UI/UX Pro Max Rules HUD Indicator */}
              {activeDecision.activeDesignRules && (
                <div style={{ 
                  backgroundColor: 'rgba(34, 197, 94, 0.05)', 
                  padding: '12px 15px', 
                  borderRadius: 'var(--border-radius-md)', 
                  border: '1px solid rgba(34, 197, 94, 0.15)',
                  marginTop: '15px'
                }}>
                  <span style={{ display: 'block', fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-accent)', letterSpacing: '1.5px', marginBottom: '4px', fontWeight: 'bold' }}>
                    🟢 Grounded UI/UX Pro Max Design Guidelines
                  </span>
                  <p style={{ fontSize: '11px', color: 'var(--text-secondary)', margin: '0', fontFamily: 'var(--font-mono)', lineHeight: '1.4' }}>
                    {activeDecision.activeDesignRules}
                  </p>
                </div>
              )}
            </div>

            {/* Route step items */}
            {activeDecision.routeSteps && activeDecision.routeSteps.length > 0 && (
              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '15px', marginBottom: '20px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                  <Route size={14} /> Actionable Steps
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {activeDecision.routeSteps.map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <CornerDownRight size={14} style={{ color: 'var(--color-primary)', marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PERSONAL MATCH TIMELINE WIDGET */}
            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '15px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                <Clock size={14} /> Dynamic Personal Match Timeline
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
                
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '10px', borderRadius: 'var(--border-radius-sm)' }}>
                  <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Arrival</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'white' }}>{activeDecision.personalTimeline.bestArrivalTime}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '10px', borderRadius: 'var(--border-radius-sm)' }}>
                  <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Entry Gate</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'white' }}>{activeDecision.personalTimeline.bestEntryGate}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '10px', borderRadius: 'var(--border-radius-sm)' }}>
                  <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Food Time</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'white' }}>{activeDecision.personalTimeline.bestFoodTime}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '10px', borderRadius: 'var(--border-radius-sm)' }}>
                  <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Restroom Time</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'white' }}>{activeDecision.personalTimeline.bestRestroomTime}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '10px', borderRadius: 'var(--border-radius-sm)' }}>
                  <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Departure</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'white' }}>{activeDecision.personalTimeline.bestDepartureTime}</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--card-border)', padding: '10px', borderRadius: 'var(--border-radius-sm)' }}>
                  <span style={{ display: 'block', fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Transit</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'white' }}>{activeDecision.personalTimeline.bestTransitOption}</span>
                </div>

              </div>
            </div>

          </div>
        ) : (
          <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Activity size={32} style={{ display: 'block', margin: '0 auto 10px', opacity: '0.5' }} />
            <span>Select an action card or enter a query below to activate FlowAdvisor.</span>
          </div>
        )}
      </Card>

      {/* DYNAMIC QUERY INPUT & QUICK ACTION CHIPS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        {/* Quick action chips */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '5px' }}>
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => askAdvisor(action.query)}
              style={{
                whiteSpace: 'nowrap',
                padding: '6px 12px',
                borderRadius: '20px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--card-border)',
                color: 'white',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {action.label}
            </button>
          ))}
        </div>

        {/* Text entry bar */}
        <form onSubmit={handleQuerySubmit} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Ask FlowAdvisor (e.g. 'I want tacos', 'Take me to my seat', 'Where is the metro?')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Ask FlowAdvisor stadium engine query"
            style={{
              flex: '1',
              padding: '12px 15px',
              borderRadius: 'var(--border-radius-md)',
              backgroundColor: 'rgba(17, 24, 39, 0.6)',
              border: '1px solid var(--card-border)',
              color: 'white',
              outline: 'none',
              fontSize: '13px',
              transition: 'var(--transition-smooth)'
            }}
          />
          <button
            type="submit"
            style={{
              padding: '12px 20px',
              borderRadius: 'var(--border-radius-md)',
              backgroundColor: 'var(--color-primary)',
              border: 'none',
              color: '#000',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-smooth)'
            }}
          >
            Ask <ArrowRight size={16} />
          </button>
        </form>

      </div>

    </div>
  );
};
