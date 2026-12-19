import React from 'react';
import Header from "./components/Header";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/shared/ProtectedRoute";
import PublicOnlyRoute from "./components/shared/PublicOnlyRoute";

const App: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        background: 'var(--cyber-bg)',
      }}
    >
      {/* Immersive Navigation & Status Shell */}
      <Header />

      {/* Main Viewport Container */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Public-Only Gateway Routes: Redirects to /chat if already authenticated */}
          <Route 
            path="/login" 
            element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            } 
          />
          <Route 
            path="/signup" 
            element={
              <PublicOnlyRoute>
                <Signup />
              </PublicOnlyRoute>
            } 
          />
          
          {/* Authenticated-Only Mission Route: Blocks unauthenticated access and verifies signed cookie */}
          <Route 
            path="/chat" 
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            } 
          />

          {/* Catch-All 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Persistent Global Security Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          background: 'rgba(2, 5, 10, 0.85)',
          padding: '8px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '10px',
          color: '#556E88',
        }}
      >
        <div>UNESCO COGNITIVE GOVERNANCE FRAMEWORK // STRICT ANONYMITY PROTOCOL</div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span style={{ color: '#00FF66' }}>● TLS-1.3</span>
          <span style={{ color: '#00F0FF' }}>● SHA-256 HMAC</span>
          <span style={{ color: '#7E93AE' }}>v2.6.0-PROD</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
