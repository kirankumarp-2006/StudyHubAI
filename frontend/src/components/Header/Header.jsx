import React from 'react';
import { useResearch } from '../../context/ResearchContext';
import { useAuth } from '../../context/AuthContext';
import { Search, Sun, Moon, Sparkles, User, X, LogOut } from 'lucide-react';

export const Header = () => {
  const { 
    activeTab, 
    setActiveTab, 
    searchQuery, 
    setSearchQuery, 
    theme, 
    toggleTheme 
  } = useResearch();
  const { user, logout } = useAuth();

  const SECTION_TITLES = {
    dashboard: 'Dashboard Overview',
    projects: 'Study & Research Projects',
    documents: 'PDF Notes & Reader',
    'ai-assistant': 'Gemini AI Study Tutor',
    profile: 'Student Profile',
    settings: 'System Settings',
    gallery: 'Visual Image Gallery'
  };

  return (
    <header className="navbar glass-panel" style={{ borderRadius: '20px', marginBottom: '1.5rem' }}>
      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
          {SECTION_TITLES[activeTab] || 'Student Summary Portal'}
        </h2>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Automated study summaries, PDF reader & Gemini AI tutor
        </p>
      </div>

      <div className="search-bar" style={{ maxWidth: '380px' }}>
        <Search className="search-icon" size={17} />
        <input
          type="search"
          className="search-input"
          placeholder="Search notes, PDFs, or ask AI..."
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
        {/* Gemini AI Status Badge */}
        <div 
          onClick={() => setActiveTab('ai-assistant')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.85rem',
            borderRadius: '99px',
            background: 'rgba(230, 0, 35, 0.1)',
            border: '1px solid rgba(230, 0, 35, 0.3)',
            color: '#ff4d6d',
            fontSize: '0.8rem',
            fontWeight: 700,
            cursor: 'pointer'
          }}
          title="Click to launch Gemini AI Tutor"
        >
          <Sparkles size={14} color="#e60023" />
          <span>Gemini AI Tutor Active</span>
        </div>

        <button 
          className="icon-btn" 
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button 
          className="icon-btn" 
          onClick={() => setActiveTab('profile')}
          title={user ? `Logged in as ${user.name}` : 'User Profile'}
        >
          {user && user.avatar ? (
            <img src={user.avatar} alt="User" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
          ) : (
            <User size={19} />
          )}
        </button>

        {/* Prominent Log Out Button */}
        <button 
          onClick={logout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.9rem',
            borderRadius: '99px',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#ef4444',
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          title="Log Out of Student Portal"
        >
          <LogOut size={16} />
          <span>Log Out</span>
        </button>
      </div>
    </header>
  );
};
