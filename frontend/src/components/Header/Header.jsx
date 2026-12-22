import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useResearch } from '../../context/ResearchContext';
import { useAuth } from '../../context/AuthContext';
import { NotificationCenter } from '../Notifications/NotificationCenter';
import { UserAvatar } from '../Common/UserAvatar';
import { Search, Sun, Moon, User, X, LogOut, Menu } from 'lucide-react';

const SECTION_TITLES = {
  '/dashboard': 'Dashboard',
  '/courses': 'My Courses',
  '/projects': 'Projects & GitHub',
  '/study-planner': 'Study Planner & Exams',
  '/studyplanner': 'Study Planner & Exams',
  '/exam-prep': 'Smart Exam Preparation',
  '/notes': 'Notes & Favourites',
  '/gallery': 'Study Gallery',
  '/study-gallery': 'Study Gallery',
  '/studyverse': 'StudyVerse Gamification',
  '/study-rooms': 'Virtual Study Rooms',
  '/roadmap': 'Skill Roadmap',
  '/ai-docs': 'AI Document Assistant',
  '/campus-hub': 'Campus Resource Hub',
  '/friends': 'Friends & Connections',
  '/shared-files': 'Shared Academic Files',
  '/assistant': 'AI Tutor Chat',
  '/ai-assistant': 'AI Tutor Chat',
  '/research': 'Academic Research',
  '/documents': 'Documents & PDFs',
  '/gitconnect': 'GitConnect',
  '/profile': 'My Profile',
  '/settings': 'Settings',
  '/help': 'Help & Support'
};

export const Header = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { searchQuery, setSearchQuery, theme, toggleTheme } = useResearch();
  const { user, logout } = useAuth();

  const sectionTitle = location.pathname.startsWith('/students/')
    ? 'Student Profile'
    : SECTION_TITLES[location.pathname] || 'StudyHub AI';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar glass-panel" style={{ borderRadius: '20px', marginBottom: '1.25rem', gap: '0.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleSidebar}
          title="Toggle Sidebar"
          aria-label="Toggle Sidebar"
          style={{ flexShrink: 0 }}
        >
          <Menu size={20} />
        </button>
        <div style={{ minWidth: 0 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {sectionTitle}
          </h2>
          <p className="header-subtitle" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            Organize studies, connect with peers & share files securely
          </p>
        </div>
      </div>

      <div className="search-bar header-search-bar" style={{ maxWidth: '340px' }}>
        <Search className="search-icon" size={16} />
        <input
          type="search"
          className="search-input"
          placeholder="Search notes, courses, peers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: '0.62rem 1rem 0.62rem 2.6rem', fontSize: '0.86rem' }}
        />
        {searchQuery && (
          <button type="button" className="clear-search" onClick={() => setSearchQuery('')}>
            <X size={15} />
          </button>
        )}
      </div>

      <div className="nav-actions" style={{ gap: '0.5rem', flexShrink: 0 }}>
        <NotificationCenter />

        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate('/profile')}
          title={user ? `Profile (${user.name})` : 'User Profile'}
          style={{ overflow: 'hidden', padding: 0, border: 'none', background: 'transparent' }}
        >
          <UserAvatar src={user?.avatar} name={user?.name || 'Student'} size={38} border="2px solid var(--violet)" />
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="header-logout-btn"
          title="Log Out"
        >
          <LogOut size={15} />
          <span className="header-logout-label">Log Out</span>
        </button>
      </div>
    </header>
  );
};
