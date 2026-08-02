import React, { useState } from 'react';
import { useGallery } from '../context/GalleryContext';
import { Heart, MessageSquare, Trash2, MapPin, Eye } from 'lucide-react';

export const ImageCard = ({ image }) => {
  const { 
    toggleLike, 
    toggleFavorite, 
    removeImage, 
    setActiveLightboxImage, 
    viewMode 
  } = useGallery();
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLike(image.id);
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(image.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setShowConfirmDelete(true);
  };

  const confirmDelete = (e) => {
    e.stopPropagation();
    removeImage(image.id);
    setShowConfirmDelete(false);
  };

  const cancelDelete = (e) => {
    e.stopPropagation();
    setShowConfirmDelete(false);
  };

  const locationName = image.location || (image.exifData && image.exifData.location) || null;
  const viewsCount = image.views || Math.floor((image.likes || 10) * 14.5 + 85);
  const colorPalette = image.colorPalette || ['#6366f1', '#ec4899', '#10b981', '#f59e0b'];

  return (
    <div 
      className="image-card"
      onClick={() => setActiveLightboxImage(image)}
    >
      <div className={`card-img-wrapper ${viewMode === 'masonry' ? 'masonry-img' : ''}`}>
        <img 
          src={image.thumbnailUrl || image.url} 
          alt={image.title} 
          loading="lazy" 
        />

        {/* Hover Overlay */}
        <div className="card-overlay">
          <div className="overlay-top">
            <span className="category-badge">{image.category}</span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button 
                type="button"
                className={`fav-btn ${image.isFavorite ? 'active' : ''}`}
                onClick={handleFavorite}
                title={image.isFavorite ? 'Remove Favorite' : 'Mark Favorite'}
              >
                <Heart size={16} fill={image.isFavorite ? '#fff' : 'none'} />
              </button>
              <button 
                type="button"
                className="fav-btn"
                onClick={handleDelete}
                title="Delete Image"
                style={{ background: 'rgba(239, 68, 68, 0.2)', borderColor: 'rgba(239, 68, 68, 0.4)' }}
              >
                <Trash2 size={15} color="#ef4444" />
              </button>
            </div>
          </div>

          <div className="overlay-bottom">
            {locationName && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#818cf8', fontWeight: 600 }}>
                <MapPin size={13} />
                <span>{locationName}</span>
              </div>
            )}

            <h3 className="card-title">{image.title}</h3>

            {/* Color Palette Swatches */}
            <div style={{ display: 'flex', gap: '4px', margin: '2px 0' }}>
              {colorPalette.slice(0, 4).map((c, i) => (
                <div 
                  key={i} 
                  style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, border: '1px solid rgba(255,255,255,0.4)' }} 
                />
              ))}
            </div>

            <div className="card-meta">
              <span>By {image.uploader || 'Anonymous'}</span>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)' }}>
                  <Eye size={13} />
                  {viewsCount}
                </span>
                <span className="like-count" onClick={handleLike}>
                  <Heart size={13} fill="#ef4444" color="#ef4444" />
                  {image.likes}
                </span>
                {image.comments && image.comments.length > 0 && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.78rem' }}>
                    <MessageSquare size={13} />
                    {image.comments.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal Overlay */}
      {showConfirmDelete && (
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10, 12, 16, 0.92)',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            textAlign: 'center'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <p style={{ fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.95rem' }}>
            Delete "{image.title}"?
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              type="button"
              onClick={confirmDelete}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                background: '#ef4444',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.82rem'
              }}
            >
              Delete
            </button>
            <button 
              type="button"
              onClick={cancelDelete}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                fontSize: '0.82rem'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
