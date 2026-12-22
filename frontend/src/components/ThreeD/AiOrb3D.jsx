import React from 'react';
import { Sparkles } from 'lucide-react';

export const AiOrb3D = ({ size = 44 }) => (
  <div
    style={{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--grad-ai)',
      animation: 'pulse-orb 3.6s ease-in-out infinite',
      flexShrink: 0
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: '-4px',
        borderRadius: '50%',
        border: '1.5px solid rgba(37, 200, 245, 0.55)',
        borderTopColor: 'transparent',
        animation: 'spin-slow 5s linear infinite'
      }}
    />
    <Sparkles size={Math.round(size * 0.46)} color="#FFFFFF" />
  </div>
);
