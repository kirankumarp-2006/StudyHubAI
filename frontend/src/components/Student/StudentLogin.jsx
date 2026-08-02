import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { GraduationCap, LogIn, Sparkles, BookOpen, User, Lock, Mail } from 'lucide-react';

export const StudentLogin = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('student@university.edu');
  const [password, setPassword] = useState('password123');

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password);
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
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="brand-icon" style={{ margin: '0 auto 1rem auto', width: '58px', height: '58px', background: 'var(--pinterest-red)' }}>
            <GraduationCap size={30} />
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
            Study<span className="gradient-text">Hub</span> AI
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>
            Student Summary & PDF AI Assistant Portal
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Student Email</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="email"
                className="form-input"
                style={{ paddingLeft: '2.8rem' }}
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
            <LogIn size={18} />
            <span>Login to Student Portal</span>
          </button>
        </form>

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
