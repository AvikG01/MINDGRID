import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TypingAnimation from '../components/typer/TypingAnimation';
import { useAuth } from '../context/AuthContext';

interface ProtocolDemo {
  title: string;
  code: string;
  userInput: string;
  aiResponse: string;
}

const protocols: Record<string, ProtocolDemo> = {
  deescalation: {
    title: 'Acute De-escalation',
    code: 'PROTOCOL_P1::ANXIETY_VAPORIZE',
    userInput: 'Heart is pounding, suffocating under deadline panic and impending failure.',
    aiResponse: 'I am right here with you. Your nervous system is sounding a false fire alarm. Place both feet firmly on the ground. Release your jaw and exhale until your lungs are completely empty. We are not solving the deadline right now; we are grounding your physical body first.',
  },
  grounding: {
    title: 'Sensory Grounding',
    code: 'PROTOCOL_P2::SENSORY_5_4_3_2_1',
    userInput: 'My thoughts are spiraling into catastrophic scenarios.',
    aiResponse: 'Let us bring you back into the present coordinate: Name 5 objects with distinct colors in your room, 4 textures you can touch right now, 3 sounds you can hear, 2 scents in the air, and take 1 deep, deliberate breath. Notice how your body settles.',
  },
  circadian: {
    title: 'Circadian Wind-down',
    code: 'PROTOCOL_P3::SLEEP_ARCHITECTURE',
    userInput: 'My mind races the moment my head hits the pillow.',
    aiResponse: 'Bedtime rumination happens when unresolved tasks fight for cognitive retention. Perform a mental dump: visualize packaging those concerns into a locked cipher box for tomorrow. Let your forehead relax and invite stillness into your breathing.',
  },
  overload: {
    title: 'Cognitive Triage',
    code: 'PROTOCOL_P4::OVERLOAD_BUFFER_DRAIN',
    userInput: 'Every single incoming request feels like an emergency.',
    aiResponse: 'When everything is urgent, cognitive triage is mandatory. Pick only ONE micro-task that takes under 5 minutes. Every other request stays parked in the holding buffer. You have sovereign permission to move at your own pace.',
  },
};

