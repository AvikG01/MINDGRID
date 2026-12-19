import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link 
      to="/" 
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        textDecoration: "none",
        userSelect: "none",
      }}
    >
      {/* High-Tech Cybernetic UNESCO MindGrid Insignia */}
      <div 
        style={{
          position: "relative",
          width: "42px",
          height: "42px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox="0 0 100 100" width="42" height="42" style={{ filter: "drop-shadow(0 0 8px rgba(0, 255, 102, 0.6))" }}>
          <polygon
            points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
            fill="rgba(5, 12, 24, 0.85)"
            stroke="#00FF66"
            strokeWidth="5"
          />
          {/* Inner Hexagon */}
          <polygon
            points="50,22 80,37 80,63 50,78 20,63 20,37"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.5"
            strokeDasharray="4 2"
          />
          {/* Central Neural Core */}
          <circle cx="50" cy="50" r="10" fill="#00FF66" />
          <line x1="50" y1="5" x2="50" y2="22" stroke="#00FF66" strokeWidth="2" />
          <line x1="50" y1="78" x2="50" y2="95" stroke="#00FF66" strokeWidth="2" />
          <line x1="5" y1="50" x2="20" y2="50" stroke="#00F0FF" strokeWidth="2" />
          <line x1="80" y1="50" x2="95" y2="50" stroke="#00F0FF" strokeWidth="2" />
        </svg>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
          <span 
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "20px",
              fontWeight: 800,
              letterSpacing: "2.5px",
              color: "#E5F3FF",
              textShadow: "0 0 12px rgba(0, 255, 102, 0.45)",
            }}
          >
            MIND<span style={{ color: "#00FF66" }}>GRID</span>
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              padding: "1px 5px",
              borderRadius: "2px",
              background: "rgba(0, 240, 255, 0.15)",
              color: "#00F0FF",
              border: "1px solid rgba(0, 240, 255, 0.35)",
              letterSpacing: "0.5px",
            }}
          >
            v2.6.0
          </span>
        </div>
        <span 
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: "11px",
            letterSpacing: "1.8px",
            color: "#7E93AE",
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          UNESCO Global Cognitive Support
        </span>
      </div>
    </Link>
  );
};

export default Logo;
