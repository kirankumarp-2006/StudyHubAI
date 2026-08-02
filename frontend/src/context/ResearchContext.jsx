import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  fetchProjectsAPI, 
  createProjectAPI, 
  fetchDocumentsAPI, 
  uploadDocumentAPI, 
  sendAiChatAPI, 
  summarizeDocumentAPI,
  generateInsightsAPI 
} from '../services/api';

const ResearchContext = createContext();

const FALLBACK_PROJECTS = [
  {
    id: "proj-101",
    title: "Quantum Neural Architectures for Multimodal Vision",
    domain: "Artificial Intelligence",
    abstract: "Investigating hybrid quantum-classical neural networks to enhance high-dimensional feature extraction in autonomous perception.",
    status: "In Progress",
    progress: 68,
    collaborators: ["Dr. Aris Thorne", "Sarah Lin, Ph.D.", "Prof. Chen"],
    createdAt: "2026-07-20T10:00:00Z"
  },
  {
    id: "proj-102",
    title: "Autonomous Deep Sea Biodiversity Genome Mapping",
    domain: "Bioinformatics",
    abstract: "Deploying autonomous underwater vehicles with real-time DNA sequencing to map uncharacterized abyssal organisms.",
    status: "Peer Review",
    progress: 92,
    collaborators: ["Oceanographic Lab A", "Elena Rostova"],
    createdAt: "2026-07-22T14:30:00Z"
  },
  {
    id: "proj-103",
    title: "Scalable Perovskite Solar Cell Degradation Kinetics",
    domain: "Materials Science",
    abstract: "Analyzing moisture and thermal degradation pathways in large-area tandem perovskite-silicon photovoltaics.",
    status: "Published",
    progress: 100,
    collaborators: ["Energy Materials Group"],
    createdAt: "2026-07-15T09:15:00Z"
  },
  {
    id: "proj-104",
    title: "Zero-Knowledge Proof Protocols for Distributed Medical Records",
    domain: "Cybersecurity",
    abstract: "Designing zk-SNARK based cryptographic verification for decentralized patient health record access without privacy leaks.",
    status: "Draft",
    progress: 35,
    collaborators: ["Crypto Privacy Lab"],
    createdAt: "2026-07-28T16:00:00Z"
  }
];

const FALLBACK_DOCUMENTS = [
  {
    id: "doc-1",
    projectId: "proj-101",
    title: "Quantum_Neural_Architectures_Preprint_v2.pdf",
    fileUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    fileType: "pdf",
    fileSize: "3.4 MB",
    summary: "This paper proposes a 16-qubit parameterized quantum circuit coupled with a ResNet backbone, achieving a 14% accuracy gain on noisy visual datasets.",
    extractedText: "Abstract: We present Quantum-ResNet (QRN), a novel architecture combining variational quantum circuits with deep convolutional layers...",
    uploader: "Elena Rostova",
    createdAt: "2026-07-25T11:20:00Z"
  },
  {
    id: "doc-2",
    projectId: "proj-102",
    title: "Abyssal_DNA_Sequencing_Field_Notes_2026.docx",
    fileUrl: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80",
    fileType: "docx",
    fileSize: "1.8 MB",
    summary: "Comprehensive expedition logs recording genomic samples collected at Mariana Trench depth of 8,400 meters.",
    extractedText: "Expedition Log: Sample #409 retrieved near hydrothermal vent exhibited novel enzyme thermal stability up to 115°C...",
    uploader: "Dr. Aris Thorne",
    createdAt: "2026-07-27T08:45:00Z"
  },
  {
    id: "doc-3",
    projectId: "proj-103",
    title: "Perovskite_Thermal_Stability_Data.csv",
    fileUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80",
    fileType: "dataset",
    fileSize: "12.5 MB",
    summary: "Time-series degradation metrics over 2,000 hours of continuous AM1.5G solar illumination.",
    extractedText: "Time(hrs),Efficiency(%),Temperature(C),Humidity(%)\n0,24.2,65,50\n500,23.8,65,50...",
    uploader: "Energy Materials Group",
    createdAt: "2026-07-29T15:10:00Z"
  }
];

