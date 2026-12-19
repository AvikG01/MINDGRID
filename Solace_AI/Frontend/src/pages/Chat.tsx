import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import ChatItem from "../components/chat/ChatItem";
import { IoMdSend } from "react-icons/io";
import { deleteUserChats, getUserChats, sendChatRequest } from "../helpers/api-communicator";
import toast from "react-hot-toast";

type Message = {
  role: "user" | "assistant";
  content: string;
  isOptimistic?: boolean;
};

const Chat: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const auth = useAuth();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [activeProtocol, setActiveProtocol] = useState<'de-escalate' | 'grounding' | 'circadian'>('de-escalate');
  const [purgeModalOpen, setPurgeModalOpen] = useState(false);

  // Auto-scroll to latest transmission without layout jumps
  const scrollToBottom = () => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isTransmitting]);

  // Load chat history on mount
  useLayoutEffect(() => {
    if (auth?.isLoggedIn && auth.user) {
      toast.loading("SYNCHRONIZING TELEMETRY BUFFER...", { id: "loadchats" });
      getUserChats()
        .then((data) => {
          setChatMessages([...data.chats]);
          toast.success("TELEMETRY BUFFER SYNCHRONIZED", { id: "loadchats" });
        })
        .catch((err) => {
          console.error(err);
          toast.error("TELEMETRY_SYNC_FAILURE: Unable to load history", { id: "loadchats" });
        });
    }
  }, [auth]);


  // Optimistic Message Transmission Pipeline
  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const content = inputRef.current?.value.trim();
    if (!content || isTransmitting) return;

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    // 1. Optimistic UI update: instantly render user message
    const optimisticMessage: Message = { role: "user", content, isOptimistic: true };
    setChatMessages((prev) => [...prev, optimisticMessage]);
    setIsTransmitting(true);

    try {
      // 2. Transmit to Express Backend /api/v1/chat/new
      const chatData = await sendChatRequest(content);
      // 3. Sync authoritative server state
      setChatMessages([...chatData.chats]);
      toast.success("COGNITIVE RESPONSE SYNTHESIZED", { id: "sendchat" });
    } catch (error: any) {
      console.error(error);
      toast.error("TRANSMISSION_ERROR: Cognitive core communication dropped", { id: "sendchat" });
      // Revert optimism if failed
      setChatMessages((prev) => prev.filter((m) => m !== optimisticMessage));
    } finally {
      setIsTransmitting(false);
    }
  };

  // Manual Re-sync of conversation history
  const handleRefreshHistory = async () => {
    try {
      toast.loading("RE-SYNCING CONVERSATION BUFFER...", { id: "resync" });
      const data = await getUserChats();
      setChatMessages([...data.chats]);
      toast.success("TELEMETRY BUFFER RESYNCHRONIZED", { id: "resync" });
    } catch (err) {
      toast.error("RESYNC_FAILED: Buffer reload rejected", { id: "resync" });
    }
  };

  // Emergency Purge Execution
  const executePurge = async () => {
    try {
      toast.loading("EXECUTING EMERGENCY BUFFER PURGE...", { id: "deletechats" });
      await deleteUserChats();
      setChatMessages([]);
      setPurgeModalOpen(false);
      toast.success("BUFFER PURGED // ZERO-LOG APPLIED", { id: "deletechats" });
    } catch (error) {
      console.error(error);
      toast.error("PURGE_REJECTED: Server rejected clearance wipe", { id: "deletechats" });
    }
  };

  const handleProtocolSelect = (protocol: 'de-escalate' | 'grounding' | 'circadian', promptText: string) => {
    setActiveProtocol(protocol);
    if (inputRef.current) {
      inputRef.current.value = promptText;
      inputRef.current.focus();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flex: 1,
        width: '100%',
        maxWidth: '1750px',
        margin: '0 auto',
        padding: '16px 20px',
        gap: '20px',
        height: 'calc(100vh - 110px)',
        minHeight: '620px',
        position: 'relative',
      }}
    >
      {/* Left Sidebar: Cognitive Telemetry & Mission Controls */}
      <aside
        className="cyber-panel"
        style={{
          width: '350px',
          display: 'flex',
          flexDirection: 'column',
          padding: '22px',
          gap: '18px',
          flexShrink: 0,
          background: 'rgba(5, 12, 24, 0.94)',
          border: '1px solid rgba(0, 255, 102, 0.32)',
          overflowY: 'auto',
        }}
      >
        {/* Operator Profile Card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            paddingBottom: '16px',
            borderBottom: '1px solid rgba(0, 255, 102, 0.2)',
          }}
        >
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '4px',
              background: 'rgba(0, 255, 102, 0.12)',
              border: '2px solid #00FF66',
              boxShadow: '0 0 16px rgba(0, 255, 102, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Orbitron', sans-serif",
              fontWeight: 800,
              fontSize: '18px',
              color: '#00FF66',
            }}
          >
            {auth?.user?.name ? auth.user.name[0].toUpperCase() : 'U'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <span
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: '15px',
                fontWeight: 700,
                color: '#E5F3FF',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {auth?.user?.name || 'Sovereign Operator'}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#00F0FF',
                letterSpacing: '0.6px',
              }}
            >
              CLEARANCE: UNESCO L-3
            </span>
          </div>
        </div>

        {/* Cognitive Telemetry & Live EEG Pulse */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
            }}
          >
            <span style={{ color: '#7E93AE' }}>NEURAL STABILITY:</span>
            <span style={{ color: '#00FF66', fontWeight: 700 }}>98.4% [OPTIMAL]</span>
          </div>

          {/* Simulated Animated EEG Frequency Bars */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '3px',
              height: '32px',
              padding: '4px 8px',
              background: 'rgba(0,0,0,0.5)',
              borderRadius: '4px',
              border: '1px solid rgba(0, 255, 102, 0.25)',
            }}
          >
            {[45, 80, 60, 95, 30, 75, 50, 90, 40, 85, 70, 95, 60, 80, 50, 90, 65, 85].map((val, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: `${val}%`,
                  background: val > 75 ? '#00FF66' : '#00F0FF',
                  borderRadius: '1px',
                  boxShadow: `0 0 6px ${val > 75 ? '#00FF66' : '#00F0FF'}`,
                  animation: `eegOscillation ${1.2 + (idx % 4) * 0.3}s ease-in-out infinite alternate`,
                }}
              />
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#556E88',
            }}
          >
            <span>CIPHER: AES-GCM-256</span>
            <span>SIGNED_COOKIE: OK</span>
          </div>
        </div>

        {/* Cognitive Protocol Shortcuts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
          <span
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '11px',
              color: '#00F0FF',
              fontWeight: 700,
              letterSpacing: '1px',
            }}
          >
            // GUIDED PROTOCOL DIRECTIVES
          </span>

          <button
            type="button"
            onClick={() => handleProtocolSelect('de-escalate', 'I am experiencing intense cognitive overload and need a structured de-escalation protocol.')}
            style={{
              padding: '10px 12px',
              textAlign: 'left',
              background: activeProtocol === 'de-escalate' ? 'rgba(0, 255, 102, 0.16)' : 'rgba(0,0,0,0.4)',
              border: `1px solid ${activeProtocol === 'de-escalate' ? '#00FF66' : 'rgba(255, 255, 255, 0.1)'}`,
              borderRadius: '3px',
              color: activeProtocol === 'de-escalate' ? '#00FF66' : '#CBE5FF',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            ▶ [P1] Anxiety De-escalation
          </button>

          <button
            type="button"
            onClick={() => handleProtocolSelect('grounding', 'Help me perform a 5-4-3-2-1 sensory grounding exercise right now.')}
            style={{
              padding: '10px 12px',
              textAlign: 'left',
              background: activeProtocol === 'grounding' ? 'rgba(0, 255, 102, 0.16)' : 'rgba(0,0,0,0.4)',
              border: `1px solid ${activeProtocol === 'grounding' ? '#00FF66' : 'rgba(255, 255, 255, 0.1)'}`,
              borderRadius: '3px',
              color: activeProtocol === 'grounding' ? '#00FF66' : '#CBE5FF',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            ▶ [P2] Sensory Grounding (5-4-3-2-1)
          </button>

          <button
            type="button"
            onClick={() => handleProtocolSelect('circadian', 'My mind races before sleep. Guide me through a sleep harmonization sequence.')}
            style={{
              padding: '10px 12px',
              textAlign: 'left',
              background: activeProtocol === 'circadian' ? 'rgba(0, 255, 102, 0.16)' : 'rgba(0,0,0,0.4)',
              border: `1px solid ${activeProtocol === 'circadian' ? '#00FF66' : 'rgba(255, 255, 255, 0.1)'}`,
              borderRadius: '3px',
              color: activeProtocol === 'circadian' ? '#00FF66' : '#CBE5FF',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            ▶ [P3] Circadian & Sleep Reset
          </button>
        </div>

        {/* Confidentiality Pill */}
        <div
          style={{
            marginTop: 'auto',
            padding: '12px',
            background: 'rgba(0, 240, 255, 0.05)',
            border: '1px solid rgba(0, 240, 255, 0.2)',
            borderRadius: '4px',
            fontSize: '11px',
            color: '#7E93AE',
            fontFamily: "'JetBrains Mono', monospace",
            lineHeight: 1.5,
          }}
        >
          <span style={{ color: '#00F0FF', fontWeight: 700 }}>UNESCO SOVEREIGN PRIVACY:</span>
          <br />
          No conversation data is harvested or indexed. Your session is cryptographically locked to this node.
        </div>

        {/* Emergency Crisis Purge Trigger in Neon Red (#FF0055) */}
        <button
          type="button"
          onClick={() => setPurgeModalOpen(true)}
          style={{
            width: '100%',
            padding: '12px',
            background: 'rgba(255, 0, 85, 0.12)',
            border: '1px solid #FF0055',
            color: '#FF0055',
            borderRadius: '4px',
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(255, 0, 85, 0.25)',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 0, 85, 0.25)';
            e.currentTarget.style.boxShadow = '0 0 25px rgba(255, 0, 85, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 0, 85, 0.12)';
            e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 0, 85, 0.25)';
          }}
        >
          <span>⚠</span> PURGE CONVERSATION BUFFER
        </button>
      </aside>

      {/* Main Central Chat Stream & Command Console */}
      <main
        className="cyber-panel"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(5, 12, 24, 0.92)',
          border: '1px solid rgba(0, 255, 102, 0.32)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Stream Top Telemetry Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 22px',
            background: 'rgba(3, 7, 15, 0.88)',
            borderBottom: '1px solid rgba(0, 255, 102, 0.2)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-green" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00FF66', display: 'inline-block' }} />
            <span style={{ color: '#00FF66', fontWeight: 700 }}>COGNITIVE_TERMINAL::STREAM_OPEN</span>
            <span style={{ color: '#5D7491' }}>//</span>
            <span style={{ color: '#CBE5FF' }}>CACHED_MESSAGES: {chatMessages.length}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              type="button"
              onClick={handleRefreshHistory}
              title="Re-synchronize conversation history from MongoDB"
              style={{
                background: 'rgba(0, 255, 102, 0.08)',
                border: '1px solid rgba(0, 255, 102, 0.35)',
                color: '#00FF66',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                padding: '4px 10px',
                borderRadius: '3px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 255, 102, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 10px rgba(0, 255, 102, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 255, 102, 0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              ⟳ RESYNC BUFFER
            </button>
            <span style={{ color: '#00F0FF' }}>MODEL: GPT-3.5_MINDGRID_TUNED</span>
            <span style={{ color: '#7E93AE' }}>UNESCO-NODE-01</span>
          </div>
        </div>

        {/* Chat Messages Scrolling Feed */}
        <div
          ref={chatScrollRef}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {chatMessages.length === 0 ? (
            <div
              className="animate-fade-in-scale"
              style={{
                margin: 'auto',
                maxWidth: '560px',
                textAlign: 'center',
                padding: '36px 26px',
                background: 'rgba(0, 255, 102, 0.04)',
                border: '1px solid rgba(0, 255, 102, 0.25)',
                borderRadius: '6px',
                boxShadow: '0 0 35px rgba(0, 255, 102, 0.1)',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  margin: '0 auto 16px',
                  borderRadius: '50%',
                  background: 'rgba(0, 255, 102, 0.12)',
                  border: '2px solid #00FF66',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 20px rgba(0, 255, 102, 0.4)',
                }}
              >
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#00FF66" strokeWidth="2">
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
                  <circle cx="12" cy="12" r="3" fill="#00FF66" />
                </svg>
              </div>
              <h3
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: '18px',
                  color: '#E5F3FF',
                  letterSpacing: '1.5px',
                  marginBottom: '10px',
                }}
              >
                MindGrid Cognitive Core <span style={{ color: '#00FF66' }}>Standing By</span>
              </h3>
              <p style={{ color: '#8BA4C4', fontSize: '14px', lineHeight: 1.65 }}>
                Your sovereign, non-judgmental decompression console. Transmit your unfiltered thoughts, stress factors, or acute anxiety. MindGrid listens with clinical empathy and provides grounded guidance in real time.
              </p>
            </div>
          ) : (
            chatMessages.map((msg, index) => (
              <ChatItem
                key={index}
                role={msg.role}
                content={msg.content}
                isOptimistic={msg.isOptimistic}
              />
            ))
          )}

          {/* Real-time Synthesizing Telemetry Indicator */}
          {isTransmitting && (
            <div
              className="animate-fade-in-up"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 18px',
                margin: '8px 0',
                background: 'rgba(0, 255, 102, 0.08)',
                border: '1px solid rgba(0, 255, 102, 0.35)',
                borderRadius: '4px',
                width: 'fit-content',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: '#00FF66',
                boxShadow: '0 0 15px rgba(0, 255, 102, 0.2)',
              }}
            >
              <span className="pulse-green" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00FF66', display: 'inline-block' }} />
              <span>[MINDGRID_CORE] COMPUTING EMPATHIC DE-ESCALATION VECTORS...</span>
            </div>
          )}
        </div>

        {/* Command Line Input Console */}
        <form
          onSubmit={handleSubmit}
          style={{
            padding: '16px 20px',
            background: 'rgba(3, 7, 15, 0.96)',
            borderTop: '1px solid rgba(0, 255, 102, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              position: 'relative',
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(6, 14, 26, 0.92)',
              border: '1px solid rgba(0, 255, 102, 0.32)',
              borderRadius: '4px',
              padding: '0 16px',
              transition: 'border-color 0.2s ease',
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: '#00FF66',
                fontWeight: 700,
                marginRight: '10px',
                userSelect: 'none',
              }}
            >
              mindgrid://&gt;
            </span>

            <input
              ref={inputRef}
              type="text"
              disabled={isTransmitting}
              placeholder="Transmit your thoughts, anxiety trigger, or request de-escalation guidance..."
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#E5F3FF',
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: '16px',
                letterSpacing: '0.5px',
                padding: '14px 0',
              }}
            />

            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#4B637F',
                marginLeft: '8px',
                whiteSpace: 'nowrap',
              }}
            >
              [ENTER] TRANSMIT
            </span>
          </div>

          <button
            type="submit"
            disabled={isTransmitting}
            style={{
              padding: '14px 22px',
              background: isTransmitting ? 'rgba(0, 255, 102, 0.4)' : '#00FF66',
              color: '#03060a',
              border: 'none',
              borderRadius: '4px',
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              cursor: isTransmitting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 0 20px rgba(0, 255, 102, 0.35)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isTransmitting) {
                e.currentTarget.style.boxShadow = '0 0 28px rgba(0, 255, 102, 0.7)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isTransmitting) {
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 255, 102, 0.35)';
              }
            }}
          >
            <span>TRANSMIT</span>
            <IoMdSend size={16} />
          </button>
        </form>
      </main>

      {/* Emergency Purge Confirmation Modal */}
      {purgeModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '16px',
          }}
        >
          <div
            className="cyber-panel-red animate-fade-in-scale"
            style={{
              width: '100%',
              maxWidth: '480px',
              padding: '32px 28px',
              background: 'rgba(12, 6, 14, 0.98)',
              border: '2px solid #FF0055',
              boxShadow: '0 0 40px rgba(255, 0, 85, 0.5)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                color: '#FF0055',
                letterSpacing: '2px',
                marginBottom: '10px',
              }}
            >
              // CRITICAL_SECURITY_OVERRIDE
            </div>

            <h3
              style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: '20px',
                color: '#FF0055',
                textTransform: 'uppercase',
                marginBottom: '14px',
              }}
            >
              Purge Cognitive Buffer?
            </h3>

            <p
              style={{
                color: '#A0B4CB',
                fontSize: '14px',
                lineHeight: 1.6,
                marginBottom: '26px',
                fontFamily: "'Rajdhani', sans-serif",
              }}
            >
              This action will permanently delete all session chat history from the MongoDB cluster. Your messages cannot be recovered.
            </p>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setPurgeModalOpen(false)}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#E5F3FF',
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: '11px',
                  fontWeight: 700,
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                CANCEL
              </button>

              <button
                type="button"
                onClick={executePurge}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: '#FF0055',
                  border: 'none',
                  color: '#ffffff',
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: '11px',
                  fontWeight: 800,
                  borderRadius: '4px',
                  cursor: 'pointer',
                  boxShadow: '0 0 20px rgba(255, 0, 85, 0.6)',
                }}
              >
                CONFIRM PURGE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
