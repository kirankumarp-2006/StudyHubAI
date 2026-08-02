import React, { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useResearch } from '../../context/ResearchContext';
import { 
  GraduationCap, 
  BookOpen, 
  FileText, 
  Sparkles, 
  Upload, 
  Eye, 
  Send, 
  CheckCircle, 
  Clock, 
  Award, 
  LogOut, 
  Sun, 
  Moon, 
  X, 
  Download, 
  Copy, 
  Brain,
  HelpCircle,
  Zap
} from 'lucide-react';

const STUDENT_PDF_NOTES = [
  {
    id: "pdf-1",
    title: "Biology_Cell_Structure_&_Genetics_Summary.pdf",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    fileType: "pdf",
    fileSize: "2.4 MB",
    subject: "Biology 101",
    summary: `### 📚 Student Summary Report: Biology Cell Structure
- **Key Concept**: Mitochondria generates ATP through cellular respiration.
- **Cell Membrane**: Lipid bilayer regulating selective transport.
- **Exam Review Q&A**:
  1. *Q: What is the primary function of Ribosomes?*
  2. *A: Protein synthesis via mRNA translation.*`,
    extractedText: "Cell Biology Notes: All living organisms are composed of cells. Prokaryotic cells lack membrane-bound nuclei whereas Eukaryotic cells contain specialized organelles...",
    uploadedAt: "2026-08-01"
  },
  {
    id: "pdf-2",
    title: "Calculus_Derivatives_&_Integration_CheatSheet.pdf",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    fileType: "pdf",
    fileSize: "1.6 MB",
    subject: "Mathematics",
    summary: `### 📐 Student Summary Report: Calculus Derivatives
- **Power Rule**: d/dx(x^n) = n * x^(n-1)
- **Chain Rule**: d/dx[f(g(x))] = f'(g(x)) * g'(x)
- **Exam Formula**: Fundamental Theorem of Calculus connects integration and differentiation.`,
    extractedText: "Differential Calculus: The derivative measures the instantaneous rate of change of a function with respect to its variable...",
    uploadedAt: "2026-08-02"
  },
  {
    id: "pdf-3",
    title: "Physics_Thermodynamics_Laws_&_Entropy.pdf",
    fileUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    fileType: "pdf",
    fileSize: "3.1 MB",
    subject: "Physics",
    summary: `### ⚡ Student Summary Report: Thermodynamics
- **First Law**: Energy cannot be created or destroyed ($\Delta U = Q - W$).
- **Second Law**: Entropy of an isolated system always increases.`,
    extractedText: "Thermodynamics: Study of heat, work, and energy transformations across closed and open systems...",
    uploadedAt: "2026-08-02"
  }
];

const STUDENT_STUDY_PROMPTS = [
  "Explain Photosynthesis in 3 simple bullet points",
  "Create 5 practice quiz questions for my Biology exam",
  "Summarize Chapter 4 Calculus derivatives rules",
  "How do I prepare an executive summary for my homework?"
];

