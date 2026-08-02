import React, { useState } from 'react';
import { useResearch } from '../../context/ResearchContext';
import { 
  FolderKanban, 
  Plus, 
  Users, 
  Sparkles, 
  X, 
  CheckCircle, 
  Search, 
  Layers 
} from 'lucide-react';

const DOMAINS = ['All', 'Artificial Intelligence', 'Bioinformatics', 'Materials Science', 'Cybersecurity'];
const STATUSES = ['Draft', 'In Progress', 'Peer Review', 'Published'];

export const ProjectsManager = () => {
  const { projects, addNewProject, setActiveTab, sendAiPrompt } = useResearch();

  const [selectedDomain, setSelectedDomain] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [title, setTitle] = useState('');
  const [domain, setDomain] = useState('Artificial Intelligence');
  const [abstract, setAbstract] = useState('');
  const [status, setStatus] = useState('In Progress');
  const [collaboratorsInput, setCollaboratorsInput] = useState('');

  const filteredProjects = projects.filter(p => {
    if (selectedDomain !== 'All' && p.domain !== selectedDomain) return false;
    return true;
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const collabs = collaboratorsInput.split(',').map(c => c.trim()).filter(Boolean);

    addNewProject({
      title: title.trim(),
      domain,
      abstract: abstract.trim(),
      status,
      progress: status === 'Published' ? 100 : (status === 'Peer Review' ? 85 : 30),
      collaborators: collabs.length > 0 ? collabs : ['Elena Rostova']
    });

    setTitle('');
    setAbstract('');
    setCollaboratorsInput('');
    setShowCreateModal(false);
  };

  const handleAiInsightForProject = (proj) => {
    setActiveTab('ai-assistant');
    sendAiPrompt(`Provide key research gaps and hypothesis recommendations for the project titled "${proj.title}" in the domain of ${proj.domain}.`, 'Literature Review');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Bar & Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
          {DOMAINS.map(d => (
            <button
              key={d}
              type="button"
              className={`category-pill ${selectedDomain === d ? 'active' : ''}`}
              onClick={() => setSelectedDomain(d)}
            >
              {d}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="pinterest-btn"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={18} />
          <span>New Research Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {filteredProjects.map(proj => (
          <div 
            key={proj.id}
            className="glass-panel"
            style={{
              padding: '1.5rem',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <span 
                  style={{ 
                    fontSize: '0.75rem', 
                    padding: '0.25rem 0.65rem', 
                    borderRadius: '99px', 
                    background: proj.status === 'Published' ? 'rgba(16, 185, 129, 0.15)' : 'var(--badge-bg)', 
                    color: proj.status === 'Published' ? '#10b981' : 'var(--badge-text)', 
                    fontWeight: 700 
                  }}
                >
                  {proj.status}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  {proj.domain}
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                {proj.title}
              </h3>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                {proj.abstract ? (proj.abstract.length > 120 ? proj.abstract.slice(0, 120) + '...' : proj.abstract) : 'No abstract provided.'}
              </p>
            </div>

            <div>
              {/* Collaborators */}
              {proj.collaborators && proj.collaborators.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  <Users size={14} />
                  <span>{proj.collaborators.join(', ')}</span>
                </div>
              )}

              {/* Progress Bar */}
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                  <span>Completion</span>
                  <span>{proj.progress}%</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div 
                    style={{ 
                      width: `${proj.progress}%`, 
                      height: '100%', 
                      background: proj.progress === 100 ? '#10b981' : 'var(--accent-gradient)',
                      borderRadius: '99px'
                    }} 
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                className="category-pill"
                onClick={() => handleAiInsightForProject(proj)}
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.82rem' }}
              >
                <Sparkles size={14} color="#e60023" />
                <span>AI Literature Insights</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Project Modal */}
      {showCreateModal && (
        <div className="modal-backdrop" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title gradient-text">Create Research Project</h2>
              <button className="close-btn" onClick={() => setShowCreateModal(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="modal-body">
              <div className="form-group">
                <label className="form-label">Project Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Deep Learning in Autonomous Navigation"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Research Domain</label>
                <select
                  className="form-select"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                >
                  {DOMAINS.filter(d => d !== 'All').map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Abstract / Objective</label>
                <textarea
                  className="form-textarea"
                  rows={4}
                  placeholder="Brief summary of research goals..."
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Project Status</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {STATUSES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Collaborators (comma separated)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Dr. Smith, Sarah Lin, Prof. Chen"
                  value={collaboratorsInput}
                  onChange={(e) => setCollaboratorsInput(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  style={{ padding: '0.65rem 1.4rem', borderRadius: '99px', background: 'rgba(255,255,255,0.08)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button type="submit" className="pinterest-btn">
                  <Plus size={18} /> Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
