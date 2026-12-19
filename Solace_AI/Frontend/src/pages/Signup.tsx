import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import CustomizedInput from "../components/shared/CustomizedInput";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});

    const initialErrors: { name?: string; email?: string; password?: string } = {};
    if (!name) initialErrors.name = "Operator designation is required";
    if (!email) initialErrors.email = "Node transmission address is required";
    if (!password) initialErrors.password = "Cryptographic cipher is required";
    else if (password.length < 8) initialErrors.password = "Cipher should contain at least 8 characters";

    if (Object.keys(initialErrors).length > 0) {
      setFieldErrors(initialErrors);
      toast.error("PARAM_REQUIRED: Incomplete registration parameters", { id: "signup" });
      return;
    }

    try {
      setIsRegistering(true);
      toast.loading("PROVISIONING QUANTUM CIPHER NODE...", { id: "signup" });
      await auth?.signup(name, email, password);
      toast.success("NODE INITIALIZED: Entering MindGrid Console", { id: "signup" });
      navigate("/chat", { replace: true });
    } catch (error: any) {
      console.error("Signup failed:", error);
      const newErrors: { name?: string; email?: string; password?: string } = {};

      // Handle express-validator 422 rejections specifically
      if (error?.validationErrors && Array.isArray(error.validationErrors)) {
        error.validationErrors.forEach((ve: any) => {
          const field = ve.path || ve.param;
          if (field === 'name' || field === 'email' || field === 'password') {
            newErrors[field as 'name' | 'email' | 'password'] = ve.msg;
          }
        });
        setFieldErrors(newErrors);
        toast.error(`VALIDATION_REJECTION: ${error.message}`, { id: "signup" });
      } else {
        toast.error(error.message || "PROVISION_FAILED: Node or Address Already Registered", { id: "signup" });
      }
    } finally {
      setIsRegistering(false);
    }
  };

  // Compute cipher entropy strength
  const getCipherStrength = () => {
    if (password.length === 0) return { label: 'EMPTY', color: '#556E88', width: '0%' };
    if (password.length < 8) return { label: 'INSUFFICIENT (< 8 CHARS)', color: '#FF0055', width: '35%' };
    if (password.length < 12) return { label: 'VALID (>= 8 CHARS)', color: '#00F0FF', width: '70%' };
    return { label: 'QUANTUM-RESILIENT (STRONG)', color: '#00FF66', width: '100%' };
  };

  const strength = getCipherStrength();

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
          maxWidth: '520px',
          padding: '38px 34px',
          background: 'rgba(5, 12, 24, 0.94)',
          border: '1px solid rgba(0, 240, 255, 0.35)',
          boxShadow: '0 16px 48px rgba(0, 0, 0, 0.85), 0 0 30px rgba(0, 240, 255, 0.2)',
          position: 'relative',
        }}
      >
        {/* Top Telemetry Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
            paddingBottom: '14px',
            marginBottom: '26px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: '#00F0FF',
                display: 'inline-block',
              }}
            />
            <span style={{ color: '#00F0FF', fontWeight: 700 }}>NEW_NODE_PROVISIONING</span>
          </div>
          <span style={{ color: '#00FF66' }}>CLEARANCE_L3</span>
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
              textShadow: '0 0 14px rgba(0, 240, 255, 0.35)',
            }}
          >
            Node <span style={{ color: '#00F0FF' }}>Enrollment</span>
          </h2>
          <p
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '14px',
              color: '#8BA4C4',
              marginTop: '4px',
            }}
          >
            Provision an encrypted cognitive support link within the UNESCO MindGrid
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} noValidate>
          <CustomizedInput
            type="text"
            name="name"
            label="Operator Designation"
            placeholder="Agent / Specialist / User Name"
            value={name}
            error={fieldErrors.name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />

          <CustomizedInput
            type="email"
            name="email"
            label="Node Transmission Address"
            placeholder="node.operator@mindgrid.unesco.org"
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
              label="Cryptographic Cipher (Min 8 Chars)"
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

          {/* Real-time Entropy & Security Meter */}
          <div
            style={{
              marginBottom: '20px',
              padding: '10px 14px',
              borderRadius: '4px',
              background: 'rgba(0,0,0,0.5)',
              border: `1px solid rgba(255,255,255,0.1)`,
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
              }}
            >
              <span style={{ color: '#7E93AE' }}>CIPHER ENTROPY:</span>
              <span style={{ color: strength.color, fontWeight: 700 }}>{strength.label}</span>
            </div>
            <div
              style={{
                width: '100%',
                height: '4px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '2px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: strength.width,
                  height: '100%',
                  background: strength.color,
                  boxShadow: `0 0 10px ${strength.color}`,
                  transition: 'all 0.25s ease',
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isRegistering}
            style={{
              width: '100%',
              padding: '15px',
              background: isRegistering ? 'rgba(0, 240, 255, 0.4)' : '#00F0FF',
              color: '#03060a',
              border: 'none',
              borderRadius: '4px',
              fontFamily: "'Orbitron', sans-serif",
              fontSize: '13px',
              fontWeight: 800,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              cursor: isRegistering ? 'not-allowed' : 'pointer',
              boxShadow: '0 0 25px rgba(0, 240, 255, 0.45)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              if (!isRegistering) {
                e.currentTarget.style.boxShadow = '0 0 35px rgba(0, 240, 255, 0.8)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isRegistering) {
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 240, 255, 0.45)';
              }
            }}
          >
            {isRegistering ? "ENROLLING OPERATOR NODE..." : "ENROLL OPERATOR NODE"}
          </button>
        </form>

        {/* Link to Login */}
        <div
          style={{
            marginTop: '26px',
            textAlign: 'center',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#7E93AE',
          }}
        >
          Already holding node clearance?{' '}
          <Link
            to="/login"
            style={{
              color: '#00FF66',
              textDecoration: 'none',
              fontWeight: 700,
            }}
          >
            Clearance Login &gt;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
