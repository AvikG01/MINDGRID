import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
  to: string;
  bg?: string;
  text: string;
  textColor?: string;
  variant?: 'green' | 'red' | 'cyan' | 'ghost';
  onClick?: () => Promise<void> | void;
};

const NavLink: React.FC<Props> = ({ 
  to, 
  text, 
  variant = 'green', 
  onClick 
}) => {
  const getStyles = () => {
    switch (variant) {
      case 'red':
        return {
          border: '1px solid #FF0055',
          background: 'rgba(255, 0, 85, 0.12)',
          color: '#FF0055',
          hoverShadow: '0 0 15px rgba(255, 0, 85, 0.45)',
          hoverBg: 'rgba(255, 0, 85, 0.25)',
        };
      case 'cyan':
        return {
          border: '1px solid #00F0FF',
          background: 'rgba(0, 240, 255, 0.1)',
          color: '#00F0FF',
          hoverShadow: '0 0 15px rgba(0, 240, 255, 0.45)',
          hoverBg: 'rgba(0, 240, 255, 0.22)',
        };
      case 'ghost':
        return {
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'rgba(255, 255, 255, 0.04)',
          color: '#E5F3FF',
          hoverShadow: '0 0 10px rgba(255, 255, 255, 0.2)',
          hoverBg: 'rgba(255, 255, 255, 0.08)',
        };
      case 'green':
      default:
        return {
          border: '1px solid #00FF66',
          background: 'rgba(0, 255, 102, 0.12)',
          color: '#00FF66',
          hoverShadow: '0 0 15px rgba(0, 255, 102, 0.45)',
          hoverBg: 'rgba(0, 255, 102, 0.22)',
        };
    }
  };

  const styleConfig = getStyles();

  return (
    <Link
      onClick={onClick}
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '7px 16px',
        fontSize: '12px',
        fontFamily: "'Orbitron', sans-serif",
        fontWeight: 600,
        letterSpacing: '1.2px',
        textTransform: 'uppercase',
        textDecoration: 'none',
        borderRadius: '3px',
        border: styleConfig.border,
        background: styleConfig.background,
        color: styleConfig.color,
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = styleConfig.hoverShadow;
        e.currentTarget.style.background = styleConfig.hoverBg;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.4)';
        e.currentTarget.style.background = styleConfig.background;
      }}
    >
      <span style={{ fontSize: '8px', opacity: 0.8 }}>//</span>
      {text}
    </Link>
  );
};

export default NavLink;
