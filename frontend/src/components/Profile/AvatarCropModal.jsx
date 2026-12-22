import React, { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, Check, Move } from 'lucide-react';

const PREVIEW_SIZE = 240;
const OUTPUT_SIZE = 512;

export const AvatarCropModal = ({ fileUrl, onCancel, onConfirm, isUploading }) => {
  const imgRef = useRef(null);
  const draggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });

  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [fileUrl]);

  const handleImageLoad = (e) => {
    setImgSize({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight });
  };

  // Base cover scale so the circular viewport is always filled
  const baseScale =
    imgSize.w && imgSize.h ? Math.max(PREVIEW_SIZE / imgSize.w, PREVIEW_SIZE / imgSize.h) : 1;
  const totalScale = baseScale * zoom;

  const clampOffset = (ox, oy, z = zoom) => {
    if (!imgSize.w || !imgSize.h) return { x: 0, y: 0 };
    const sc = baseScale * z;
    const maxX = Math.max(0, (imgSize.w * sc - PREVIEW_SIZE) / 2);
    const maxY = Math.max(0, (imgSize.h * sc - PREVIEW_SIZE) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, ox)),
      y: Math.max(-maxY, Math.min(maxY, oy))
    };
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    const pt = e.touches ? e.touches[0] : e;
    dragStartRef.current = { x: pt.clientX - offset.x, y: pt.clientY - offset.y };
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const pt = e.touches ? e.touches[0] : e;
    setOffset(clampOffset(pt.clientX - dragStartRef.current.x, pt.clientY - dragStartRef.current.y));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleZoomChange = (nextZ) => {
    const z = Math.max(1, Math.min(3, nextZ));
    setZoom(z);
    setOffset((prev) => clampOffset(prev.x, prev.y, z));
  };

  const handleConfirm = async () => {
    const img = imgRef.current;
    if (!img || !imgSize.w || !imgSize.h) return;

    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;
    const ctx = canvas.getContext('2d');

    const ratio = OUTPUT_SIZE / PREVIEW_SIZE;
    const drawW = imgSize.w * totalScale * ratio;
    const drawH = imgSize.h * totalScale * ratio;
    const dx = (OUTPUT_SIZE - drawW) / 2 + offset.x * ratio;
    const dy = (OUTPUT_SIZE - drawH) / 2 + offset.y * ratio;

    ctx.fillStyle = '#090D1A';
    ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, dx, dy, drawW, drawH);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/jpeg' ? 'jpg' : 'webp';
          onConfirm(blob, `avatar.${ext}`);
        }
      },
      'image/webp',
      0.9
    );
  };

  return (
    <div className="modal-backdrop" style={{ zIndex: 1100 }} onClick={onCancel}>
      <div
        className="modal-content"
        style={{ maxWidth: '420px' }}
        onClick={(e) => e.stopPropagation()}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        <div className="modal-header">
          <h3 className="modal-title">Crop Profile Picture</h3>
          <button type="button" className="close-btn" onClick={onCancel} disabled={isUploading}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.15rem' }}>
          {/* Circular Drag Crop Viewport */}
          <div
            onMouseDown={handlePointerDown}
            onTouchStart={handlePointerDown}
            style={{
              width: `${PREVIEW_SIZE}px`,
              height: `${PREVIEW_SIZE}px`,
              borderRadius: '50%',
              overflow: 'hidden',
              position: 'relative',
              background: '#090D1A',
              border: '3px solid var(--cyan)',
              boxShadow: '0 0 32px rgba(37, 200, 245, 0.25)',
              cursor: 'grab',
              touchAction: 'none',
              userSelect: 'none'
            }}
          >
            <img
              ref={imgRef}
              src={fileUrl}
              alt="Crop preview"
              onLoad={handleImageLoad}
              draggable={false}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: imgSize.w ? `${imgSize.w * totalScale}px` : '100%',
                height: imgSize.h ? `${imgSize.h * totalScale}px` : '100%',
                transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                pointerEvents: 'none'
              }}
            />
          </div>

          <div style={{ fontSize: '0.76rem', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Move size={13} /> Drag image to reposition
          </div>

          {/* Zoom Controls */}
          <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <button type="button" className="icon-btn" style={{ width: '34px', height: '34px' }} onClick={() => handleZoomChange(zoom - 0.15)}>
              <ZoomOut size={15} />
            </button>
            <input
              type="range"
              min={1}
              max={3}
              step={0.05}
              value={zoom}
              onChange={(e) => handleZoomChange(Number(e.target.value))}
              style={{ flex: 1, accentColor: 'var(--violet)', cursor: 'pointer' }}
            />
            <button type="button" className="icon-btn" style={{ width: '34px', height: '34px' }} onClick={() => handleZoomChange(zoom + 0.15)}>
              <ZoomIn size={15} />
            </button>
          </div>

          <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', paddingTop: '0.4rem' }}>
            <button type="button" className="btn-secondary" onClick={onCancel} disabled={isUploading}>
              Cancel
            </button>
            <button type="button" className="btn-primary" onClick={handleConfirm} disabled={isUploading}>
              <Check size={16} /> {isUploading ? 'Uploading…' : 'Save Photo'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
