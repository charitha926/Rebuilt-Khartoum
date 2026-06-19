import React, { useState } from 'react';
import { ArrowRight, Home, School, Hospital, ShieldAlert, CheckCircle2, Users, Flame, TreePine, MapPin, Target, Droplets, Wind, Thermometer, Clock, Building2, Sprout, Scale, BookOpen, Stethoscope, AlertTriangle, TrendingUp, Shield, Hammer } from 'lucide-react';
import './Modules.css';

export const HousingRecovery = () => {
  const [phase, setPhase] = useState(1);
  return (
    <div className="module-inner">
      <div className="module-header-section">
        <h2>Housing Recovery</h2>
        <p className="lead">Not just houses but homes. A modular, low cost approach that prioritises unoccupied land for those who have lost everything.</p>
      </div>

      <div className="stat-row">
        <div className="stat-card">
          <span className="stat-number">14M+</span>
          <span className="stat-label">People Displaced</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">80%</span>
          <span className="stat-label">Housing Destroyed</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">3</span>
          <span className="stat-label">Recovery Phases</span>
        </div>
      </div>

      <h3 className="section-title">Phased Recovery Timeline</h3>
      <div className="timeline-container">
        <div className={`timeline-step ${phase >= 1 ? 'active' : ''}`} onClick={() => setPhase(1)}>
          <div className="step-number">1</div>
          <h3>Emergency</h3>
          <span className="step-tag">0-3 Months</span>
          <p>Rapid temporary shelters using locally available materials. Focus on immediate life safety, clean water access and basic sanitation.</p>
        </div>
        <div className={`timeline-step ${phase >= 2 ? 'active' : ''}`} onClick={() => setPhase(2)}>
          <div className="step-number">2</div>
          <h3>Transition</h3>
          <span className="step-tag">3-12 Months</span>
          <p>Modular expansion. Families gain the agency to grow their space with additional room modules and courtyard walls as more materials arrive.</p>
        </div>
        <div className={`timeline-step ${phase >= 3 ? 'active' : ''}`} onClick={() => setPhase(3)}>
          <div className="step-number">3</div>
          <h3>Permanent</h3>
          <span className="step-tag">12+ Months</span>
          <p>Durable, locally sourced mud brick homes fully integrated into the community. Complete with passive cooling, courtyards and shared gardens.</p>
        </div>
      </div>

      <div className="key-insight">
        <Target size={22} className="insight-icon" />
        <div>
          <strong>Key Design Principle:</strong> Every emergency shelter component becomes a permanent building element. Zero waste across all three phases of recovery.
        </div>
      </div>
    </div>
  );
};

export const LocalMaterials = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>Vernacular Materials</h2>
      <p className="lead">Looking backward to move forward. Natural materials that breathe with the 45 degree climate and have been trusted for generations.</p>
    </div>

    <div className="grid-2">
      <div className="card material-card">
        <div className="card-icon-header"><Flame size={24} /></div>
        <h3>Red Clay Brick</h3>
        <p>A generation old practice. Alluvial rich soils from the Nile River are molded, sun dried and fired locally, producing bricks with exceptional thermal mass for the Khartoum heat.</p>
        <span className="card-tag">Nile Alluvial Soil</span>
      </div>
      <div className="card material-card">
        <div className="card-icon-header"><Hammer size={24} /></div>
        <h3>Rubble to Riches</h3>
        <p>Zero waste philosophy. War damaged concrete and rubble is crushed, screened and reborn as composite building blocks, turning the remnants of destruction into foundations for renewal.</p>
        <span className="card-tag">Circular Economy</span>
      </div>
      <div className="card material-card">
        <div className="card-icon-header"><Home size={24} /></div>
        <h3>Parasitic Architecture</h3>
        <p>We don't demolish, we adapt. Damaged buildings are assessed, repaired and structurally augmented with new living spaces that grow from existing walls and foundations.</p>
        <span className="card-tag">Adaptive Reuse</span>
      </div>
      <div className="card material-card">
        <div className="card-icon-header"><TreePine size={24} /></div>
        <h3>Timber & Shade</h3>
        <p>Beautiful decorated timber mashrabiya screens block the harsh Saharan sun while channeling prevailing breezes freely through living spaces. A centuries old Sudanese technique.</p>
        <span className="card-tag">Passive Cooling</span>
      </div>
    </div>
  </div>
);

