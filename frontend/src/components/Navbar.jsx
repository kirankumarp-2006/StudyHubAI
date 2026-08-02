import React from 'react';
import { useGallery } from '../context/GalleryContext';
import { Camera, Search, Sun, Moon, Upload, User, X } from 'lucide-react';

export const Navbar = () => {
  const { searchQuery, setSearchQuery, theme, toggleTheme, setActiveModal, user } = useGallery();

  return (
    <header className="navbar glass-panel">
      <a href="#" className="brand">
        <div className="brand-icon">
          <Camera size={22} />
        </div>
        <span>Lumina<span className="gradient-text">Gallery</span></span>
      </a>

      <div className="search-bar">
        <Search className="search-icon" size={18} />
        <input
          type="search"
          className="search-input"
          placeholder="Search by title, tag, or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery('')}>
            <X size={16} />
          </button>
        )}
      </div>

      <div className="nav-actions">
        <button 
          className="icon-btn" 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button 
          className="icon-btn" 
          onClick={() => setActiveModal('auth')}
          title={user ? `Logged in as ${user.name}` : 'Login / Register'}
        >
          {user && user.avatar ? (
            <img src={user.avatar} alt="User" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
          ) : (
            <User size={20} />
          )}
        </button>

        <button 
          className="gradient-btn upload-btn" 
          onClick={() => setActiveModal('upload')}
        >
          <Upload size={18} />
          <span>Upload Image</span>
        </button>
      </div>
    </header>
  );
};
