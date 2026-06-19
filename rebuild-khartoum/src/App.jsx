import { useState } from 'react';
import './App.css';
import { Home, Users, Map, Sun, FileText, HeartPulse, ShieldAlert, X, MousePointerClick } from 'lucide-react';
import { HousingRecovery, CommunityHubs, FifteenMinCity, Sustainability, LandOwnership, HealthcareEd, RiskManagement } from './components/Modules';

const NODE_COLOR = '#8c4423';

const MODULES = [
  { id: 'housing',        title: 'Housing',        subtitle: 'Modular Homes',    icon: Home,        x: 50,  y: 12,  color: NODE_COLOR, component: HousingRecovery },
  { id: 'sustainability', title: 'Sustainability',  subtitle: 'Passive Cooling',  icon: Sun,         x: 18,  y: 60,  color: NODE_COLOR, component: Sustainability },
  { id: 'hubs',          title: 'Comm. Hubs',      subtitle: 'Shared Services',  icon: Users,       x: 50,  y: 48,  color: NODE_COLOR, component: CommunityHubs },
  { id: '15min',         title: '15 Min City',     subtitle: 'Urban Proximity',  icon: Map,         x: 82,  y: 35,  color: NODE_COLOR, component: FifteenMinCity },
  { id: 'land',          title: 'Land Rights',     subtitle: 'Governance',       icon: FileText,    x: 18,  y: 78,  color: NODE_COLOR, component: LandOwnership },
  { id: 'risk',          title: 'Risk Plan',       subtitle: 'Contingencies',    icon: ShieldAlert, x: 50,  y: 86,  color: NODE_COLOR, component: RiskManagement },
  { id: 'health',        title: 'Health & Ed',     subtitle: 'People First',     icon: HeartPulse,  x: 82,  y: 70,  color: NODE_COLOR, component: HealthcareEd },
];

// Connector edges between nodes
const EDGES = [
  ['housing', 'sustainability'],
  ['housing', '15min'],
  ['housing', 'hubs'],
  ['hubs', 'sustainability'],
  ['hubs', '15min'],
  ['hubs', 'land'],
  ['hubs', 'risk'],
  ['hubs', 'health'],
  ['land', 'risk'],
  ['health', 'risk'],
];

function App() {
  const [activeModule, setActiveModule] = useState(null);

  const handleNodeClick = (mod) => setActiveModule(mod);
  const handleClose = () => setActiveModule(null);

  const getTransform = () => {
    if (!activeModule) return 'scale(1) translate(0, 0)';
    const tx = 50 - activeModule.x;
    const ty = 50 - activeModule.y;
    return `scale(2.5) translate(${tx}%, ${ty}%)`;
  };

  const getModuleById = (id) => MODULES.find((m) => m.id === id);

  const ActiveComponent = activeModule ? activeModule.component : null;

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header" style={{ opacity: activeModule ? 0 : 1, pointerEvents: activeModule ? 'none' : 'auto', transition: 'opacity 0.4s' }}>
        <div className="header-eyebrow">Group 8 · Global Futures Challenge · 2025</div>
        <h1>ReBuild Khartoum</h1>
        <p className="header-subtitle">An urban recovery framework for Sudan's 14 million displaced</p>
        <div className="tap-hint">
          <MousePointerClick size={16} />
          <span>Tap any node to explore</span>
        </div>
      </div>

      {/* Footer */}
      <div className="footer-badge" style={{ opacity: activeModule ? 0 : 1, transition: 'opacity 0.4s' }}>
        <span className="footer-group">Group 8</span>
        <span className="footer-divider">·</span>
        <span>Acknowledgment of Country</span>
        <span className="footer-divider">·</span>
        <span>Khartoum, Sudan</span>
      </div>

      {/* Masterplan */}
      <div
        className={`masterplan ${activeModule ? 'zoomed' : ''}`}
        style={{ transform: getTransform() }}
      >
        <div className="map-background" />

        {/* SVG connector lines */}
        <svg className="connector-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          {EDGES.map(([fromId, toId]) => {
            const from = getModuleById(fromId);
            const to = getModuleById(toId);
            if (!from || !to) return null;
            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x} y1={from.y}
                x2={to.x} y2={to.y}
                className="connector-line"
              />
            );
          })}
        </svg>

        {MODULES.map((mod, i) => (
          <div
            key={mod.id}
            className="node-wrapper"
            style={{
              left: `${mod.x}%`,
              top: `${mod.y}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            <div
              className="map-node"
              style={{ '--node-color': mod.color }}
              onClick={() => handleNodeClick(mod)}
              onTouchEnd={(e) => { e.preventDefault(); handleNodeClick(mod); }}
            >
              <div className="node-icon-wrap">
                <mod.icon size={28} />
              </div>
              <span className="node-title">{mod.title}</span>
              <span className="node-subtitle">{mod.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Module Overlay */}
      <div className={`module-overlay ${activeModule ? 'active' : ''}`}>
        {activeModule && (
          <div className="module-content">
            <div className="module-accent-bar" style={{ background: activeModule.color }} />
            <button className="close-btn" onClick={handleClose} onTouchEnd={(e) => { e.preventDefault(); handleClose(); }}>
              <X size={20} />
            </button>
            <ActiveComponent />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