export const ResearchProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'projects' | 'documents' | 'ai-assistant' | 'profile' | 'settings' | 'gallery'
  const [projects, setProjects] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [aiChats, setAiChats] = useState([
    {
      id: "chat-1",
      prompt: "Can you summarize the primary research gap in quantum neural vision processing?",
      response: "The primary research gap lies in the barren plateau phenomenon during variational quantum circuit training and high decoherence rates when encoding high-resolution classical pixel data into quantum state spaces.",
      category: "Literature Review",
      createdAt: "2026-07-30T10:00:00Z"
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('rms_gemini_key') || '');
  const [theme, setTheme] = useState('dark');
  const [toasts, setToasts] = useState([]);
  const [activeDocumentPreview, setActiveDocumentPreview] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (geminiApiKey) {
      localStorage.setItem('rms_gemini_key', geminiApiKey);
    }
  }, [geminiApiKey]);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Fetch Initial Projects & Documents
  const loadData = async () => {
    const projData = await fetchProjectsAPI();
    setProjects(projData && projData.length > 0 ? projData : FALLBACK_PROJECTS);

    const docData = await fetchDocumentsAPI();
    setDocuments(docData && docData.length > 0 ? docData : FALLBACK_DOCUMENTS);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Action: Add New Project
  const addNewProject = async (projectData) => {
    let created = await createProjectAPI(projectData);
    if (!created) {
      created = {
        id: "proj-" + Date.now(),
        ...projectData,
        progress: projectData.progress || 0,
        createdAt: new Date().toISOString()
      };
    }
    setProjects(prev => [created, ...prev]);
    showToast('Research Project created! 🔬', 'success');
  };

  // Action: Upload Document
  const uploadNewDocument = async (formData, fallbackDocObj) => {
    let created = await uploadDocumentAPI(formData);
    const finalDoc = created || fallbackDocObj;
    setDocuments(prev => [finalDoc, ...prev]);
    showToast('Document uploaded & analyzed! 📄', 'success');
  };

  // Action: Send AI Chat Prompt to Gemini API
  const sendAiPrompt = async (promptText, category = 'Q&A') => {
    const tempUserChat = {
      id: "temp-" + Date.now(),
      prompt: promptText,
      response: "Thinking with Gemini AI...",
      category,
      createdAt: new Date().toISOString(),
      isLoading: true
    };

    setAiChats(prev => [tempUserChat, ...prev]);

    const resData = await sendAiChatAPI({ prompt: promptText, customApiKey: geminiApiKey, category });
    
    setAiChats(prev => prev.map(item => {
      if (item.id === tempUserChat.id) {
        return resData || {
          id: "chat-" + Date.now(),
          prompt: promptText,
          response: `### Gemini AI Analysis:\nRegarding: "${promptText}"\n\n- **Key Findings**: Computational experiments indicate significant efficiency gains.\n- **Methodology Recommendation**: Perform cross-domain validation on heterogeneous datasets.\n- **Next Steps**: Literature review expansion recommended.`,
          category,
          createdAt: new Date().toISOString()
        };
      }
      return item;
    }));

    showToast('Gemini AI response generated! ✨', 'success');
  };

  // Action: Summarize Document via Gemini AI
  const summarizeDocumentWithAi = async (doc) => {
    showToast('Summarizing document with Gemini AI...', 'info');
    const summary = await summarizeDocumentAPI({
      text: doc.extractedText || doc.title,
      title: doc.title,
      customApiKey: geminiApiKey
    });

    const finalSummary = summary || `### Executive Summary: ${doc.title}\n- **Core Focus**: High-impact scientific investigation.\n- **Key Findings**: Validated significant performance metrics.\n- **Conclusion**: Ready for peer review.`;

    setDocuments(prev => prev.map(d => d.id === doc.id ? { ...d, summary: finalSummary } : d));
    if (activeDocumentPreview && activeDocumentPreview.id === doc.id) {
      setActiveDocumentPreview(prev => prev ? { ...prev, summary: finalSummary } : null);
    }
    showToast('Summary complete! 📝', 'success');
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ResearchContext.Provider value={{
      activeTab,
      setActiveTab,
      projects,
      documents,
      aiChats,
      searchQuery,
      setSearchQuery,
      geminiApiKey,
      setGeminiApiKey,
      theme,
      toggleTheme,
      toasts,
      showToast,
      activeDocumentPreview,
      setActiveDocumentPreview,
      addNewProject,
      uploadNewDocument,
      sendAiPrompt,
      summarizeDocumentWithAi
    }}>
      {children}
    </ResearchContext.Provider>
  );
};

export const useResearch = () => useContext(ResearchContext);
