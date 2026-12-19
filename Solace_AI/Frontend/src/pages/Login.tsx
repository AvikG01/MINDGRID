import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import CustomizedInput from "../components/shared/CustomizedInput";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  const destination = (location.state as any)?.from?.pathname || "/chat";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});

    if (!email || !password) {
      const initialErrors: { email?: string; password?: string } = {};
      if (!email) initialErrors.email = "Email parameter is mandatory";
      if (!password) initialErrors.password = "Clearance cipher is mandatory";
      setFieldErrors(initialErrors);
      toast.error("PARAM_REQUIRED: Email and clearance cipher are mandatory", { id: "login" });
      return;
    }

    try {
      setIsAuthenticating(true);
      toast.loading("VERIFYING BIOMETRICS & HMAC SIGNATURE...", { id: "login" });
      await auth?.login(email, password);
      toast.success("CLEARANCE VERIFIED: Initializing MindGrid Console", { id: "login" });
      navigate(destination, { replace: true });
    } catch (error: any) {
      console.error("Login verification failed:", error);
      const newErrors: { email?: string; password?: string } = {};
      
      // Handle express-validator 422 rejections specifically
      if (error?.validationErrors && Array.isArray(error.validationErrors)) {
        error.validationErrors.forEach((ve: any) => {
          const field = ve.path || ve.param;
          if (field === 'email' || field === 'password') {
            newErrors[field as 'email' | 'password'] = ve.msg;
          }
        });
        setFieldErrors(newErrors);
        toast.error(`VALIDATION_REJECTION: ${error.message}`, { id: "login" });
      } else {
        toast.error(error.message || "CLEARANCE_REJECTED: Invalid Credentials or Node Mismatch", { id: "login" });
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setFieldErrors({});
    toast("DEMO KEY LOADED // PROCEED WITH AUTHORIZATION", {
      icon: '🔑',
      style: {
        background: '#040d1a',
        color: '#00FF66',
        border: '1px solid #00FF66',
      },
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 140px)',
        padding: '32px 16px',
        width: '100%',
      }}
    >
      <div
        className="cyber-panel animate-fade-in-scale"
        style={{
          width: '100%',
          maxWidth: '490px',
          padding: '38px 34px',
          background: 'rgba(5, 12, 24, 0.94)',
          border: '1px solid rgba(0, 255, 102, 0.35)',
          boxShadow: '0 16px 48px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 255, 102, 0.2)',
          position: 'relative',
        }}
      >
        {/* Top Telemetry Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0, 255, 102, 0.2)',
            paddingBottom: '14px',
            marginBottom: '26px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              className="pulse-green"
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#00FF66',
                display: 'inline-block',
              }}
            />
            <span style={{ color: '#00FF66', fontWeight: 700 }}>GATEWAY::PORT_5000</span>
          </div>
          <span style={{ color: '#00F0FF' }}>CLEARANCE_GATE_v2.6</span>
        </div>

        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2
            style={{
              fontSize: '26px',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#E5F3FF',
              letterSpacing: '2px',
              textShadow: '0 0 14px rgba(0, 255, 102, 0.35)',
            }}
          >
            Clearance <span style={{ color: '#00FF66' }}>Login</span>
          </h2>
          <p
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '14px',
              color: '#8BA4C4',
              marginTop: '4px',
            }}
          >
            Authenticate sovereign operator identity to establish cognitive stream
          </p>
        </div>

        {/* Demo Fast-Track Keys */}
        <div style={{ marginBottom: '22px' }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              color: '#00F0FF',
              marginBottom: '8px',
              letterSpacing: '0.8px',
            }}
          >
            // FAST_CLEARANCE_KEYS (ONE-CLICK POPULATE):
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => handleQuickFill('demo@solace.ai', 'Password123!')}
              style={{
                flex: 1,
                padding: '8px 10px',
                background: 'rgba(0, 255, 102, 0.08)',
                border: '1px solid rgba(0, 255, 102, 0.35)',
                color: '#00FF66',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                fontWeight: 600,
                borderRadius: '3px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 255, 102, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 255, 102, 0.08)';
              }}
            >
              🔑 Demo User
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('alex@solace.ai', 'Password123!')}
              style={{
                flex: 1,
                padding: '8px 10px',
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.35)',
                color: '#00F0FF',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                fontWeight: 600,
                borderRadius: '3px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.08)';
              }}
            >
              🔑 Alex Rivera
            </button>
          </div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} noValidate>
          <CustomizedInput
            type="email"
            name="email"
            label="Operator Node Address"
            placeholder="operator@mindgrid.unesco.org"
            value={email}
            error={fieldErrors.email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />

          <div style={{ position: 'relative' }}>
            <CustomizedInput
              type={showPassword ? "text" : "password"}
              name="password"
              label="Cryptographic Cipher"
              placeholder="••••••••••••"
              value={password}
              error={fieldErrors.password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '12px',
                top: '38px',
                background: 'transparent',
                border: 'none',
                color: showPassword ? '#00FF66' : '#7E93AE',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              {showPassword ? '[HIDE]' : '[VIEW]'}
            </button>
          </div>

          <button
            type="submit"
            disabled={isAuthenticating}
            style={{
              width: '100%',
              padding: '15px',
              marginTop: '14px',
              background: isAuthenticating ? 'rgba(0, 255, 102, 0.4)' : '#00FF66',
              color: '#03060a',
              border: 'none',
              borderRadius: '4px',
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '13px',
              fontWeight: 800,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              cursor: isAuthenticating ? 'not-allowed' : 'pointer',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.45)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isAuthenticating) {
                e.currentTarget.style.boxShadow = '0 0 35px rgba(0, 255, 102, 0.8)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isAuthenticating) {
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 255, 102, 0.45)';
              }
            }}
          >
            {isAuthenticating ? "VERIFYING TELEMETRY..." : "AUTHORIZE & ENTER CONSOLE"}
          </button>
        </form>

        {/* Link to Signup */}
        <div
          style={{
            marginTop: '26px',
            textAlign: 'center',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#7E93AE',
          }}
        >
          No registered cognitive node?{' '}
          <Link
            to="/signup"
            style={{
              color: '#00F0FF',
              textDecoration: 'none',
              fontWeight: 700,
            }}
          >
            Enroll New Node &gt;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
