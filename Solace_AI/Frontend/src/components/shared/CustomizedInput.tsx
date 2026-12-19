import React, { useState } from 'react';

type Props = {
  name: string;
  type: string;
  label: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
};

const CustomizedInput: React.FC<Props> = ({
  name,
  type,
  label,
  placeholder,
  defaultValue,
  value,
  error,
  onChange,
  required = true,
  disabled = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(error);

  const getBorderColor = () => {
    if (hasError) return '#FF0055';
    if (isFocused) return '#00FF66';
    return 'rgba(0, 255, 102, 0.22)';
  };

  const getBoxShadow = () => {
    if (hasError) return '0 0 18px rgba(255, 0, 85, 0.4), inset 0 0 10px rgba(255, 0, 85, 0.12)';
    if (isFocused) return '0 0 16px rgba(0, 255, 102, 0.35), inset 0 0 10px rgba(0, 255, 102, 0.1)';
    return 'inset 0 1px 4px rgba(0,0,0,0.6)';
  };

  const getLabelColor = () => {
    if (hasError) return '#FF0055';
    if (isFocused) return '#00FF66';
    return '#7E93AE';
  };

  const cornerColor = hasError ? '#FF0055' : isFocused ? '#00FF66' : 'rgba(0, 255, 102, 0.4)';

  return (
    <div style={{ width: '100%', marginBottom: '18px', textAlign: 'left' }}>
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '6px',
        }}
      >
        <label
          htmlFor={name}
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '1px',
            color: getLabelColor(),
            textTransform: 'uppercase',
            transition: 'color 0.2s ease',
          }}
        >
          {label} {required && <span style={{ color: hasError ? '#FF0055' : '#FF0055' }}>*</span>}
        </label>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9px',
            color: hasError ? '#FF0055' : isFocused ? 'rgba(0, 255, 102, 0.6)' : 'rgba(255, 255, 255, 0.2)',
            letterSpacing: '0.5px',
          }}
        >
          {hasError ? '// REJECTED_BY_VALIDATOR' : `// SYS_PARAM::${name.toUpperCase()}`}
        </span>
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
        }}
      >
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder || `ENTER ${label.toUpperCase()}...`}
          defaultValue={defaultValue}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: '100%',
            padding: '12px 16px',
            background: hasError ? 'rgba(20, 4, 10, 0.85)' : 'rgba(3, 7, 15, 0.8)',
            border: `1px solid ${getBorderColor()}`,
            boxShadow: getBoxShadow(),
            borderRadius: '4px',
            color: '#E5F3FF',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '14px',
            letterSpacing: '0.8px',
            outline: 'none',
            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        {/* Cyber Accent corner markers */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '6px',
            height: '6px',
            borderTop: `2px solid ${cornerColor}`,
            borderLeft: `2px solid ${cornerColor}`,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '6px',
            height: '6px',
            borderBottom: `2px solid ${cornerColor}`,
            borderRight: `2px solid ${cornerColor}`,
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Visual Neon Red Error Boundary Message */}
      {hasError && (
        <div
          className="animate-fade-in-up"
          style={{
            marginTop: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px',
            color: '#FF0055',
            letterSpacing: '0.6px',
            textShadow: '0 0 10px rgba(255, 0, 85, 0.5)',
          }}
        >
          <span>⚠</span>
          <span>// VALIDATION_FAILURE: {error}</span>
        </div>
      )}
    </div>
  );
};

export default CustomizedInput;
