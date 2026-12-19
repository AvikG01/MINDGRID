import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

type Props = {
  content: string;
  role: 'user' | 'assistant';
  timestamp?: string;
  isOptimistic?: boolean;
};

const ChatItem: React.FC<Props> = ({ content, role, timestamp, isOptimistic = false }) => {
  const auth = useAuth();
  const [copied, setCopied] = useState(false);
  const isAssistant = role === 'assistant';

  const currentTime = timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("PAYLOAD COPIED TO SYSTEM CLIPBOARD", { id: "copy-clip" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="animate-fade-in-up"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        margin: '10px 0',
        padding: '0 4px',
        opacity: isOptimistic ? 0.85 : 1,
        transition: 'opacity 0.2s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          flexDirection: isAssistant ? 'row' : 'row-reverse',
        }}
      >
        {/* Cyber Hex Badge Avatar */}
        <div
          style={{
            flexShrink: 0,
            width: '40px',
            height: '40px',
            borderRadius: '4px',
            background: isAssistant ? 'rgba(0, 255, 102, 0.12)' : 'rgba(0, 240, 255, 0.12)',
            border: isAssistant ? '1px solid #00FF66' : '1px solid #00F0FF',
            boxShadow: isAssistant 
              ? '0 0 14px rgba(0, 255, 102, 0.45)' 
              : '0 0 14px rgba(0, 240, 255, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Orbitron', sans-serif",
            fontWeight: 800,
            fontSize: '13px',
            color: isAssistant ? '#00FF66' : '#00F0FF',
            userSelect: 'none',
          }}
        >
          {isAssistant ? (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00FF66" strokeWidth="2">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
              <circle cx="12" cy="12" r="3" fill="#00FF66" />
            </svg>
          ) : (
            <span>
              {auth?.user?.name ? auth.user.name[0].toUpperCase() : 'U'}
            </span>
          )}
        </div>

        {/* Message Content Container */}
        <div
          style={{
            maxWidth: '82%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: isAssistant ? 'flex-start' : 'flex-end',
          }}
        >
          {/* Metadata Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '6px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              letterSpacing: '0.8px',
              color: isAssistant ? '#00FF66' : '#00F0FF',
            }}
          >
            <span style={{ fontWeight: 700 }}>
              {isAssistant ? '[MINDGRID_CORE]' : `[OPERATOR::${auth?.user?.name?.toUpperCase() || 'SOVEREIGN'}]`}
            </span>
            <span style={{ color: '#4B637F' }}>•</span>
            <span style={{ color: '#7E93AE' }}>{currentTime}</span>

            {isAssistant ? (
              <span
                style={{
                  background: 'rgba(0, 255, 102, 0.1)',
                  color: '#00FF66',
                  padding: '1px 6px',
                  borderRadius: '2px',
                  border: '1px solid rgba(0, 255, 102, 0.3)',
                  fontSize: '9px',
                }}
              >
                DE-ESCALATION_ACTIVE
              </span>
            ) : (
              <span
                style={{
                  background: 'rgba(0, 240, 255, 0.1)',
                  color: '#00F0FF',
                  padding: '1px 6px',
                  borderRadius: '2px',
                  border: '1px solid rgba(0, 240, 255, 0.3)',
                  fontSize: '9px',
                }}
              >
                {isOptimistic ? 'TRANSMITTING...' : 'DELIVERED'}
              </span>
            )}
          </div>

          {/* Glassmorphic Payload Bubble */}
          <div
            style={{
              position: 'relative',
              background: isAssistant 
                ? 'rgba(6, 14, 26, 0.92)' 
                : 'rgba(4, 18, 34, 0.9)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: isAssistant 
                ? '1px solid rgba(0, 255, 102, 0.35)' 
                : '1px solid rgba(0, 240, 255, 0.35)',
              borderRadius: isAssistant ? '2px 12px 12px 12px' : '12px 2px 12px 12px',
              padding: '16px 20px',
              boxShadow: isAssistant
                ? '0 6px 25px rgba(0, 0, 0, 0.7), 0 0 15px rgba(0, 255, 102, 0.1)'
                : '0 6px 25px rgba(0, 0, 0, 0.7), 0 0 15px rgba(0, 240, 255, 0.1)',
              color: '#E5F3FF',
              fontSize: '15px',
              lineHeight: 1.7,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'left',
              fontFamily: "'Rajdhani', sans-serif",
              fontWeight: 500,
              letterSpacing: '0.4px',
            }}
          >
            {content}

            {/* Quick Action Overlay (Copy) */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: '10px',
                paddingTop: '6px',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
              }}
            >
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: copied ? '#00FF66' : '#5D7491',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  cursor: 'pointer',
                  padding: '2px 6px',
                  borderRadius: '2px',
                  transition: 'color 0.15s ease',
                }}
              >
                {copied ? '[COPIED]' : '[COPY_PAYLOAD]'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatItem;
