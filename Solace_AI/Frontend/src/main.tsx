import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import { Toaster } from 'react-hot-toast';
import axios from "axios";

// Retain exact backend REST API routing contract
axios.defaults.baseURL = "http://localhost:5000/api/v1";
axios.defaults.withCredentials = true;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Toaster 
          position="top-right" 
          toastOptions={{
            style: {
              background: 'rgba(8, 14, 26, 0.95)',
              color: '#E5F3FF',
              border: '1px solid rgba(0, 255, 102, 0.3)',
              boxShadow: '0 0 20px rgba(0, 0, 0, 0.8), 0 0 10px rgba(0, 255, 102, 0.2)',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '13px',
              letterSpacing: '0.5px',
              borderRadius: '4px',
              backdropFilter: 'blur(10px)',
            },
            success: {
              iconTheme: {
                primary: '#00FF66',
                secondary: '#03060a',
              },
              style: {
                border: '1px solid #00FF66',
                boxShadow: '0 0 18px rgba(0, 255, 102, 0.45)',
                color: '#00FF66',
                fontWeight: 600,
              },
            },
            error: {
              iconTheme: {
                primary: '#FF0055',
                secondary: '#ffffff',
              },
              style: {
                border: '1px solid #FF0055',
                boxShadow: '0 0 18px rgba(255, 0, 85, 0.45)',
                color: '#FF0055',
                fontWeight: 600,
              },
            },
          }}
        />
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>,
);
