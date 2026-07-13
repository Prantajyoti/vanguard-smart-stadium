import React, { useState } from 'react';
import { useStadiumState } from '../../hooks/useStadiumState';
import { Card } from '../UI/Card';
import type { UserProfile } from '../../types';
import { translations } from './translations';
import { 
  Accessibility, 
  AlertOctagon, 
  Clock,
  Volume2,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

/**
 * LiveHUD Component
 * 
 * Renders the primary operational control dashboard and simulator interface.
 * Houses simulated match phase controls, accessibility toggles, emergency protocols,
 * and real-time telemetry metrics (crowd flows, gate queue densities, restroom waits)
 * with translation support.
 */
export const LiveHUD: React.FC = () => {
  const { 
    userProfile, 
    stadiumState, 
    updateUserProfile, 
    updateMatchPhase, 
    updateWeather,
    triggerEmergency, 
    clearEmergency 
  } = useStadiumState();

  const isEmergency = stadiumState.activeAlerts.some(a => a.type === 'danger');
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'reports'>('overview');
  const [isHovered, setIsHovered] = useState(false);

  // Active translation selector
  const t = translations[userProfile.language] || translations.en;

  // Tab configurations matching the 21st.dev style component
  const tabStyles = (tabName: 'overview' | 'analytics' | 'reports') => ({
    padding: '8px 16px',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
    backgroundColor: activeTab === tabName ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
    border: 'none',
    color: activeTab === tabName ? 'white' : 'var(--text-secondary)',
    borderRadius: '20px',
    transition: 'var(--transition-smooth)'
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* SIMULATOR CONTROL DECK (For Hackathon Judges) */}
      <Card className="glass-panel" style={{ border: '1px solid rgba(56, 189, 248, 0.2)' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '13px', color: 'var(--color-primary)', letterSpacing: '2px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={16} /> {t.deckTitle}
        </h3>
        
        {/* Match Phase simulation */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>{t.phaseLabel}</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {(['Arrival', 'Pre-match', 'Halftime', 'Post-match'] as const).map(phase => (
              <button
                key={phase}
                onClick={() => updateMatchPhase(phase)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 'var(--border-radius-sm)',
                  backgroundColor: stadiumState.matchPhase === phase ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  border: stadiumState.matchPhase === phase ? '1px solid var(--color-primary)' : '1px solid transparent',
                  color: stadiumState.matchPhase === phase ? 'white' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: '600',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {phase}
              </button>
            ))}
          </div>
        </div>

        {/* User Toggles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
          
          {/* Accessibility constraint */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>{t.accessLabel}</label>
            <button
              onClick={() => updateUserProfile({ accessibilityRequired: !userProfile.accessibilityRequired })}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: userProfile.accessibilityRequired ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                border: userProfile.accessibilityRequired ? '1px solid var(--color-accent)' : '1px solid transparent',
                color: userProfile.accessibilityRequired ? 'white' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: '600',
                transition: 'var(--transition-smooth)'
              }}
            >
              <Accessibility size={16} />
              {userProfile.accessibilityRequired ? t.accessOn : t.accessOff}
            </button>
          </div>

          {/* Language Selection */}
          <div>
            <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>{t.langLabel}</label>
            <select
              value={userProfile.language}
              onChange={(e) => updateUserProfile({ language: e.target.value as UserProfile['language'] })}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: 'rgba(17, 24, 39, 0.8)',
                border: '1px solid var(--card-border)',
                color: 'white',
                outline: 'none',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '500'
              }}
            >
              <option value="en">English (US)</option>
              <option value="es">Español (ES)</option>
              <option value="fr">Français (FR)</option>
              <option value="de">Deutsch (DE)</option>
            </select>
          </div>

        </div>

        {/* Weather Simulator Toggle */}
        <div style={{ marginBottom: '15px' }}>
          <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Simulated Weather Conditions</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {(['Clear', 'Rain', 'Extreme Heat'] as const).map(w => (
              <button
                key={w}
                onClick={() => updateWeather(w)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 'var(--border-radius-sm)',
                  backgroundColor: stadiumState.weather === w ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  border: stadiumState.weather === w ? '1px solid var(--color-accent)' : '1px solid transparent',
                  color: stadiumState.weather === w ? 'white' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '11px',
                  fontWeight: '600',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Simulator */}
        <div>
          <button
            onClick={isEmergency ? clearEmergency : triggerEmergency}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: 'var(--border-radius-sm)',
              backgroundColor: isEmergency ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              border: isEmergency ? '1px solid var(--color-accent)' : '1px solid var(--color-danger)',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontSize: '12px',
              fontWeight: 'bold',
              letterSpacing: '1px',
              transition: 'var(--transition-smooth)'
            }}
          >
            <AlertOctagon size={16} />
            {isEmergency ? t.resolveBtn : t.emergencyBtn}
          </button>
        </div>

      </Card>

      {/* PREMIUM 21ST.DEV ADAPTED TABBED ANALYTICS CARD */}
      <Card 
        style={{ 
          backgroundColor: 'rgba(17, 24, 39, 0.65)', 
          border: '1px solid var(--card-border)' 
        }}
        onClick={() => setIsHovered(!isHovered)}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={16} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-display)', letterSpacing: '1.5px', color: 'var(--text-secondary)' }}>
              {t.metricsTitle}
            </span>
          </div>
          <span style={{
            fontSize: '10px',
            backgroundColor: isEmergency ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.1)',
            border: `1px solid ${isEmergency ? 'var(--color-danger)' : 'var(--color-accent)'}`,
            color: isEmergency ? 'var(--color-danger)' : 'var(--color-accent)',
            padding: '2px 8px',
            borderRadius: '10px',
            fontFamily: 'var(--font-display)',
            textTransform: 'uppercase'
          }}>
            {stadiumState.matchPhase}
          </span>
        </div>

        {/* Tab Selection */}
        <div style={{
          display: 'flex',
          gap: '5px',
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          padding: '4px',
          borderRadius: '24px',
          marginBottom: '20px'
        }}>
          <button style={tabStyles('overview')} onClick={(e) => { e.stopPropagation(); setActiveTab('overview'); }}>{t.tabOverview}</button>
          <button style={tabStyles('analytics')} onClick={(e) => { e.stopPropagation(); setActiveTab('analytics'); }}>{t.tabAnalytics}</button>
          <button style={tabStyles('reports')} onClick={(e) => { e.stopPropagation(); setActiveTab('reports'); }}>{t.tabReports}</button>
        </div>

        {/* Tab Contents */}
        <div style={{ minHeight: '160px' }}>
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{
                borderRadius: '8px',
                padding: '16px',
                backgroundColor: 'rgba(31, 41, 55, 0.3)',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t.entryFlow}</span>
                  <span style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: '20px',
                    color: '#4ade80',
                    backgroundColor: 'rgba(74, 222, 128, 0.1)'
                  }}>
                    +12.5%
                  </span>
                </div>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', margin: '0' }}>24,780 / 87,000</p>
                <div style={{ marginTop: '12px', height: '6px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--color-primary) 0%, var(--color-accent) 100%)',
                    width: isHovered ? '45%' : '35%',
                    borderRadius: '3px',
                    transition: 'width 0.8s ease-in-out'
                  }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                <div style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)', backgroundColor: 'rgba(0,0,0,0.15)', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)' }}>{t.gatesOpen}</span>
                  <span style={{ fontSize: '14px', fontWeight: 'bold', color: 'white' }}>4 / 5</span>
                </div>
                <div style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)', backgroundColor: 'rgba(0,0,0,0.15)', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)' }}>{t.liftsActive}</span>
                  <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#4ade80' }}>100%</span>
                </div>
                <div style={{ padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)', backgroundColor: 'rgba(0,0,0,0.15)', textAlign: 'center' }}>
                  <span style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)' }}>{t.concessionsActive}</span>
                  <span style={{ fontSize: '14px', fontWeight: 'bold', color: 'white' }}>{t.concessionsUnit}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Gate A (North Entrance) Queue', value: `${stadiumState.gateDensities['gate-a']}%`, color: 'var(--color-danger)' },
                { label: 'Gate D (East Elevator Entrance) Queue', value: `${stadiumState.gateDensities['gate-d']}%`, color: 'var(--color-accent)' },
                { label: 'Tacos Stand 106 Halftime Queue', value: `${stadiumState.concessionQueues['concession-106']}m`, color: 'var(--color-warning)' },
                { label: 'Stadium Grill 109 Queue', value: `${stadiumState.concessionQueues['concession-109']}m`, color: '#60a5fa' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.label}</span>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'white' }}>{item.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reports' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ 
                borderRadius: '8px', 
                padding: '12px', 
                background: 'linear-gradient(to right, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05))',
                border: '1px solid rgba(59, 130, 246, 0.15)'
              }}>
                <h4 style={{ fontSize: '12px', fontWeight: 'bold', color: '#60a5fa', margin: '0 0 6px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Volume2 size={14} /> {t.paTitle}
                </h4>
                <p style={{ fontSize: '11px', margin: '0', color: 'var(--text-secondary)', lineHeight: '1.4', fontStyle: 'italic' }}>
                  "{stadiumState.liveAnnouncements}"
                </p>
              </div>

              <div style={{ 
                borderRadius: '8px', 
                padding: '12px', 
                backgroundColor: 'rgba(31, 41, 55, 0.2)',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                <h4 style={{ fontSize: '12px', fontWeight: 'bold', color: 'white', margin: '0 0 6px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={14} /> {t.secTitle}
                </h4>
                <ul style={{ margin: '0', paddingLeft: '15px', fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  {t.secRules.map((rule, index) => (
                    <li key={index}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* OPERATIONS NOTIFICATIONS / ALERTS */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '1px' }}>{t.alertsTitle}</h4>
        
        {stadiumState.activeAlerts.map(alert => (
          <div
            key={alert.id}
            style={{
              padding: '12px 15px',
              borderRadius: 'var(--border-radius-md)',
              background: alert.type === 'danger' ? 'rgba(239, 68, 68, 0.1)' : alert.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255, 255, 255, 0.03)',
              border: `1px solid ${alert.type === 'danger' ? 'rgba(239, 68, 68, 0.2)' : alert.type === 'warning' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.05)'}`,
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '11px', 
                fontWeight: 'bold', 
                color: alert.type === 'danger' ? 'var(--color-danger)' : alert.type === 'warning' ? 'var(--color-warning)' : 'var(--text-primary)'
              }}>
                {alert.title}
              </span>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{alert.timestamp}</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{alert.message}</p>
          </div>
        ))}
      </div>

    </div>
  );
};
