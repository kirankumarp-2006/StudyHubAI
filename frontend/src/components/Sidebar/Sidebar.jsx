import React from 'react';
import { useResearch } from '../../context/ResearchContext';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  FolderKanban, 
  FileText, 
  Sparkles, 
  User, 
  Settings, 
  Image as ImageIcon,
  LogOut, 
  FlaskConical
} from 'lucide-react';

export const Sidebar = () => {
  const { activeTab, setActiveTab, projects, documents, aiChats } = useResearch();
  const { user, logout } = useAuth();

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Research Projects', icon: FolderKanban, count: projects.length },
    { id: 'documents', label: 'Document & Media', icon: FileText, count: documents.length },
    { id: 'ai-assistant', label: 'Gemini AI Assistant', icon: Sparkles, badge: 'AI' },
    { id: 'profile', label: 'Researcher Profile', icon: User },
    { id: 'settings', label: 'System Settings', icon: Settings },
    { id: 'gallery', label: 'Visual Image Gallery', icon: ImageIcon }
  ];

  return (
    <aside 
      className="glass-panel"
      style={{
        width: '270px',
        minHeight: 'calc(100vh - 2rem)',
        borderRadius: '24px',
        padding: '1.5rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'sticky',
        top: '1rem'
      }}
    >
      <div>
        {/* RMS Brand Logo */}
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            padding: '0 0.5rem 1.5rem 0.5rem', 
            borderBottom: '1px solid var(--border-color)',
            marginBottom: '1.25rem'
          }}
        >
          <div className="brand-icon">
            <FlaskConical size={22} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.2rem', fontWeight: 800, lineHeight: 1.1 }}>
              Researc<span className="gradient-text">Lab</span>
            </h1>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              AI Management System
            </span>
          </div>
        </div>

        {/* Navigation List */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {NAV_ITEMS.map(({ id, label, icon: Icon, count, badge }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: '14px',
                  border: 'none',
                  background: isActive ? 'var(--accent-primary)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Icon size={18} color={isActive ? '#fff' : (id === 'ai-assistant' ? '#e60023' : 'currentColor')} />
                  <span>{label}</span>
                </div>

                {count !== undefined && (
                  <span 
                    style={{ 
                      fontSize: '0.75rem', 
                      padding: '0.15rem 0.55rem', 
                      borderRadius: '99px', 
                      background: isActive ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)',
                      color: isActive ? '#fff' : 'var(--text-muted)',
                      fontWeight: 600 
                    }}
                  >
                    {count}
                  </span>
                )}

                {badge && (
                  <span 
                    style={{ 
                      fontSize: '0.7rem', 
                      padding: '0.15rem 0.5rem', 
                      borderRadius: '99px', 
                      background: isActive ? '#fff' : 'var(--pinterest-red)',
                      color: isActive ? 'var(--pinterest-red)' : '#fff',
                      fontWeight: 800 
                    }}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Footer Card & Logout */}
      <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        {user && (
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '0.6rem 0.75rem', 
              borderRadius: '14px',
              background: 'rgba(255,255,255,0.03)',
              marginBottom: '0.5rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <img 
                src={user.avatar} 
                alt="User" 
                style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid var(--pinterest-red)' }} 
              />
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', maxWidth: '120px' }}>
                  {user.name}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', maxWidth: '120px' }}>
                  {user.title || 'Researcher'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={logout}
              title="Log Out"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '6px',
                borderRadius: '50%'
              }}
            >
              <LogOut size={16} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
