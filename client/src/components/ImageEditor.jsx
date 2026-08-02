import React, { useState, useEffect, useRef } from 'react';
import { RotateCw, FlipHorizontal, FlipVertical, Sliders, Check } from 'lucide-react';

const FILTERS = [
  { id: 'normal', name: 'Normal', css: 'none' },
  { id: 'grayscale', name: 'Grayscale', css: 'grayscale(100%)' },
  { id: 'sepia', name: 'Sepia', css: 'sepia(100%)' },
  { id: 'vintage', name: 'Vintage', css: 'sepia(50%) contrast(120%) brightness(90%)' },
  { id: 'contrast', name: 'High Contrast', css: 'contrast(150%) saturate(120%)' },
  { id: 'warm', name: 'Warm Sun', css: 'sepia(30%) saturate(140%) hue-rotate(-10deg)' },
  { id: 'cool', name: 'Cool Tone', css: 'hue-rotate(30deg) saturate(110%)' }
];

export const ImageEditor = ({ imageSrc, onSave, onCancel }) => {
  const canvasRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [activeFilter, setActiveFilter] = useState('normal');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageSrc) return;

    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;

    img.onload = () => {
      const isRotatedQuarter = rotation === 90 || rotation === 270;
      canvas.width = isRotatedQuarter ? img.height : img.width;
      canvas.height = isRotatedQuarter ? img.width : img.height;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Save context state
      ctx.save();

      // Apply CSS Filter
      const selectedFilter = FILTERS.find(f => f.id === activeFilter);
      if (selectedFilter && selectedFilter.css !== 'none') {
        ctx.filter = selectedFilter.css;
      }

      // Move to center for transformations
      ctx.translate(canvas.width / 2, canvas.height / 2);

      // Apply rotation
      ctx.rotate((rotation * Math.PI) / 180);

      // Apply flip
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

      // Draw image
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      // Restore context
      ctx.restore();
    };
  }, [imageSrc, rotation, flipH, flipV, activeFilter]);

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    onSave(dataUrl);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div 
        style={{ 
          background: '#000', 
          borderRadius: '12px', 
          overflow: 'hidden', 
          maxHeight: '340px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '0.5rem'
        }}
      >
        <canvas ref={canvasRef} style={{ maxWidth: '100%', maxHeight: '320px', objectFit: 'contain' }} />
      </div>

      {/* Control Buttons */}
      <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button 
          className="category-pill" 
          onClick={handleRotate} 
          type="button"
        >
          <RotateCw size={16} /> Rotate 90°
        </button>
        <button 
          className={`category-pill ${flipH ? 'active' : ''}`} 
          onClick={() => setFlipH(!flipH)} 
          type="button"
        >
          <FlipHorizontal size={16} /> Flip H
        </button>
        <button 
          className={`category-pill ${flipV ? 'active' : ''}`} 
          onClick={() => setFlipV(!flipV)} 
          type="button"
        >
          <FlipVertical size={16} /> Flip V
        </button>
      </div>

      {/* Filter Presets */}
      <div>
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Sliders size={14} /> Preset Filters
        </label>
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.4rem' }}>
          {FILTERS.map(filter => (
            <button
              key={filter.id}
              type="button"
              className={`category-pill ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            >
              {filter.name}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button 
          type="button" 
          onClick={onCancel}
          style={{ 
            padding: '0.6rem 1.2rem', 
            borderRadius: '99px', 
            background: 'rgba(255, 255, 255, 0.1)', 
            border: 'none', 
            color: '#fff', 
            cursor: 'pointer' 
          }}
        >
          Cancel
        </button>
        <button 
          type="button" 
          onClick={handleSave}
          className="gradient-btn"
          style={{ padding: '0.6rem 1.4rem', borderRadius: '99px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Check size={16} /> Apply & Save Edits
        </button>
      </div>
    </div>
  );
};
