import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from './shared/Logo';
import { useAuth } from "../context/AuthContext";
import NavLink from './shared/NavLink';

const Header: React.FC = () => {
  const auth = useAuth();
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toTimeString().split(' ')[0] + ' UTC' + (now.getTimezoneOffset() <= 0 ? '+' : '-') + Math.abs(Math.floor(now.getTimezoneOffset() / 60)).toString().padStart(2, '0'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        width: '100%',
        background: 'rgba(3, 7, 15, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0, 255, 102, 0.25)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 255, 102, 0.1)',
      }}
    >
      {/* Top Micro-Telemetry Ribbon */}
      <div
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          padding: '3px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          letterSpacing: '0.8px',
          color: '#5E7896',
          background: 'rgba(0, 0, 0, 0.5)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              className="pulse-green"
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#00FF66',
                display: 'inline-block',
              }}
            />
            <span style={{ color: '#00FF66', fontWeight: 600 }}>UNESCO-MINDGRID // GLOBAL_NODE_ALPHA</span>
          </div>
          <span style={{ opacity: 0.3 }}>|</span>
          <span style={{ color: '#00F0FF' }}>LATENCY: 14ms [OPTIMAL]</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span style={{ color: '#8BA4C4' }}>TIME: {currentTime || 'SYNCING...'}</span>
          <span style={{ opacity: 0.3 }}>|</span>
          <span style={{ color: '#00FF66' }}>
            {auth?.isLoggedIn ? `OPERATOR_ID: ${auth.user?.name.toUpperCase()}` : 'STATUS: PUBLIC_GATEWAY'}
          </span>
        </div>
      </div>

      {/* Main Navigation Shell */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1650px',
          margin: '0 auto',
          padding: '10px 24px',
        }}
      >
        <Logo />

        {/* Desktop Navigation Links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
          className="desktop-nav"
        >
          {auth?.isLoggedIn ? (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 12px',
                  borderRadius: '3px',
                  background: 'rgba(0, 255, 102, 0.08)',
                  border: '1px solid rgba(0, 255, 102, 0.25)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  marginRight: '8px',
                }}
              >
                <span style={{ color: '#00FF66' }}>CLEARANCE:</span>
                <span style={{ color: '#E5F3FF', fontWeight: 700 }}>LEVEL-3 COGNITIVE</span>
              </div>

              <NavLink 
                to="/chat" 
                text="Terminal Console" 
                variant="green" 
              />
              <NavLink 
                to="/login" 
                text="Disconnect" 
                variant="red" 
                onClick={auth.logout} 
              />
            </>
          ) : (
            <>
              <NavLink 
                to="/login" 
                text="Access Node" 
                variant="green" 
              />
              <NavLink 
                to="/signup" 
                text="Register Node" 
                variant="cyan" 
              />
            </>
          )}
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'transparent',
            border: '1px solid rgba(0, 255, 102, 0.4)',
            color: '#00FF66',
            padding: '6px 10px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
          className="mobile-toggle"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Slide-Down Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            padding: '16px 24px',
            background: 'rgba(3, 7, 15, 0.98)',
            borderTop: '1px solid rgba(0, 255, 102, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {auth?.isLoggedIn ? (
            <>
              <NavLink to="/chat" text="Terminal Console" variant="green" />
              <NavLink to="/login" text="Disconnect" variant="red" onClick={auth.logout} />
            </>
          ) : (
            <>
              <NavLink to="/login" text="Access Node" variant="green" />
              <NavLink to="/signup" text="Register Node" variant="cyan" />
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
};

export default Header;
