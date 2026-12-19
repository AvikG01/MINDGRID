import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 120px)',
        padding: '32px 16px',
        textAlign: 'center',
      }}
    >
      <div
        className="cyber-panel-red"
        style={{
          width: '100%',
          maxWidth: '560px',
          padding: '48px 32px',
          background: 'rgba(10, 6, 14, 0.95)',
          border: '1px solid #FF0055',
          boxShadow: '0 0 30px rgba(255, 0, 85, 0.35)',
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#FF0055',
            letterSpacing: '2px',
            marginBottom: '12px',
          }}
        >
          // ERROR_SIGNAL::404_NODE_DISCONNECTED
        </div>

        <h1
          style={{
            fontSize: '64px',
            fontWeight: 900,
            color: '#FF0055',
            fontFamily: "'Orbitron', sans-serif",
            letterSpacing: '4px',
            textShadow: '0 0 25px rgba(255, 0, 85, 0.7)',
            margin: '0 0 16px',
          }}
        >
          404
        </h1>

        <h3
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: '#E5F3FF',
            fontFamily: "'Orbitron', sans-serif",
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: '12px',
          }}
        >
          Cognitive Link Severed
        </h3>

        <p
          style={{
            color: '#A0B4CB',
            fontSize: '15px',
            lineHeight: 1.6,
            marginBottom: '28px',
            fontFamily: "'Rajdhani', sans-serif",
          }}
        >
          The requested coordinate does not map to an active MindGrid cognitive gateway or UNESCO telemetry node. Re-establish quantum routing via the main console.
        </p>

        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: '#00FF66',
            color: '#03060a',
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 700,
            fontSize: '12px',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: '4px',
            boxShadow: '0 0 20px rgba(0, 255, 102, 0.45)',
          }}
        >
          <span>◀</span> RE-INITIALIZE COGNITIVE GATEWAY
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
