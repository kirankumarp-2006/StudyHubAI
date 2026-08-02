import React, { useState } from 'react';
import { useGallery } from '../context/GalleryContext';
import { 
  Sparkles, 
  Trees, 
  Dog, 
  Cpu, 
  Compass, 
  Utensils, 
  Landmark, 
  Palette, 
  Heart,
  Grid,
  Columns,
  Tag,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const CATEGORIES = [
  { name: 'All', icon: Sparkles },
  { name: 'Favorites', icon: Heart },
  { name: 'Nature', icon: Trees },
  { name: 'Animals', icon: Dog },
  { name: 'Technology', icon: Cpu },
  { name: 'Travel', icon: Compass },
  { name: 'Food', icon: Utensils },
  { name: 'Architecture', icon: Landmark },
  { name: 'Art', icon: Palette }
];

export const CategoryBar = () => {
  const { 
    category, 
    setCategory, 
    sort, 
    setSort, 
    viewMode, 
    setViewMode, 
    images, 
    searchQuery, 
    setSearchQuery 
  } = useGallery();

  const [showTagCloud, setShowTagCloud] = useState(false);

  // Extract all unique tags across all images
  const allTags = Array.from(
    new Set(
      images.flatMap(img => img.tags || [])
    )
  ).filter(Boolean);

  const handleTagClick = (tag) => {
    if (searchQuery.toLowerCase() === tag.toLowerCase()) {
      setSearchQuery('');
    } else {
      setSearchQuery(tag);
    }
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <div className="controls-section">
        <div className="category-pills">
          {CATEGORIES.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`category-pill ${category === name ? 'active' : ''}`}
              onClick={() => setCategory(name)}
            >
              <Icon size={16} />
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="view-sort-controls">
          <button
            type="button"
            className={`category-pill ${showTagCloud || searchQuery ? 'active' : ''}`}
            onClick={() => setShowTagCloud(!showTagCloud)}
            style={{ fontSize: '0.82rem', padding: '0.5rem 0.9rem' }}
          >
            <Tag size={15} />
            <span>Tags ({allTags.length})</span>
            {showTagCloud ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          <select 
            className="select-dropdown" 
            value={sort} 
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Sort by: Newest</option>
            <option value="oldest">Sort by: Oldest</option>
            <option value="likes">Sort by: Most Liked</option>
            <option value="title">Sort by: Title A-Z</option>
          </select>

          <div className="view-mode-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <Grid size={18} />
            </button>
            <button
              className={`view-btn ${viewMode === 'masonry' ? 'active' : ''}`}
              onClick={() => setViewMode('masonry')}
              title="Masonry View"
            >
              <Columns size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Tag Cloud */}
      {showTagCloud && (
        <div 
          className="glass-panel"
          style={{
            marginTop: '0.75rem',
            padding: '1rem 1.25rem',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            flexWrap: 'wrap',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '0.5rem' }}>
            Popular Tags:
          </span>
          {allTags.map(tag => {
            const isSelected = searchQuery.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                style={{
                  fontSize: '0.78rem',
                  padding: '0.25rem 0.7rem',
                  borderRadius: '99px',
                  border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                  background: isSelected ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.05)',
                  color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.2s ease'
                }}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
