import React from 'react';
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
  Columns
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
  const { category, setCategory, sort, setSort, viewMode, setViewMode } = useGallery();

  return (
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
  );
};
