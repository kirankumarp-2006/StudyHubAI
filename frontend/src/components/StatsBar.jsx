import React from 'react';
import { useGallery } from '../context/GalleryContext';
import { Image, Heart, Sparkles, Folder } from 'lucide-react';

export const StatsBar = () => {
  const { images, category } = useGallery();

  const totalImages = images.length;
  const totalFavorites = images.filter(img => img.isFavorite).length;
  const totalLikes = images.reduce((acc, img) => acc + (img.likes || 0), 0);

  return (
    <div 
      className="glass-panel" 
      style={{ 
        marginTop: '3rem', 
        padding: '1.25rem 2rem', 
        borderRadius: '20px', 
        display: 'flex', 
        justifyContent: 'space-around', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        gap: '1rem'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="brand-icon" style={{ width: '36px', height: '36px' }}>
          <Image size={18} />
        </div>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{totalImages}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total Photos</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="brand-icon" style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #ef4444, #f43f5e)' }}>
          <Heart size={18} />
        </div>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{totalFavorites}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Favorited</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="brand-icon" style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}>
          <Sparkles size={18} />
        </div>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{totalLikes}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Community Likes</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div className="brand-icon" style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #10b981, #059669)' }}>
          <Folder size={18} />
        </div>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{category}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Active Filter</div>
        </div>
      </div>
    </div>
  );
};
