import React, { useState } from 'react';
import { useResearch } from '../../context/ResearchContext';
import { Key, Database, Sun, Moon, Save, CheckCircle2, ShieldCheck } from 'lucide-react';

export const SettingsPage = () => {
  const { geminiApiKey, setGeminiApiKey, theme, toggleTheme, showToast } = useResearch();
  const [inputKey, setInputKey] = useState(geminiApiKey);

  const handleSaveKey = (e) => {
    e.preventDefault();
    setGeminiApiKey(inputKey.trim());
    showToast('Gemini API key updated!', 'success');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px' }}>
      {/* Gemini API Key Box */}
      <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div className="brand-icon">
            <Key size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Google Gemini API Configuration</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Supply a custom Gemini API key for high-speed scientific Q&A</p>
          </div>
        </div>

        <form onSubmit={handleSaveKey}>
          <div className="form-group">
            <label className="form-label">Gemini API Key</label>
            <input
              type="password"
              className="form-input"
              placeholder="AIzaSy..."
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
            />
          </div>

          <button type="submit" className="pinterest-btn">
            <Save size={18} />
            <span>Save Gemini API Key</span>
          </button>
        </form>
      </div>

      {/* System & Database Status */}
      <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Database size={20} color="#e60023" /> Database & Storage Status
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)' }}>
            <span style={{ color: 'var(--text-muted)' }}>Database Provider</span>
            <span style={{ fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <CheckCircle2 size={16} /> Supabase / PostgreSQL Connected
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border-color)' }}>
            <span style={{ color: 'var(--text-muted)' }}>API Server Host</span>
            <span style={{ fontWeight: 700 }}>http://localhost:5000</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0' }}>
            <span style={{ color: 'var(--text-muted)' }}>Security & Auth</span>
            <span style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <ShieldCheck size={16} color="#6366f1" /> JWT Protected
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
