import React, { useState } from 'react';
import { useGallery } from '../context/GalleryContext';
import { Heart, MessageSquare, Trash2, Eye } from 'lucide-react';

export const ImageCard = ({ image }) => {
  const { 
    toggleLike, 
    toggleFavorite, 
    removeImage, 
    setActiveLightboxImage, 
    viewMode,
    user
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
        <div className="card-overlay">
          <div className="overlay-top">
            <span className="category-badge">{image.category}</span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button 
                className={`fav-btn ${image.isFavorite ? 'active' : ''}`}
                onClick={handleFavorite}
                title={image.isFavorite ? 'Remove Favorite' : 'Mark Favorite'}
              >
                <Heart size={16} fill={image.isFavorite ? '#fff' : 'none'} />
              </button>
              <button 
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
            <h3 className="card-title">{image.title}</h3>
            <div className="card-meta">
              <span>By {image.uploader || 'Anonymous'}</span>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <span className="like-count" onClick={handleLike}>
                  <Heart size={14} fill="#ef4444" color="#ef4444" />
                  {image.likes}
                </span>
                {image.comments && image.comments.length > 0 && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.8rem' }}>
                    <MessageSquare size={14} />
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
            justify: 'center',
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
