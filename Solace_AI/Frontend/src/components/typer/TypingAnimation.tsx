import React from 'react';
import { TypeAnimation } from 'react-type-animation';

const TypingAnimation: React.FC = () => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '6px 14px',
        borderRadius: '4px',
        background: 'rgba(0, 255, 102, 0.06)',
        border: '1px solid rgba(0, 255, 102, 0.3)',
        boxShadow: '0 0 15px rgba(0, 255, 102, 0.15)',
      }}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#00FF66',
          fontWeight: 700,
          marginRight: '8px',
        }}
      >
        $&gt;
      </span>
      <TypeAnimation
        sequence={[
          'UNESCO GLOBAL COGNITIVE SUPPORT: DIRECTIVE ACTIVE',
          2500,
          'STABILIZING NEURAL TELEMETRY & EMOTIONAL EQUILIBRIUM',
          2500,
          'DE-ESCALATING HIGH-STRESS COGNITIVE LOADS // 24/7 TRIAGE',
          2500,
          'QUANTUM-ENCRYPTED CONFIDENTIALITY ASSURED // ZERO LOG RETENTION',
          2500,
          'MINDGRID CORE v2.6.0: STANDING BY FOR COGNITIVE INGESTION',
          2500,
        ]}
        speed={45}
        deletionSpeed={65}
        style={{
          fontSize: '15px',
          color: '#00FF66',
          display: 'inline-block',
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '1px',
          fontWeight: 600,
          textShadow: '0 0 10px rgba(0, 255, 102, 0.5)',
        }}
        repeat={Infinity}
      />
    </div>
  );
};

export default TypingAnimation;
