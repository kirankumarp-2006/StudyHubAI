import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import supabase from '../config/supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const RMS_DATA_FILE = path.join(DATA_DIR, 'rms_store.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Seed Data for Research Management System
const INITIAL_RMS_DATA = {
  projects: [
    {
      id: "proj-101",
      title: "Quantum Neural Architectures for Multimodal Vision",
      domain: "Artificial Intelligence",
      abstract: "Investigating hybrid quantum-classical neural networks to enhance high-dimensional feature extraction in autonomous perception.",
      status: "In Progress",
      progress: 68,
      collaborators: ["Dr. Aris Thorne", "Sarah Lin, Ph.D.", "Prof. Chen"],
      ownerId: "usr-1",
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
      ownerId: "usr-1",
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
      ownerId: "usr-1",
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
      ownerId: "usr-1",
      createdAt: "2026-07-28T16:00:00Z"
    }
  ],
  documents: [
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
  ],
  aiChats: [
    {
      id: "chat-1",
      prompt: "Can you summarize the primary research gap in quantum neural vision processing?",
      response: "The primary research gap lies in the barren plateau phenomenon during variational quantum circuit training and high decoherence rates when encoding high-resolution classical pixel data into quantum state spaces.",
      category: "Literature Review",
      createdAt: "2026-07-30T10:00:00Z"
    }
  ],
  user: {
    id: "usr-1",
    name: "Dr. Elena Rostova",
    email: "elena.rostova@inst-science.org",
    title: "Senior AI & Quantum Research Scientist",
    institution: "Institute for Advanced Research & Technology",
    bio: "Pioneering research at the intersection of quantum computing, deep neural vision systems, and autonomous scientific discovery.",
    researchInterests: ["Quantum Machine Learning", "Computer Vision", "Neuro-symbolic AI", "Bioinformatics"],
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ElenaRostova"
  }
};

function loadStore() {
  if (!fs.existsSync(RMS_DATA_FILE)) {
    saveStore(INITIAL_RMS_DATA);
    return INITIAL_RMS_DATA;
  }
  try {
    const raw = fs.readFileSync(RMS_DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    saveStore(INITIAL_RMS_DATA);
    return INITIAL_RMS_DATA;
  }
}

function saveStore(data) {
  fs.writeFileSync(RMS_DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export const DB = {
  // Projects
  async getProjects() {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('projects').select('*');
        if (!error && data && data.length > 0) return data;
      } catch (e) {}
    }
    return loadStore().projects;
  },

  async addProject(projectData) {
    const newProj = {
      id: "proj-" + Date.now(),
      title: projectData.title,
      domain: projectData.domain || "General Science",
      abstract: projectData.abstract || "",
      status: projectData.status || "Draft",
      progress: projectData.progress || 0,
      collaborators: projectData.collaborators || [],
      ownerId: "usr-1",
      createdAt: new Date().toISOString()
    };

    if (supabase) {
      try {
        await supabase.from('projects').insert([newProj]);
      } catch (e) {}
    }

    const store = loadStore();
    store.projects.unshift(newProj);
    saveStore(store);
    return newProj;
  },

  // Documents
  async getDocuments() {
    if (supabase) {
      try {
        const { data, error } = await supabase.from('documents').select('*');
        if (!error && data && data.length > 0) return data;
      } catch (e) {}
    }
    return loadStore().documents;
  },

  async addDocument(docData) {
    const newDoc = {
      id: "doc-" + Date.now(),
      projectId: docData.projectId || null,
      title: docData.title,
      fileUrl: docData.fileUrl,
      fileType: docData.fileType || "pdf",
      fileSize: docData.fileSize || "1.2 MB",
      summary: docData.summary || "",
      extractedText: docData.extractedText || "",
      uploader: docData.uploader || "Researcher",
      createdAt: new Date().toISOString()
    };

    if (supabase) {
      try {
        await supabase.from('documents').insert([newDoc]);
      } catch (e) {}
    }

    const store = loadStore();
    store.documents.unshift(newDoc);
    saveStore(store);
    return newDoc;
  },

  // AI Chats
  async getAiChats() {
    return loadStore().aiChats;
  },

  async addAiChat(prompt, response, category = "Q&A") {
    const chat = {
      id: "chat-" + Date.now(),
      prompt,
      response,
      category,
      createdAt: new Date().toISOString()
    };

    const store = loadStore();
    if (!store.aiChats) store.aiChats = [];
    store.aiChats.unshift(chat);
    saveStore(store);
    return chat;
  },

  // User Profile
  async getUser() {
    return loadStore().user;
  },

  async updateUser(userData) {
    const store = loadStore();
    store.user = { ...store.user, ...userData };
    saveStore(store);
    return store.user;
  }
};
