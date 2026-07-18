import React, { useMemo } from 'react';
import { useStadiumState } from '../../hooks/useStadiumState';
import { ESTADIO_AZTECA_LOCATIONS, getLocationById } from '../../config/stadiumData';
import { Card } from '../UI/Card';
import { Layers, MapPin } from 'lucide-react';

/**
 * ArenaMap Component
 * 
 * Renders an interactive 2D SVG concourse floorplan of Estadio Azteca.
 * Displays live gate queue heatmaps, concession monitors, water refill/eco stations,
 * and dynamically projects active AI-guided routing lines on the concourse map.
 */
export const ArenaMap: React.FC = () => {
  const { stadiumState, activeDecision } = useStadiumState();

  const isEmergency = stadiumState.activeAlerts.some(a => a.type === 'danger');

  // Convert routeNodes sequence into a memoized Set for O(1) loop checks
  const routeSet = useMemo(() => {
    return new Set(activeDecision?.routeNodes || []);
  }, [activeDecision?.routeNodes]);

  // Determine gate density colors
  const getDensityColor = (density: number) => {
    if (density >= 75) return 'var(--color-danger)';
    if (density >= 45) return 'var(--color-warning)';
    return 'var(--color-accent)';
  };

  // Memoize path string calculations (performance optimization)
  const routePathD = useMemo(() => {
    if (!activeDecision) return null;

    // 1. If AI returned a sequence of route nodes, dynamically connect them!
    if (activeDecision.routeNodes && activeDecision.routeNodes.length >= 2) {
      const coords = activeDecision.routeNodes
        .map(id => getLocationById(id))
        .filter((loc): loc is NonNullable<typeof loc> => !!loc);
      
      if (coords.length >= 2) {
        return coords.reduce((acc, coord, idx) => {
          return idx === 0 ? `M ${coord.x} ${coord.y}` : `${acc} L ${coord.x} ${coord.y}`;
        }, "");
      }
    }

    // 2. Client-side fallback rule-based mapping (used for degraded mode / offline fallback)
    const startGateNode = activeDecision.targetLocationId === 'security-hub' || activeDecision.targetLocationId === 'transit-metro'
      ? getLocationById('gate-d')
      : (activeDecision.decision.includes('Gate D') ? getLocationById('gate-d') : getLocationById('gate-c'));

    if (!startGateNode) return null;

    if (activeDecision.targetLocationId === 'concession-112') {
      const targetNode = getLocationById('concession-112');
      return `M ${startGateNode.x} ${startGateNode.y} Q 310 160, ${targetNode?.x || 280} ${targetNode?.y || 120}`;
    }

    if (activeDecision.targetLocationId === 'restroom-109') {
      return `M ${startGateNode.x} ${startGateNode.y} L 200 110`;
    }

    if (activeDecision.targetLocationId === 'security-hub') {
      return `M ${startGateNode.x} ${startGateNode.y} L 335 220`;
    }

    if (activeDecision.targetLocationId === 'transit-metro') {
      return `M 365 200 L 385 280`;
    }

    if (activeDecision.targetLocationId === 'transit-shuttle') {
      return `M 200 365 L 200 390`;
    }

    const seatNode = getLocationById('section-105');
    return `M ${startGateNode.x} ${startGateNode.y} Q 280 150, ${seatNode?.x || 135} ${seatNode?.y || 135}`;
  }, [activeDecision]);

  return (
    <Card style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '15px' }}>
      
      {/* Map Header */}
      <div className="map-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} style={{ color: 'var(--color-primary)' }} />
          <span style={{ fontSize: '11px', fontFamily: 'var(--font-display)', letterSpacing: '1px', color: 'var(--text-secondary)' }}>LIVE 2D ARENA HEATMAP & PATHING</span>
        </div>
        <div className="map-legend">
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: 'var(--color-accent)' }} /> Clear</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: 'var(--color-warning)' }} /> Moderate</span>
          <span className="legend-item"><span className="legend-dot" style={{ backgroundColor: 'var(--color-danger)' }} /> Congested</span>
        </div>
      </div>

      {/* SVG Arena Container */}
      <div className="map-svg-container">
        <svg
          viewBox="0 0 400 400"
          aria-label="Estadio Azteca Concourse Floor Plan and Heatmap"
          role="img"
          style={{
            maxWidth: '100%',
            height: 'auto',
            borderRadius: 'var(--border-radius-md)',
            background: '#040914'
          }}
        >
          <title>Estadio Azteca Floor Plan</title>
          <desc>Interactive 2D concourse map illustrating safety gate locations, seat sections, restrooms, concessions, and active AI path overlays.</desc>
          {/* Defs for gradients and glow effects */}
          <defs>
            <radialGradient id="field-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#040914" stopOpacity="0" />
            </radialGradient>
            
            <filter id="glow-accent" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <filter id="glow-danger" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Stadium outer boundary circle */}
          <circle cx="200" cy="200" r="170" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="6" />

          {/* Stadium Concourse Ring */}
          <circle cx="200" cy="200" r="130" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="16" />

          {/* Pitch Field Glow */}
          <rect x="140" y="160" width="120" height="80" rx="6" fill="url(#field-glow)" />
          {/* Soccer pitch line markings */}
          <rect x="140" y="160" width="120" height="80" rx="6" fill="none" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />
          <line x1="200" y1="160" x2="200" y2="240" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />
          <circle cx="200" cy="200" r="20" fill="none" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" />

          {/* Emergency Alert Glow Area */}
          {isEmergency && (
            <circle cx="200" cy="50" r="45" fill="rgba(239, 68, 68, 0.08)" filter="url(#glow-danger)" />
          )}

          {/* Congestion Heatmap Overlays */}
          <circle cx="200" cy="35" r="18" fill="rgba(239, 68, 68, 0.25)" />
          
          {activeDecision?.targetLocationId === 'gate-d' && (
            <circle cx="365" cy="200" r="22" fill="rgba(34, 197, 94, 0.15)" filter="url(#glow-accent)" />
          )}

          {/* ACTIVE AI ROUTING VECTOR OVERLAY */}
          {activeDecision && routePathD && (
            <path
              d={routePathD}
              fill="none"
              stroke={isEmergency ? 'var(--color-danger)' : 'var(--color-accent)'}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="8 6"
              style={{ animation: 'dash 30s linear infinite' }}
              filter={isEmergency ? 'url(#glow-danger)' : 'url(#glow-accent)'}
            />
          )}

          {/* RENDER ALL LOCATIONS */}
          {ESTADIO_AZTECA_LOCATIONS.map(loc => {
            let color = 'white';
            let size = 6;
            let strokeColor = 'rgba(255,255,255,0.3)';

            if (loc.type === 'gate') {
              const density = stadiumState.gateDensities[loc.id] || 30;
              color = getDensityColor(density);
              size = 9;
            } else if (loc.type === 'seat') {
              color = '#38bdf8';
              size = 8;
              strokeColor = '#ffffff';
            } else if (loc.type === 'concession') {
              const queue = stadiumState.concessionQueues[loc.id] || 0;
              color = queue > 10 ? 'var(--color-warning)' : 'var(--color-accent)';
              size = 7;
            } else if (loc.type === 'restroom') {
              color = '#a855f7';
              size = 6;
            } else if (loc.type === 'security') {
              color = 'var(--color-danger)';
              size = 7;
            } else if (loc.type === 'transit') {
              color = 'var(--color-primary)';
              size = 8;
            } else if (loc.type === 'sustainability') {
              color = '#22c55e'; // Green leaf color
              size = 6.5;
              strokeColor = 'rgba(34, 197, 94, 0.4)';
            }

            // Highlighting target recommendation node
            const isTarget = activeDecision?.targetLocationId === loc.id;
            const isRoute = routeSet.has(loc.id);

            const getAriaLabel = () => {
              if (loc.type === 'gate') {
                return `${loc.name}, gate entry portal. Congestion density: ${stadiumState.gateDensities[loc.id] || 30} percent.`;
              }
              if (loc.type === 'concession') {
                return `${loc.name}, concession stand. Queue wait time: ${stadiumState.concessionQueues[loc.id] || 0} minutes.`;
              }
              if (loc.type === 'restroom') {
                return `${loc.name}, restroom. Queue wait time: ${stadiumState.restroomQueues[loc.id] || 0} minutes.`;
              }
              if (loc.type === 'seat') {
                return `${loc.name}, your assigned seat portal.`;
              }
              return `${loc.name}.`;
            };

            return (
              <g 
                key={loc.id}
                tabIndex={0}
                role="button"
                aria-label={getAriaLabel()}
                className="map-focusable-node"
                style={{ outline: 'none', cursor: 'pointer' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    // Keyboard activation trigger helper
                  }
                }}
              >
                {isTarget && (
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={size + 6}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.5"
                    style={{ animation: 'ping 1.5s infinite ease-in-out' }}
                  />
                )}
                <circle
                  cx={loc.x}
                  cy={loc.y}
                  r={size}
                  fill={color}
                  stroke={strokeColor}
                  strokeWidth={isTarget ? 2 : (isRoute ? 1 : 1)}
                  style={{ transition: 'var(--transition-smooth)' }}
                />
                
                {/* Labels for principal nodes */}
                {(loc.type === 'gate' || loc.type === 'seat' || isTarget) && (
                  <text
                    x={loc.x}
                    y={loc.y - (size + 5)}
                    fill="white"
                    fontSize="9"
                    fontWeight="bold"
                    textAnchor="middle"
                    style={{
                      textShadow: '0 1px 3px rgba(0,0,0,0.9)',
                      fontFamily: loc.type === 'seat' ? 'var(--font-sans)' : 'var(--font-display)',
                      fill: loc.type === 'seat' ? 'var(--color-primary)' : 'white'
                    }}
                  >
                    {loc.id === 'section-105' ? 'Seat (105)' : loc.name.split(' (')[0]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* SVG Map Legends */}
      <div className="map-legends-container">
        <div>
          <span style={{ fontWeight: 'bold', display: 'block', color: 'white', marginBottom: '4px' }}>Map Markers</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span>🔵 Blue Point: Your Seat (Sec 105)</span>
            <span>🟣 Purple Point: Restroom Facilities</span>
            <span>🟢 Green/🔴 Red: Access Entry Gates</span>
            <span>💚 Green dot: Eco Water/Refill Stations</span>
          </div>
        </div>

        {activeDecision && (
          <div>
            <span style={{ fontWeight: 'bold', display: 'block', color: 'white', marginBottom: '4px' }}>Active Navigation Guidance</span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <MapPin size={16} style={{ color: 'var(--color-accent)' }} />
              <span>Recommended Target: <strong>{getLocationById(activeDecision.targetLocationId)?.name || 'Recommended Zone'}</strong></span>
            </div>
          </div>
        )}
      </div>

    </Card>
  );
};
