import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

type Props = {
  children: React.ReactElement;
};

const PublicOnlyRoute: React.FC<Props> = ({ children }) => {
  const { isLoggedIn, isLoading, user } = useAuth();

  // Defer redirect during initial session verification
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 140px)',
          width: '100%',
        }}
      >
        <span
          className="pulse-green"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#00FF66',
          }}
        >
          // VERIFYING_SESSION_STATE...
        </span>
      </div>
    );
  }

  // Already authenticated: bypass gateway and enter console directly
  if (isLoggedIn && user) {
    return <Navigate to="/chat" replace />;
  }

  return children;
};

export default PublicOnlyRoute;
