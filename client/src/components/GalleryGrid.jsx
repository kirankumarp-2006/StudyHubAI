import React from 'react';
import { useGallery } from '../context/GalleryContext';
import { ImageCard } from './ImageCard';
import { ImageOff, RefreshCw } from 'lucide-react';

export const GalleryGrid = () => {
  const { images, loading, viewMode, searchQuery, category, setCategory, setSearchQuery } = useGallery();

  if (loading) {
    return (
      <div className="gallery-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
          <div 
            key={n} 
            className="glass-panel" 
            style={{ 
              borderRadius: '20px', 
              height: '240px', 
              animation: 'pulse 1.5s infinite ease-in-out' 
            }} 
          />
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div 
        className="glass-panel" 
        style={{ 
          padding: '4rem 2rem', 
          textAlign: 'center', 
          borderRadius: '20px',
          margin: '2rem 0' 
        }}
      >
        <ImageOff size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem' }}>No Images Found</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          We couldn't find any images matching {searchQuery ? `"${searchQuery}"` : category}
        </p>
        <button 
          className="gradient-btn" 
          style={{ padding: '0.6rem 1.4rem', borderRadius: '99px' }}
          onClick={() => {
            setSearchQuery('');
            setCategory('All');
          }}
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className={viewMode === 'masonry' ? 'gallery-masonry' : 'gallery-grid'}>
      {images.map(image => (
        <ImageCard key={image.id} image={image} />
      ))}
    </div>
  );
};
