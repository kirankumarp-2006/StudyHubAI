import React, { useState } from 'react';
import { useReducedMotion } from './WebGLSupport';

export const TiltCard3D = ({ children, className = '', style = {}, maxTilt = 6, onClick }) => {
  const reducedMotion = useReducedMotion();
  const [transform, setTransform] = useState('');

  const handleMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    setTransform(`perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`);
  };

  const handleLeave = () => setTransform('');

  return (
    <div
      className={className}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transform: transform || undefined,
        transition: transform ? 'transform 0.08s ease-out' : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {children}
    </div>
  );
};