export const CommunityHubs = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>The Heartbeat Hubs</h2>
      <p className="lead">Shared spaces that do the heavy lifting. By pooling amenities into central hubs, we drastically reduce costs per family while building the social bonds that make a community resilient.</p>
    </div>

    <div className="stat-row">
      <div className="stat-card">
        <span className="stat-number">5</span>
        <span className="stat-label">Core Services</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">~200</span>
        <span className="stat-label">Families / Hub</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">40%</span>
        <span className="stat-label">Cost Reduction</span>
      </div>
    </div>

    <div className="hubs-graphic">
      <div className="hub-center">
        <Users size={40} />
        <h4>COMMUNITY CORE</h4>
      </div>
      <div className="hub-orbit">
        <span className="orbit-item"><Droplets size={16} /> Water</span>
        <span className="orbit-item"><Sprout size={16} /> Food</span>
        <span className="orbit-item"><Stethoscope size={16} /> Medical</span>
        <span className="orbit-item"><BookOpen size={16} /> Education</span>
        <span className="orbit-item"><Building2 size={16} /> Faith</span>
      </div>
    </div>

    <div className="key-insight">
      <CheckCircle2 size={22} className="insight-icon" />
      <div>
        <strong>Hub Philosophy:</strong> Each hub is designed as a courtyard, mirroring the traditional Sudanese hoash, where daily life naturally draws people together.
      </div>
    </div>
  </div>
);

export const FifteenMinCity = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>The 15-Minute Rule</h2>
      <p className="lead">Everything you need to survive and thrive, reachable within a 15 minute walk. No car, no bus. Just your own two feet and a shaded path.</p>
    </div>

    <div className="stat-row">
      <div className="stat-card">
        <span className="stat-number">5 min</span>
        <span className="stat-label">Play & Greenspace</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">10 min</span>
        <span className="stat-label">Clinics & Schools</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">15 min</span>
        <span className="stat-label">Major Transit</span>
      </div>
    </div>

    <div className="map-15-container">
      <div className="central-housing">
        <MapPin size={28} />
        <p>HOME</p>
      </div>
      <div className="radius-ring ring-5">
        <span className="label">5 Min: Playgrounds & Gardens</span>
      </div>
      <div className="radius-ring ring-10">
        <span className="label">10 Min: Clinics, Schools & Market</span>
      </div>
      <div className="radius-ring ring-15">
        <span className="label">15 Min: Major Transit & Employment</span>
      </div>
    </div>

    <div className="key-insight">
      <Clock size={22} className="insight-icon" />
      <div>
        <strong>Why 15 Minutes?</strong> In 45 degree Khartoum heat, walking beyond 15 minutes becomes a health risk. Our urban layout treats shade as infrastructure rather than decoration.
      </div>
    </div>
  </div>
);

export const Sustainability = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>Beating the 45 Degree Heat</h2>
      <p className="lead">Passive cooling is not a luxury in Khartoum, it is survival. Here is how we keep people cool without a single air conditioning unit.</p>
    </div>

    <div className="stat-row">
      <div className="stat-card">
        <span className="stat-number">45°C</span>
        <span className="stat-label">Daily Peak Temp</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">0</span>
        <span className="stat-label">AC Units Required</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">8-12°C</span>
        <span className="stat-label">Indoor Temp Drop</span>
      </div>
    </div>

    <ul className="feature-list">
      <li>
        <div className="feature-icon"><Wind size={22} /></div>
        <div>
          <strong>Massive Shade Volumes</strong>
          <p>Raised roof structures with reflective clay tiles create deep shade corridors between buildings. Overhanging eaves extend living space outdoors during cooler hours.</p>
        </div>
      </li>
      <li>
        <div className="feature-icon"><Sprout size={22} /></div>
        <div>
          <strong>Green Veins</strong>
          <p>Native drought resistant vegetation integrated into every streetscape. Trees provide shade while evapotranspiration naturally cools the surrounding air by several degrees.</p>
        </div>
      </li>
      <li>
        <div className="feature-icon"><Thermometer size={22} /></div>
        <div>
          <strong>Thick Mud Walls</strong>
          <p>The thermal mass of traditional mud-brick absorbs daytime heat slowly, keeping interiors cool. At night, the stored heat radiates outward — a free, ancient thermostat.</p>
        </div>
      </li>
    </ul>
  </div>
);

export const LandOwnership = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>Sorting the Paperwork</h2>
      <p className="lead">Post war land disputes are messy and emotional. We have a clear, pragmatic three step strategy that prioritises people over paperwork.</p>
    </div>

    <div className="stat-row">
      <div className="stat-card">
        <span className="stat-number">60%+</span>
        <span className="stat-label">Records Destroyed</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">3</span>
        <span className="stat-label">Clear Steps</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">Gov't</span>
        <span className="stat-label">Leasing Continuity</span>
      </div>
    </div>

    <div className="process-flow">
      <div className="flow-step">
        <div className="flow-step-number">1</div>
        <h4>Safe Haven</h4>
        <p>Immediate settlement on verified unoccupied government land for undocumented returnees. No one waits for paperwork to have a roof.</p>
      </div>
      <div className="flow-arrow"><ArrowRight size={20} /></div>
      <div className="flow-step">
        <div className="flow-step-number">2</div>
        <h4>Government Leasing</h4>
        <p>We assume the continuation of Sudan's current government leasing structure, providing legal tenure security through existing frameworks.</p>
      </div>
      <div className="flow-arrow"><ArrowRight size={20} /></div>
      <div className="flow-step">
        <div className="flow-step-number">3</div>
        <h4>Verification</h4>
        <p>A structured community desk to verify historical claims using elder testimony, satellite imagery, and surviving municipal records.</p>
      </div>
    </div>

    <div className="key-insight">
      <Scale size={22} className="insight-icon" />
      <div>
        <strong>Core Assumption:</strong> The war has ended and the government continues its existing leasing framework. We work within the system rather than around it.
      </div>
    </div>
  </div>
);

