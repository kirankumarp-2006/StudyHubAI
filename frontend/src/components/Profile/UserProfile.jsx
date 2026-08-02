import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useResearch } from '../../context/ResearchContext';
import { User, Building, BookOpen, Save, Check, Award } from 'lucide-react';

export const UserProfile = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useResearch();

  const [name, setName] = useState(user ? user.name : '');
  const [title, setTitle] = useState(user ? user.title : '');
  const [institution, setInstitution] = useState(user ? user.institution : '');
  const [bio, setBio] = useState(user ? user.bio : '');
  const [interestsInput, setInterestsInput] = useState(user && user.researchInterests ? user.researchInterests.join(', ') : '');

  const handleSubmit = (e) => {
    e.preventDefault();
    const interests = interestsInput.split(',').map(i => i.trim()).filter(Boolean);
    updateProfile({
      name,
      title,
      institution,
      bio,
      researchInterests: interests
    });
    showToast('Researcher profile updated! 👤', 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.75rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <img 
            src={user ? user.avatar : 'https://api.dicebear.com/7.x/avataaars/svg?seed=ElenaRostova'} 
            alt="Avatar" 
            style={{ width: '84px', height: '84px', borderRadius: '50%', border: '3px solid var(--pinterest-red)' }} 
          />
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{user ? user.name : 'Elena Rostova'}</h2>
            <p style={{ color: '#ff4d6d', fontWeight: 700, fontSize: '0.9rem' }}>{user ? user.title : 'Lead Researcher'}</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{user ? user.institution : 'Institute for Advanced Research'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Academic Title / Role</label>
            <input
              type="text"
              className="form-input"
              placeholder="Senior Quantum & AI Research Scientist"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">University / Institution</label>
            <input
              type="text"
              className="form-input"
              placeholder="Institute for Advanced Science"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Research Bio & Objectives</label>
            <textarea
              className="form-textarea"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Research Interests & Keywords (comma separated)</label>
            <input
              type="text"
              className="form-input"
              placeholder="Quantum ML, Computer Vision, Bioinformatics"
              value={interestsInput}
              onChange={(e) => setInterestsInput(e.target.value)}
            />
          </div>

          <button type="submit" className="pinterest-btn" style={{ marginTop: '1rem' }}>
            <Save size={18} />
            <span>Save Profile</span>
          </button>
        </form>
      </div>
    </div>
  );
};
