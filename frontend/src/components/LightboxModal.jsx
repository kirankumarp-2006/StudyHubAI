import React, { useState, useEffect, useRef } from 'react';
import { useGallery } from '../context/GalleryContext';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Play, 
  Pause, 
  Download, 
  Share2, 
  Heart, 
  MessageSquare, 
  Info, 
  Send,
  MapPin,
  Eye,
  Camera,
  Palette,
  ExternalLink
} from 'lucide-react';

export const LightboxModal = () => {
  const { 
    images, 
    activeLightboxImage, 
    setActiveLightboxImage, 
    toggleLike, 
    toggleFavorite, 
    addComment, 
    showToast 
  } = useGallery();

  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(false);
  const [activeTab, setActiveTab] = useState('comments'); // 'comments' | 'exif'
  const [commentInput, setCommentInput] = useState('');

  const containerRef = useRef(null);

  if (!activeLightboxImage) return null;

  const safeImages = images && images.length > 0 ? images : (activeLightboxImage ? [activeLightboxImage] : []);
  const foundIndex = activeLightboxImage ? safeImages.findIndex(img => img.id === activeLightboxImage.id) : -1;
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;

  const resetTransform = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const navigatePrev = () => {
    if (safeImages.length === 0) return;
    const prevIndex = (currentIndex - 1 + safeImages.length) % safeImages.length;
    setActiveLightboxImage(safeImages[prevIndex]);
    resetTransform();
  };

  const navigateNext = () => {
    if (safeImages.length === 0) return;
    const nextIndex = (currentIndex + 1) % safeImages.length;
    setActiveLightboxImage(safeImages[nextIndex]);
    resetTransform();
  };

  useEffect(() => {
    if (!activeLightboxImage) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveLightboxImage(null);
      } else if (e.key === 'ArrowLeft') {
        navigatePrev();
      } else if (e.key === 'ArrowRight') {
        navigateNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxImage, currentIndex, safeImages]);

  useEffect(() => {
    if (!activeLightboxImage || !isPlayingSlideshow) return;

    const timer = setInterval(() => {
      navigateNext();
    }, 3500);

    return () => clearInterval(timer);
  }, [activeLightboxImage, isPlayingSlideshow, currentIndex, safeImages]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || !activeLightboxImage) return;

    const onWheel = (e) => {
      e.preventDefault();
      if (e.deltaY < 0) {
        setZoom(z => Math.min(z + 0.25, 3.5));
      } else {
        setZoom(z => {
          const nextZoom = Math.max(z - 0.25, 1);
          if (nextZoom === 1) setPosition({ x: 0, y: 0 });
          return nextZoom;
        });
      }
    };

    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [activeLightboxImage]);

  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = activeLightboxImage.url;
    link.download = `${(activeLightboxImage.title || 'image').replace(/\s+/g, '_')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Download started!', 'success');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(activeLightboxImage.url);
      showToast('Image link copied to clipboard! 📋', 'success');
    } else {
      showToast('Sharing URL: ' + activeLightboxImage.url, 'info');
    }
  };

  const handlePostComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(activeLightboxImage.id, commentInput.trim());
    setCommentInput('');
  };

  const copyColorHex = (hex) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      showToast(`Copied color ${hex}! 🎨`, 'success');
    }
  };

  const commentsList = activeLightboxImage.comments || [];
  const tagsList = activeLightboxImage.tags || [];
  const exif = activeLightboxImage.exifData || {};
  const locationName = activeLightboxImage.location || exif.location || 'Alpine Heights, Switzerland';
  const colorPalette = activeLightboxImage.colorPalette || ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];
  const viewsCount = activeLightboxImage.views || Math.floor((activeLightboxImage.likes || 12) * 16 + 120);

  return (
    <div className="modal-backdrop" onClick={() => setActiveLightboxImage(null)}>
      <div 
        className="lightbox-container" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Main Image Display Area */}
        <div 
          ref={containerRef}
          className="lightbox-main"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
        >
          <button 
            type="button"
            className="lightbox-nav-prev" 
            onClick={navigatePrev}
            title="Previous Image (Left Arrow)"
          >
            <ChevronLeft size={24} />
          </button>

          <img 
            src={activeLightboxImage.url} 
            alt={activeLightboxImage.title || 'Gallery Image'}
            className="lightbox-image"
            style={{ 
              transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
              transition: isDragging ? 'none' : 'transform 0.2s ease-out'
            }}
            draggable={false}
          />

          <button 
            type="button"
            className="lightbox-nav-next" 
            onClick={navigateNext}
            title="Next Image (Right Arrow)"
          >
            <ChevronRight size={24} />
          </button>

          {/* Floating Lightbox Controls Bar */}
          <div className="lightbox-controls">
            <button 
              type="button"
              className="icon-btn" 
              onClick={() => setZoom(z => Math.min(z + 0.25, 3.5))}
              title="Zoom In"
            >
              <ZoomIn size={18} />
            </button>
            <button 
              type="button"
              className="icon-btn" 
              onClick={() => setZoom(z => {
                const n = Math.max(z - 0.25, 1);
                if (n === 1) setPosition({ x: 0, y: 0 });
                return n;
              })}
              title="Zoom Out"
            >
              <ZoomOut size={18} />
            </button>
            <button 
              type="button"
              className="icon-btn" 
              onClick={resetTransform}
              title="Reset Zoom & Pan"
            >
              <RotateCcw size={18} />
            </button>

            <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.2)' }} />

            <button 
              type="button"
              className="icon-btn" 
              onClick={() => setIsPlayingSlideshow(!isPlayingSlideshow)}
              title={isPlayingSlideshow ? 'Pause Slideshow' : 'Start Slideshow'}
              style={{ color: isPlayingSlideshow ? 'var(--accent-primary)' : '#fff' }}
            >
              {isPlayingSlideshow ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <button type="button" className="icon-btn" onClick={handleDownload} title="Download Image">
              <Download size={18} />
            </button>

            <button type="button" className="icon-btn" onClick={handleShare} title="Share Link">
              <Share2 size={18} />
            </button>
          </div>
        </div>

        {/* Right: Sidebar with Details, EXIF, Location & Comments */}
        <div className="lightbox-sidebar">
          {/* Header */}
          <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span className="category-badge" style={{ marginBottom: '0.4rem', display: 'inline-block' }}>
                {activeLightboxImage.category || 'General'}
              </span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{activeLightboxImage.title || 'Untitled'}</h2>

              {/* Location Badge */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationName)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.8rem',
                  color: 'var(--badge-text)',
                  marginTop: '0.3rem',
                  textDecoration: 'none',
                  fontWeight: 600
                }}
              >
                <MapPin size={14} />
                <span>{locationName}</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <button type="button" className="close-btn" onClick={() => setActiveLightboxImage(null)}>
              <X size={20} />
            </button>
          </div>

          {/* Action Row & Stats */}
          <div style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button 
              type="button"
              className={`gradient-btn ${activeLightboxImage.isFavorite ? 'active' : ''}`}
              style={{ flex: 1, padding: '0.5rem', borderRadius: '99px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', fontSize: '0.88rem' }}
              onClick={() => toggleFavorite(activeLightboxImage.id)}
            >
              <Heart size={16} fill={activeLightboxImage.isFavorite ? '#fff' : 'none'} />
              <span>{activeLightboxImage.isFavorite ? 'Favorited' : 'Favorite'}</span>
            </button>

            <button 
              type="button"
              className="icon-btn"
              style={{ borderRadius: '99px', padding: '0 0.8rem', width: 'auto', display: 'flex', gap: '0.4rem' }}
              onClick={() => toggleLike(activeLightboxImage.id)}
            >
              <Heart size={16} color="#ef4444" fill="#ef4444" />
              <span>{activeLightboxImage.likes || 0}</span>
            </button>

            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <Eye size={15} />
              {viewsCount}
            </span>
          </div>

          {/* Dominant Color Palette */}
          <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              <Palette size={14} /> Color Palette (Click hex to copy)
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {colorPalette.map((hex, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => copyColorHex(hex)}
                  title={`Copy ${hex}`}
                  style={{
                    flex: 1,
                    height: '24px',
                    borderRadius: '6px',
                    background: hex,
                    border: '1px solid rgba(255,255,255,0.2)',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Tags cloud */}
          {tagsList.length > 0 && (
            <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {tagsList.map(tag => (
                <span 
                  key={tag} 
                  style={{ 
                    fontSize: '0.75rem', 
                    padding: '0.2rem 0.55rem', 
                    borderRadius: '99px', 
                    background: 'var(--badge-bg)', 
                    color: 'var(--badge-text)', 
                    fontWeight: 600 
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Tabs: Comments / EXIF Metadata */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)' }}>
            <button
              type="button"
              onClick={() => setActiveTab('comments')}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                background: 'none',
                color: activeTab === 'comments' ? 'var(--accent-primary)' : 'var(--text-muted)',
                fontWeight: 600,
                borderBottom: activeTab === 'comments' ? '2px solid var(--accent-primary)' : 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem'
              }}
            >
              <MessageSquare size={16} /> Comments ({commentsList.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('exif')}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                background: 'none',
                color: activeTab === 'exif' ? 'var(--accent-primary)' : 'var(--text-muted)',
                fontWeight: 600,
                borderBottom: activeTab === 'exif' ? '2px solid var(--accent-primary)' : 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem'
              }}
            >
              <Info size={16} /> EXIF Info
            </button>
          </div>

          {/* Tab Content */}
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
            {activeTab === 'comments' ? (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                  {commentsList.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', textAlign: 'center', margin: '2rem 0' }}>
                      No comments yet. Be the first to comment!
                    </p>
                  ) : (
                    commentsList.map(c => (
                      <div key={c.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{c.author || 'User'}</span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Just now'}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{c.text}</p>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handlePostComment} style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Add a comment..."
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    style={{ fontSize: '0.85rem' }}
                  />
                  <button type="submit" className="gradient-btn" style={{ padding: '0 1rem', borderRadius: '10px' }}>
                    <Send size={16} />
                  </button>
                </form>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Camera Body</span>
                  <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Camera size={14} /> {exif.camera || 'Digital Camera'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Resolution</span>
                  <span style={{ fontWeight: 600 }}>{activeLightboxImage.dimensions || '1920x1080'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>File Size</span>
                  <span style={{ fontWeight: 600 }}>{activeLightboxImage.fileSize || '2.4 MB'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Focal Length</span>
                  <span style={{ fontWeight: 600 }}>{exif.focalLength || '35mm'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Aperture</span>
                  <span style={{ fontWeight: 600 }}>{exif.aperture || 'f/2.8'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                  <span style={{ color: 'var(--text-muted)' }}>ISO Speed</span>
                  <span style={{ fontWeight: 600 }}>ISO {exif.iso || '100'}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
