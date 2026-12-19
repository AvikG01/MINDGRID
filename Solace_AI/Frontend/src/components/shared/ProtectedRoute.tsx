import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

type Props = {
  children: React.ReactElement;
};

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const { isLoggedIn, isLoading, user } = useAuth();
  const location = useLocation();

  // In-flight session verification state: zero layout shift or premature redirect
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 140px)',
          width: '100%',
          gap: '20px',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '64px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            className="pulse-green"
            style={{
              position: 'absolute',
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              border: '2px solid #00FF66',
            }}
          />
          <svg viewBox="0 0 100 100" width="48" height="48" style={{ filter: "drop-shadow(0 0 10px rgba(0, 255, 102, 0.7))" }}>
            <polygon
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
              fill="rgba(5, 12, 24, 0.9)"
              stroke="#00FF66"
              strokeWidth="5"
            />
            <circle cx="50" cy="50" r="14" fill="#00FF66" />
          </svg>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '14px',
              fontWeight: 700,
              color: '#00FF66',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            Verifying Cryptographic Clearance
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              color: '#7E93AE',
              letterSpacing: '0.8px',
            }}
          >
            // RESOLVING_SIGNED_COOKIE::GET_/api/v1/user/auth-status
          </div>
        </div>
      </div>
    );
  }

  // Unauthenticated: Securely redirect to login and remember attempted route
  if (!isLoggedIn || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