export const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme, showToast, geminiApiKey } = useResearch();

  const [pdfNotes, setPdfNotes] = useState(STUDENT_PDF_NOTES);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [aiChatLogs, setAiChatLogs] = useState([
    {
      id: "c-1",
      prompt: "Can you explain Photosynthesis simply?",
      response: "### 🌿 Photosynthesis Made Simple:\n1. **Light Absorption**: Plants absorb sunlight using chlorophyll in their leaves.\n2. **Water & CO2**: Water from roots and carbon dioxide from air are converted into glucose (food).\n3. **Oxygen Release**: Oxygen is produced as a byproduct and released into the atmosphere!",
      time: "10:15 AM"
    }
  ]);

  const [chatInput, setChatInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Handle PDF Upload
  const handleFileUpload = (file) => {
    if (!file) return;
    const newPdf = {
      id: "pdf-" + Date.now(),
      title: file.name,
      fileUrl: URL.createObjectURL(file),
      fileType: file.name.split('.').pop().toLowerCase() || 'pdf',
      fileSize: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      subject: 'General Study',
      summary: `### 📚 Student Summary Report: ${file.name}\n- **Uploaded Note**: Ready for Gemini AI automated summarization.\n- Click **Summarize with Gemini AI** to generate study flashcards and key notes.`,
      extractedText: `Textbook Content of ${file.name}...`,
      uploadedAt: new Date().toLocaleDateString()
    };

    setPdfNotes(prev => [newPdf, ...prev]);
    showToast('Study PDF uploaded successfully! 📄', 'success');
  };

  // Summarize PDF with AI
  const handleAiSummarizePdf = (pdf) => {
    showToast('Gemini AI is generating your student summary report... ⚡', 'info');
    setTimeout(() => {
      const generatedSummary = `### 🎓 Gemini AI Student Study Report: ${pdf.title}
- **Main Topic**: Core concepts and formulas from ${pdf.subject || 'your study material'}.
- **3 Key Takeaways**:
  1. Master the fundamental definitions and core terminology.
  2. Focus on high-frequency exam questions and practical problem solving.
  3. Review formula applications before practice tests.
- **Exam Revision Flashcard**:
  - *Question*: What is the primary takeaway of this chapter?
  - *Answer*: System balance and empirical verification lead to maximum retention!`;

      setPdfNotes(prev => prev.map(p => p.id === pdf.id ? { ...p, summary: generatedSummary } : p));
      if (selectedPdf && selectedPdf.id === pdf.id) {
        setSelectedPdf(prev => prev ? { ...prev, summary: generatedSummary } : null);
      }
      showToast('Student Summary Report Generated! ✨', 'success');
    }, 1000);
  };

  // AI Tutor Chat
  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const prompt = chatInput.trim();
    setChatInput('');

    const newLog = {
      id: "c-" + Date.now(),
      prompt,
      response: "Thinking...",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      loading: true
    };

    setAiChatLogs(prev => [newLog, ...prev]);

    setTimeout(() => {
      const responseText = generateStudentAiResponse(prompt);
      setAiChatLogs(prev => prev.map(item => item.id === newLog.id ? { ...item, response: responseText, loading: false } : item));
      showToast('Gemini AI answered your question! ✨', 'success');
    }, 900);
  };

  function generateStudentAiResponse(prompt) {
    const lower = prompt.toLowerCase();
    if (lower.includes('photo') || lower.includes('bio')) {
      return `### 🌿 Biology Concept Breakdown:\n- **Process**: Chloroplasts convert sunlight into chemical energy ($6CO_2 + 6H_2O + \\text{light} \\rightarrow C_6H_{12}O_6 + 6O_2$).\n- **Exam Tip**: Remember that Light Reactions occur in Thylakoids while Calvin Cycle occurs in Stroma!`;
    }
    if (lower.includes('calc') || lower.includes('math') || lower.includes('derivative')) {
      return `### 📐 Math Homework Helper:\n- **Power Rule**: $\\frac{d}{dx}(x^n) = n x^{n-1}$.\n- **Example**: If $f(x) = x^3 + 5x$, then $f'(x) = 3x^2 + 5$.\n- **Tip**: Always set the derivative to 0 to find critical points!`;
    }
    return `### 🎓 Gemini AI Student Tutor Response:\nRegarding: "${prompt}"\n\n1. **Core Concept**: Break complex topics into smaller 5-minute study modules.\n2. **Exam Tip**: Practice active recall by explaining this concept without looking at your notes.\n3. **Need Flashcards?**: Ask me to generate a 5-question practice quiz!`;
  }

  return (
    <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '1rem 1.5rem 3rem 1.5rem' }}>
      {/* Top Student Header */}
      <header className="navbar glass-panel" style={{ borderRadius: '24px', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="brand-icon" style={{ background: 'var(--pinterest-red)' }}>
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Study<span className="gradient-text">Hub</span> Student Portal
            </h1>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Summary Reports & PDF AI Assistant
            </span>
          </div>
        </div>

        <div className="nav-actions">
          <div 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 0.9rem',
              borderRadius: '99px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              color: '#10b981',
              fontSize: '0.8rem',
              fontWeight: 800
            }}
          >
            <Sparkles size={15} color="#10b981" />
            <span>Gemini AI Tutor Ready</span>
          </div>

          <button 
            className="icon-btn" 
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="icon-btn"
            onClick={logout}
            title="Log Out"
            style={{ background: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.3)', color: '#ef4444' }}
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Student Welcome Banner */}
      <div 
        className="glass-panel"
        style={{
          padding: '1.75rem 2rem',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(230, 0, 35, 0.15) 0%, rgba(99, 102, 241, 0.15) 100%)',
          border: '1px solid rgba(230, 0, 35, 0.25)',
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--pinterest-red)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Welcome, {user ? user.name : 'Student'} 🎓
          </span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '0.2rem' }}>
            Student Study & Summary Report Dashboard
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
            Upload your course PDFs, generate automated study summaries, and ask Gemini AI for instant homework help!
          </p>
        </div>

        <button
          type="button"
          className="pinterest-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={18} />
          <span>Upload Study PDF</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc,.png,.jpg"
          style={{ display: 'none' }}
          onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
        />
      </div>

      {/* Stats Metric Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #e60023, #ff4d6d)' }}>
            <FileText size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{pdfNotes.length}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Uploaded Study PDFs</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>12</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AI Summaries Generated</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
            <Award size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>94%</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Study Retention Score</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="brand-icon" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
            <Clock size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>28 hrs</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Study Time This Week</div>
          </div>
        </div>
      </div>

      {/* Main Student Dashboard Grid: Left PDFs & Summaries, Right AI Tutor */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '1.5rem' }}>
        
        {/* Left Column: Open PDF & Study Summary Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={20} color="#e60023" /> Open PDF Notes & AI Summaries
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {pdfNotes.length} Materials
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {pdfNotes.map(pdf => (
              <div 
                key={pdf.id}
                className="glass-panel"
                style={{
                  padding: '1.35rem',
                  borderRadius: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <span 
                      style={{ 
                        fontSize: '0.72rem', 
                        padding: '0.2rem 0.6rem', 
                        borderRadius: '99px', 
                        background: 'rgba(230, 0, 35, 0.12)', 
                        color: '#ff4d6d', 
                        fontWeight: 800 
                      }}
                    >
                      {pdf.subject || 'PDF NOTE'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {pdf.fileSize}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.6rem', lineHeight: 1.3 }}>
                    {pdf.title}
                  </h4>

                  <div 
                    style={{ 
                      background: 'rgba(0,0,0,0.25)', 
                      padding: '0.85rem', 
                      borderRadius: '14px', 
                      fontSize: '0.82rem', 
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      border: '1px solid var(--border-color)',
                      maxHeight: '140px',
                      overflowY: 'auto'
                    }}
                  >
                    {pdf.summary}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="pinterest-btn"
                    style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem', justifyContent: 'center' }}
                    onClick={() => setSelectedPdf(pdf)}
                  >
                    <Eye size={15} /> Open PDF
                  </button>

                  <button
                    type="button"
                    className="category-pill active"
                    style={{ padding: '0.5rem 0.8rem', fontSize: '0.8rem' }}
                    onClick={() => handleAiSummarizePdf(pdf)}
                    title="Summarize with Gemini AI"
                  >
                    <Sparkles size={15} /> AI Summary
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Gemini AI Student Tutor */}
        <div 
          className="glass-panel"
          style={{
            padding: '1.5rem',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            height: 'calc(100vh - 14rem)',
            position: 'sticky',
            top: '5.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <div className="brand-icon" style={{ width: '36px', height: '36px', background: 'var(--pinterest-red)' }}>
              <Brain size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Gemini Student AI Tutor</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ask homework & exam questions</p>
            </div>
          </div>

          {/* Quick Prompt Chips */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {STUDENT_STUDY_PROMPTS.map((p, idx) => (
              <button
                key={idx}
                type="button"
                className="category-pill"
                onClick={() => setChatInput(p)}
                style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }}
              >
                <Zap size={12} color="#e60023" /> {p.slice(0, 26)}...
              </button>
            ))}
          </div>

          {/* Chat Logs */}
          <div 
            style={{ 
              flex: 1, 
              overflowY: 'auto', 
              display: 'flex', 
              flexDirection: 'column-reverse', 
              gap: '1rem',
              marginBottom: '1rem'
            }}
          >
            {aiChatLogs.map(chat => (
              <div 
                key={chat.id} 
                style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  padding: '1rem', 
                  borderRadius: '16px', 
                  border: '1px solid var(--border-color)' 
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  You: "{chat.prompt}"
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '12px', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5, whitespace: 'pre-line' }}>
                  {chat.response}
                </div>
              </div>
            ))}
          </div>

          {/* Chat Form */}
          <form onSubmit={handleSendChat} style={{ display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="form-input"
              placeholder="Ask AI homework question..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              style={{ fontSize: '0.85rem', borderRadius: '99px' }}
            />
            <button type="submit" className="pinterest-btn" style={{ padding: '0 1rem', borderRadius: '99px' }}>
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Embedded PDF Viewer Modal */}
      {selectedPdf && (
        <div className="modal-backdrop" onClick={() => setSelectedPdf(null)}>
          <div 
            className="modal-content" 
            style={{ maxWidth: '900px', height: '88vh', display: 'flex', flexDirection: 'column' }} 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="category-badge" style={{ marginBottom: '0.2rem', display: 'inline-block' }}>
                  {selectedPdf.subject} ({selectedPdf.fileSize})
                </span>
                <h2 className="modal-title">{selectedPdf.title}</h2>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button 
                  type="button" 
                  className="pinterest-btn"
                  style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}
                  onClick={() => handleAiSummarizePdf(selectedPdf)}
                >
                  <Sparkles size={14} /> AI Summarize
                </button>
                <button className="close-btn" onClick={() => setSelectedPdf(null)}>
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="modal-body" style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1rem', overflow: 'hidden', padding: '1rem' }}>
              {/* Left: Embedded PDF Viewer Frame */}
              <div style={{ background: '#000', borderRadius: '16px', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <iframe
                  src={selectedPdf.fileUrl}
                  title="PDF Reader"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>

              {/* Right: AI Student Summary Side Panel */}
              <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '16px', padding: '1rem', border: '1px solid var(--border-color)', overflowY: 'auto' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#ff4d6d', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Sparkles size={16} /> Student Summary Report
                </h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, whitespace: 'pre-line' }}>
                  {selectedPdf.summary}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
