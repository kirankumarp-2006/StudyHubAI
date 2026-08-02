import React, { useState } from 'react';
import { useGallery } from '../context/GalleryContext';
import { X, LogIn, UserPlus, Mail, Lock, User as UserIcon } from 'lucide-react';

export const AuthModal = () => {
  const { setActiveModal, setUser, user, showToast } = useGallery();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isRegister && !name)) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const mockUser = {
      id: 'usr-' + Date.now(),
      name: isRegister ? name : email.split('@')[0],
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name || email)}`
    };

    setUser(mockUser);
    setActiveModal(null);
    showToast(isRegister ? 'Account registered successfully!' : 'Welcome back!', 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveModal(null);
    showToast('Logged out.', 'info');
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-content" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title gradient-text">
            {user ? 'User Profile' : (isRegister ? 'Create Account' : 'Welcome Back')}
          </h2>
          <button className="close-btn" onClick={() => setActiveModal(null)}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {user ? (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <img 
                src={user.avatar} 
                alt="Avatar" 
                style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '1rem', border: '3px solid var(--accent-primary)' }} 
              />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{user.name}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{user.email}</p>
              <button 
                onClick={handleLogout}
                style={{ 
                  width: '100%', 
                  padding: '0.75rem', 
                  borderRadius: '99px', 
                  background: 'rgba(239, 68, 68, 0.15)', 
                  border: '1px solid rgba(239, 68, 68, 0.3)', 
                  color: '#ef4444', 
                  fontWeight: 600, 
                  cursor: 'pointer' 
                }}
              >
                Log Out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {isRegister && (
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <UserIcon size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      className="form-input"
                      style={{ paddingLeft: '2.8rem' }}
                      placeholder="Jane Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    className="form-input"
                    style={{ paddingLeft: '2.8rem' }}
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="password"
                    className="form-input"
                    style={{ paddingLeft: '2.8rem' }}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="gradient-btn" style={{ width: '100%', padding: '0.8rem', borderRadius: '99px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                {isRegister ? <UserPlus size={18} /> : <LogIn size={18} />}
                <span>{isRegister ? 'Register Account' : 'Log In'}</span>
              </button>

              <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
                <button
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}
                >
                  {isRegister ? 'Already have an account? Log In' : "Don't have an account? Register"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
