import React from 'react';
import { useResearch } from '../../context/ResearchContext';
import { useAuth } from '../../context/AuthContext';
import { 
  FolderKanban, 
  FileText, 
  Sparkles, 
  Clock, 
  Plus, 
  Upload, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  Brain 
} from 'lucide-react';

export const DashboardOverview = () => {
  const { 
    projects, 
    documents, 
    aiChats, 
    setActiveTab, 
    addNewProject, 
    showToast 
  } = useResearch();
  const { user } = useAuth();

  const totalProjects = projects.length;
  const inProgressCount = projects.filter(p => p.status === 'In Progress').length;
  const publishedCount = projects.filter(p => p.status === 'Published').length;
  const totalDocs = documents.length;
  const totalAiChats = aiChats.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Welcome Banner */}
      <div 
        className="glass-panel"
        style={{
          padding: '1.75rem 2rem',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(230, 0, 35, 0.15) 0%, rgba(99, 102, 241, 0.15) 100%)',
          border: '1px solid rgba(230, 0, 35, 0.25)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--pinterest-red)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Welcome back, {user ? user.name : 'Researcher'}
          </span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.2rem' }}>
            Accelerating Scientific Discovery with AI
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '0.4rem', maxWidth: '600px' }}>
            You have {inProgressCount} research projects in progress and {totalDocs} indexed documents ready for Gemini AI summarization and gap synthesis.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            type="button"
            className="pinterest-btn"
            onClick={() => setActiveTab('ai-assistant')}
          >
            <Sparkles size={18} />
            <span>Ask Gemini AI</span>
          </button>
          <button
            type="button"
            className="category-pill"
            onClick={() => setActiveTab('documents')}
            style={{ padding: '0.6rem 1.25rem' }}
          >
            <Upload size={16} />
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #e60023, #ff4d6d)' }}>
            <FolderKanban size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{totalProjects}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Research Projects ({inProgressCount} active)</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <FileText size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{totalDocs}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Indexed Manuscripts</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{totalAiChats}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Gemini AI Insights</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
            <Clock size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>142 hrs</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Researched This Month</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Projects Progress & Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem' }}>
        {/* Left: Active Projects List & Progress */}
        <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Active Projects Progress</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Milestone completion tracking</p>
            </div>
            <button 
              type="button" 
              className="category-pill"
              onClick={() => setActiveTab('projects')}
              style={{ fontSize: '0.8rem' }}
            >
              View All Projects <ArrowRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {projects.slice(0, 4).map(proj => (
              <div 
                key={proj.id}
                style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  padding: '1rem 1.25rem', 
                  borderRadius: '16px', 
                  border: '1px solid var(--border-color)' 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <div>
                    <span 
                      style={{ 
                        fontSize: '0.72rem', 
                        padding: '0.15rem 0.55rem', 
                        borderRadius: '99px', 
                        background: proj.status === 'Published' ? 'rgba(16, 185, 129, 0.15)' : 'var(--badge-bg)', 
                        color: proj.status === 'Published' ? '#10b981' : 'var(--badge-text)', 
                        fontWeight: 700 
                      }}
                    >
                      {proj.status}
                    </span>
                    <h4 style={{ fontSize: '1.02rem', fontWeight: 700, marginTop: '0.3rem' }}>{proj.title}</h4>
                  </div>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {proj.progress}%
                  </span>
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  Domain: {proj.domain}
                </div>

                {/* Progress Bar */}
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${proj.progress}%`, 
                      height: '100%', 
                      background: proj.progress === 100 ? '#10b981' : 'var(--accent-gradient)',
                      borderRadius: '99px',
                      transition: 'width 0.5s ease'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Quick Prompts & Recent Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Quick AI Tools Card */}
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Brain size={18} color="#e60023" /> Gemini AI Quick Tools
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              1-Click research synthesis & analysis
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <button
                type="button"
                className="category-pill"
                onClick={() => setActiveTab('ai-assistant')}
                style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.82rem' }}
              >
                <Sparkles size={15} color="#e60023" /> Synthesize Literature Gaps
              </button>
              <button
                type="button"
                className="category-pill"
                onClick={() => setActiveTab('documents')}
                style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.82rem' }}
              >
                <FileText size={15} /> Summarize Research Paper
              </button>
              <button
                type="button"
                className="category-pill"
                onClick={() => setActiveTab('ai-assistant')}
                style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.82rem' }}
              >
                <TrendingUp size={15} /> Draft Methodology Section
              </button>
            </div>
          </div>

          {/* Activity Log */}
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem' }}>Activity Log</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.82rem' }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} color="#10b981" style={{ marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600 }}>Gemini AI generated insight</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>20 mins ago</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <Upload size={16} color="#6366f1" style={{ marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600 }}>Uploaded Quantum_Preprint_v2.pdf</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>2 hours ago</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <FolderKanban size={16} color="#e60023" style={{ marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 600 }}>Created project: Perovskite Kinetics</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Yesterday</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
