import React, { useState } from 'react';
import { useGallery } from '../context/GalleryContext';
import { Heart, MessageSquare, Trash2, MapPin, Eye, Bookmark, Share2 } from 'lucide-react';

export const ImageCard = ({ image }) => {
  const { 
    toggleLike, 
    toggleFavorite, 
    removeImage, 
    setActiveLightboxImage, 
    showToast 
  } = useGallery();
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [isSaved, setIsSaved] = useState(image.isFavorite || false);

  const handleSavePin = (e) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    toggleFavorite(image.id);
    showToast(!isSaved ? `Pinned to Board! 📌` : 'Unpinned image', 'info');
  };

  const handleLike = (e) => {
    e.stopPropagation();
    toggleLike(image.id);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(image.url);
      showToast('Pin URL copied! 📋', 'success');
    }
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
  const colorPalette = image.colorPalette || ['#e60023', '#ec4899', '#10b981', '#f59e0b'];

  return (
    <div 
      className="image-card"
      onClick={() => setActiveLightboxImage(image)}
    >
      <div className="card-img-wrapper">
        <img 
          src={image.thumbnailUrl || image.url} 
          alt={image.title} 
          loading="lazy" 
        />

        {/* Pinterest Hover Overlay */}
        <div className="card-overlay">
          {/* Top Row: Category & Red Pinterest Save Button */}
          <div className="overlay-top">
            <span className="category-badge">{image.category}</span>
            <button 
              type="button"
              className="pinterest-save-btn"
              onClick={handleSavePin}
              title="Pin to Board"
            >
              {isSaved ? 'Saved 📌' : 'Save'}
            </button>
          </div>

          {/* Bottom Row: Title, Metadata & Actions */}
          <div className="overlay-bottom">
            {locationName && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: '#ff4d6d', fontWeight: 600 }}>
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
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{image.uploader || 'Pinterest Creator'}</span>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handleShare}
                  style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '2px' }}
                  title="Share Pin"
                >
                  <Share2 size={15} />
                </button>
                <span className="like-count" onClick={handleLike}>
                  <Heart size={13} fill="#e60023" color="#e60023" />
                  {image.likes}
                </span>
                <button
                  type="button"
                  onClick={handleDelete}
                  style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', padding: '2px' }}
                  title="Delete Pin"
                >
                  <Trash2 size={14} />
                </button>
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
            background: 'rgba(15, 17, 23, 0.94)',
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
            Delete Pin "{image.title}"?
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              type="button"
              onClick={confirmDelete}
              style={{
                padding: '0.4rem 0.9rem',
                borderRadius: '99px',
                background: '#e60023',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.82rem'
              }}
            >
              Delete
            </button>
            <button 
              type="button"
              onClick={cancelDelete}
              style={{
                padding: '0.4rem 0.9rem',
                borderRadius: '99px',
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
