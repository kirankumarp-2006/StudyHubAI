import React, { useState } from 'react';
import { useResearch } from '../../context/ResearchContext';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Brain, 
  BookOpen, 
  Layers, 
  FileText, 
  Copy, 
  Check 
} from 'lucide-react';

const QUICK_PROMPTS = [
  { label: 'Synthesize Literature Gaps', icon: BookOpen, prompt: 'Synthesize the top 3 research gaps in current deep neural and quantum machine learning literature.' },
  { label: 'Draft Research Methodology', icon: Layers, prompt: 'Draft a rigorous 4-step experimental methodology section for validating autonomous sensor fusion models.' },
  { label: 'Summarize Key Findings', icon: FileText, prompt: 'What are the main scientific implications of quantum variational circuit barren plateaus?' }
];

export const GeminiAiAssistant = () => {
  const { aiChats, sendAiPrompt, showToast } = useResearch();
  const [promptInput, setPromptInput] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!promptInput.trim()) return;
    const p = promptInput.trim();
    setPromptInput('');
    sendAiPrompt(p);
  };

  const handleQuickPromptClick = (p) => {
    sendAiPrompt(p);
  };

  const copyToClipboard = (id, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      showToast('AI response copied to clipboard! 📋', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 12rem)', gap: '1.25rem' }}>
      {/* Header Info */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '1rem 1.5rem', 
          borderRadius: '20px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Gemini AI Research Assistant</h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Powered by Google Gemini 1.5/2.5 Flash Model</p>
          </div>
        </div>

        <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '99px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', fontWeight: 700 }}>
          ⚡ Online & Ready
        </span>
      </div>

      {/* Quick Action Chips */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
        {QUICK_PROMPTS.map(({ label, icon: Icon, prompt }) => (
          <button
            key={label}
            type="button"
            className="category-pill"
            onClick={() => handleQuickPromptClick(prompt)}
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
          >
            <Icon size={14} color="#e60023" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Feed */}
      <div 
        className="glass-panel"
        style={{
          flex: 1,
          padding: '1.5rem',
          borderRadius: '24px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column-reverse',
          gap: '1.25rem'
        }}
      >
        {aiChats.map(chat => (
          <div 
            key={chat.id} 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '0.85rem',
              background: 'rgba(255,255,255,0.02)',
              padding: '1.25rem',
              borderRadius: '18px',
              border: '1px solid var(--border-color)'
            }}
          >
            {/* User Prompt */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div 
                style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%', 
                  background: 'rgba(255,255,255,0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0 
                }}
              >
                <User size={16} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                  You • {new Date(chat.createdAt).toLocaleTimeString()}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {chat.prompt}
                </div>
              </div>
            </div>

            {/* AI Response */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginTop: '0.4rem' }}>
              <div 
                style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%', 
                  background: 'var(--pinterest-red)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#fff',
                  flexShrink: 0 
                }}
              >
                <Sparkles size={16} />
              </div>
              <div style={{ flex: 1, background: 'rgba(0,0,0,0.2)', padding: '1rem 1.25rem', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ff4d6d' }}>
                    Gemini AI Assistant
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(chat.id, chat.response)}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem' }}
                  >
                    {copiedId === chat.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                    {copiedId === chat.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, whitespace: 'pre-line' }}>
                  {chat.response}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem' }}>
        <input
          type="text"
          className="form-input"
          placeholder="Ask Gemini AI research questions, request literature reviews, or method proposals..."
          value={promptInput}
          onChange={(e) => setPromptInput(e.target.value)}
          style={{ borderRadius: '99px', padding: '0.9rem 1.5rem', fontSize: '0.95rem' }}
        />
        <button type="submit" className="pinterest-btn" style={{ padding: '0 1.75rem', borderRadius: '99px' }}>
          <Send size={18} />
          <span>Ask</span>
        </button>
      </form>
    </div>
  );
};