export const HealthcareEd = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>Minds & Bodies</h2>
      <p className="lead">Two pillars of a recovering society, built directly into our shared community hubs. Healthcare and education cannot wait for perfect conditions to begin.</p>
    </div>

    <div className="stat-row">
      <div className="stat-card">
        <span className="stat-number">70%</span>
        <span className="stat-label">Health Facilities Lost</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">2.7M</span>
        <span className="stat-label">Children Out of School</span>
      </div>
      <div className="stat-card">
        <span className="stat-number">Hub</span>
        <span className="stat-label">Integrated Model</span>
      </div>
    </div>

    <div className="split-panel">
      <div className="panel left">
        <Hospital size={42} className="icon-header" />
        <h3>First-Aid & Trauma</h3>
        <p>Local clinics treating immediate physical and psychological trauma. Maternal health, clean wound care and child vaccination are the basics that save the most lives before major hospitals can be rebuilt.</p>
        <div className="panel-tags">
          <span className="panel-tag">Trauma Care</span>
          <span className="panel-tag">Maternal Health</span>
          <span className="panel-tag">Vaccination</span>
        </div>
      </div>
      <div className="panel right">
        <School size={42} className="icon-header" />
        <h3>Learning Courtyards</h3>
        <p>Shaded courtyards double as open air classrooms. Community volunteers and returning teachers run morning literacy and afternoon vocational sessions. The education of a generation cannot pause.</p>
        <div className="panel-tags">
          <span className="panel-tag">Literacy</span>
          <span className="panel-tag">Vocational</span>
          <span className="panel-tag">Open-Air</span>
        </div>
      </div>
    </div>
  </div>
);

export const EconomicRecovery = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>Building Wealth</h2>
      <p className="lead">We are not just building houses; we are building careers and an economy from the ground up.</p>
    </div>
    <div className="card" style={{padding: '3rem', textAlign: 'center'}}>
      <h3 style={{fontSize: '2rem', color: 'var(--color-accent-nile)'}}>Reconstruction = Employment</h3>
      <p style={{fontSize: '1.2rem', marginTop: '1rem'}}>
        By relying on local mud-brick firing and timber work instead of imported prefabs,
        we directly employ returning citizens, injecting cash back into the grassroots economy.
      </p>
    </div>
  </div>
);

export const RiskManagement = () => (
  <div className="module-inner">
    <div className="module-header-section">
      <h2>Plan B: What If?</h2>
      <p className="lead">We know things go wrong. Honest planning means having fallback strategies built in from the start, not as an afterthought.</p>
    </div>

    <div className="risk-matrix">
      <div className="risk-item">
        <div className="risk-icon-wrap red">
          <AlertTriangle size={28} />
        </div>
        <div className="risk-content">
          <h4>"What if we lose funding mid-build?"</h4>
          <p>The system is totally modular. We do not need the entire budget upfront. Each hub functions independently, built hub by hub, street by street. Partial completion still delivers full value.</p>
          <span className="risk-tag">Financial Risk</span>
        </div>
      </div>
      <div className="risk-item">
        <div className="risk-icon-wrap amber">
          <Shield size={28} />
        </div>
        <div className="risk-content">
          <h4>"What if no one knows how to build this?"</h4>
          <p>Phase 1 includes material yards that double as paid vocational training camps. Workers learn mud brick firing, timber joinery and basic construction, earning a wage while gaining skills that outlast the project.</p>
          <span className="risk-tag">Skills Gap</span>
        </div>
      </div>
      <div className="risk-item">
        <div className="risk-icon-wrap blue">
          <TrendingUp size={28} />
        </div>
        <div className="risk-content">
          <h4>"What if conflict resumes?"</h4>
          <p>Every structure uses locally available materials. No global supply chain dependency means the community can repair and rebuild from surrounding resources, even in isolation.</p>
          <span className="risk-tag">Security Risk</span>
        </div>
      </div>
    </div>

    <div className="key-insight">
      <ShieldAlert size={22} className="insight-icon" />
      <div>
        <strong>Design for Failure:</strong> Each component provides value on its own, ensuring the system remains functional during disruptions.
      </div>
    </div>
  </div>
);