const Home: React.FC = () => {
  const auth = useAuth();
  const [selectedProtocol, setSelectedProtocol] = useState<string>('deescalation');
  const activeDemo = protocols[selectedProtocol];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        maxWidth: '1550px',
        margin: '0 auto',
        padding: '36px 24px 72px',
        gap: '48px',
      }}
    >
      {/* Top Directive Ticker */}
      <div 
        className="animate-fade-in-up" 
        style={{ display: 'flex', justifyContent: 'center', width: '100%' }}
      >
        <TypingAnimation />
      </div>

      {/* Hero Portal Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left Column: Directive & Call to Action */}
        <div 
          className="animate-fade-in-up delay-1" 
          style={{ display: 'flex', flexDirection: 'column', gap: '22px', textAlign: 'left' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              letterSpacing: '1.5px',
              color: '#00F0FF',
            }}
          >
            <span style={{ color: '#00FF66' }}>[DIRECTIVE_ACTIVE]</span>
            <span>UNESCO INITIATIVE FOR DIGITAL MENTAL HEALTH & ETHICAL AI</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(36px, 5vw, 62px)',
              lineHeight: 1.05,
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#E5F3FF',
              textShadow: '0 0 25px rgba(0, 255, 102, 0.3)',
            }}
          >
            MIND<span style={{ color: '#00FF66' }}>GRID</span>
            <br />
            <span style={{ fontSize: '0.62em', color: '#00F0FF', fontWeight: 600 }}>
              Global Cognitive Support
            </span>
          </h1>

          <p
            style={{
              fontSize: '18px',
              color: '#9EBCD8',
              lineHeight: 1.65,
              fontFamily: "'Rajdhani', sans-serif",
              fontWeight: 500,
              maxWidth: '600px',
            }}
          >
            An international cognitive support gateway engineered under UNESCO open-science principles. Designed for individuals undergoing acute burnout, distress, and task paralysis, delivering empathetic psychological de-escalation protocols under strict, zero-knowledge anonymity.
          </p>

          {/* Primary Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '8px' }}>
            <Link
              to={auth?.isLoggedIn ? "/chat" : "/login"}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '16px 32px',
                background: '#00FF66',
                color: '#03060a',
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 800,
                fontSize: '13px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: '4px',
                boxShadow: '0 0 25px rgba(0, 255, 102, 0.5)',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 0 35px rgba(0, 255, 102, 0.8)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 255, 102, 0.5)';
              }}
            >
              <span>▶</span>
              {auth?.isLoggedIn ? "OPEN COGNITIVE CONSOLE" : "INITIALIZE PROTOCOL LINK"}
            </Link>

            <Link
              to="/signup"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '16px 28px',
                background: 'rgba(6, 14, 26, 0.9)',
                color: '#00F0FF',
                border: '1px solid #00F0FF',
                fontFamily: "'Orbitron', sans-serif",
                fontWeight: 700,
                fontSize: '13px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: '4px',
                boxShadow: '0 0 15px rgba(0, 240, 255, 0.25)',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.18)';
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 240, 255, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(6, 14, 26, 0.9)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.25)';
              }}
            >
              <span>//</span>
              ENROLL CLEARANCE NODE
            </Link>
          </div>

          {/* Cryptographic Compliance Tag */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              color: '#5E7896',
              marginTop: '4px',
            }}
          >
            <span style={{ color: '#00FF66' }}>✔</span>
            <span>AES-GCM CIPHER • ZERO DATA MONETIZATION • QUANTUM-RESILIENT HMAC</span>
          </div>
        </div>

        {/* Right Column: Interactive Protocol Sandbox Console */}
        <div
          className="cyber-panel animate-fade-in-up delay-2"
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            background: 'rgba(5, 12, 24, 0.9)',
            border: '1px solid rgba(0, 255, 102, 0.35)',
          }}
        >
          {/* Console Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(0, 255, 102, 0.2)',
              paddingBottom: '12px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="pulse-green" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00FF66', display: 'inline-block' }} />
              <span style={{ color: '#00FF66', fontWeight: 700 }}>MINDGRID::SANDBOX_INTERFACE</span>
            </div>
            <span style={{ color: '#00F0FF' }}>{activeDemo.code}</span>
          </div>

          {/* Protocol Switcher Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {Object.entries(protocols).map(([key, data]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedProtocol(key)}
                style={{
                  padding: '6px 12px',
                  background: selectedProtocol === key ? 'rgba(0, 255, 102, 0.2)' : 'rgba(0,0,0,0.4)',
                  border: `1px solid ${selectedProtocol === key ? '#00FF66' : 'rgba(255,255,255,0.1)'}`,
                  color: selectedProtocol === key ? '#00FF66' : '#8BA4C4',
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: '10px',
                  letterSpacing: '0.8px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {data.title}
              </button>
            ))}
          </div>

          {/* Interactive Simulated Dialog Display */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '12px',
              lineHeight: 1.6,
            }}
          >
            <div
              style={{
                padding: '12px 14px',
                background: 'rgba(0, 240, 255, 0.08)',
                borderLeft: '3px solid #00F0FF',
                borderRadius: '0 4px 4px 0',
                color: '#CBE5FF',
              }}
            >
              <div style={{ color: '#00F0FF', fontWeight: 700, marginBottom: '2px' }}>
                [OPERATOR_TRANSMISSION]&gt;
              </div>
              {activeDemo.userInput}
            </div>

            <div
              style={{
                padding: '14px 16px',
                background: 'rgba(0, 255, 102, 0.08)',
                borderLeft: '3px solid #00FF66',
                borderRadius: '0 4px 4px 0',
                color: '#E5F3FF',
              }}
            >
              <div style={{ color: '#00FF66', fontWeight: 700, marginBottom: '4px' }}>
                [MINDGRID_CORE::SYNTHESIS]&gt;
              </div>
              {activeDemo.aiResponse}
            </div>
          </div>

          {/* Live Simulated Telemetry Stream */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
              borderTop: '1px solid rgba(0, 255, 102, 0.15)',
              paddingTop: '14px',
              textAlign: 'center',
            }}
          >
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '4px' }}>
              <div style={{ color: '#7E93AE', fontSize: '9px', fontFamily: "'JetBrains Mono', monospace" }}>STABILITY</div>
              <div style={{ color: '#00FF66', fontSize: '15px', fontWeight: 700, fontFamily: "'Orbitron', sans-serif" }}>98.4%</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '4px' }}>
              <div style={{ color: '#7E93AE', fontSize: '9px', fontFamily: "'JetBrains Mono', monospace" }}>DE-ESCALATION</div>
              <div style={{ color: '#00FF66', fontSize: '15px', fontWeight: 700, fontFamily: "'Orbitron', sans-serif" }}>ACTIVE</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '4px' }}>
              <div style={{ color: '#7E93AE', fontSize: '9px', fontFamily: "'JetBrains Mono', monospace" }}>CIPHER LINK</div>
              <div style={{ color: '#00F0FF', fontSize: '15px', fontWeight: 700, fontFamily: "'Orbitron', sans-serif" }}>TLS-1.3</div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Telemetry Metric Ribbons */}
      <div
        className="animate-fade-in-up delay-3"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
        }}
      >
        <div className="cyber-panel" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#7E93AE' }}>// TELEMETRY_NODES</span>
            <span style={{ color: '#00FF66', fontSize: '11px', fontWeight: 700 }}>● ONLINE</span>
          </div>
          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '34px', fontWeight: 700, color: '#00FF66', margin: '8px 0 4px' }}>
            14,892
          </div>
          <p style={{ fontSize: '13px', color: '#8BA1B8' }}>UNESCO cognitive relief nodes actively servicing global operators.</p>
        </div>

        <div className="cyber-panel" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#7E93AE' }}>// LATENCY_BUDGET</span>
            <span style={{ color: '#00F0FF', fontSize: '11px', fontWeight: 700 }}>⚡ OPTIMIZED</span>
          </div>
          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '34px', fontWeight: 700, color: '#00F0FF', margin: '8px 0 4px' }}>
            &lt; 95ms
          </div>
          <p style={{ fontSize: '13px', color: '#8BA1B8' }}>Instantaneous de-escalation response streaming for acute anxiety triggers.</p>
        </div>

        <div className="cyber-panel" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#7E93AE' }}>// PRIVACY_INDEX</span>
            <span style={{ color: '#00FF66', fontSize: '11px', fontWeight: 700 }}>🔒 ZERO-LOG</span>
          </div>
          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '34px', fontWeight: 700, color: '#00FF66', margin: '8px 0 4px' }}>
            100%
          </div>
          <p style={{ fontSize: '13px', color: '#8BA1B8' }}>No identity profiling. Strict ephemeral session cookie validation.</p>
        </div>

        <div className="cyber-panel-red" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#FF7096' }}>// CRISIS_PURGE</span>
            <span style={{ color: '#FF0055', fontSize: '11px', fontWeight: 700 }}>⚠ ATOMIC WIPE</span>
          </div>
          <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '34px', fontWeight: 700, color: '#FF0055', margin: '8px 0 4px' }}>
            1-CLICK
          </div>
          <p style={{ fontSize: '13px', color: '#FF99B8' }}>Permanent cryptographically irreversible buffer purge command.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
