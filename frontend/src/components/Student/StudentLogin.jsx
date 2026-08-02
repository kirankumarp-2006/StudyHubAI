import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { GraduationCap, LogIn, UserPlus, Sparkles, User, Lock, Mail } from 'lucide-react';

export const StudentLogin = () => {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('student@university.edu');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      register(name || 'Alex Student', email, password);
    } else {
      login(email, password);
    }
  };

  const handleDemoLogin = () => {
    login('alex.student@studyhub.edu', 'demo123');
  };

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'var(--bg-primary)',
        padding: '1.5rem'
      }}
    >
      <div 
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '2.5rem 2rem',
          borderRadius: '28px',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="brand-icon" style={{ margin: '0 auto 1rem auto', width: '58px', height: '58px', background: 'var(--pinterest-red)' }}>
            <GraduationCap size={30} />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
            Study<span className="gradient-text">Hub</span> AI
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            {isRegister ? 'Create Your Student Account' : 'Student Summary & PDF Portal Login'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: '2.8rem' }}
                  placeholder="Alex Student"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Student Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '2.8rem' }}
                placeholder="student@university.edu"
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

          <button 
            type="submit" 
            className="pinterest-btn" 
            style={{ width: '100%', padding: '0.85rem', borderRadius: '99px', marginTop: '1rem', justifyContent: 'center', fontSize: '1rem' }}
          >
            {isRegister ? <UserPlus size={18} /> : <LogIn size={18} />}
            <span>{isRegister ? 'Register Account' : 'Log In to Dashboard'}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            style={{ background: 'none', border: 'none', color: '#ff4d6d', fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer' }}
          >
            {isRegister ? 'Already registered? Log In' : "Don't have an account? Register"}
          </button>
        </div>

        <div style={{ marginTop: '1.25rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="category-pill active"
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', fontSize: '0.9rem' }}
          >
            <Sparkles size={16} /> 1-Click Student Demo Login
          </button>
        </div>
      </div>
    </div>
  );
};
