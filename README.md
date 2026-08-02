# ResearcLab - Research Management System with Gemini AI Integration

A full-stack, production-ready **Research Management System (RMS)** featuring secure authentication, a multi-tab scientific dashboard, research project tracking, document and visual media management, and an integrated **Google Gemini AI Assistant** for Q&A, document summarization, and insight generation.

![ResearcLab Banner](https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Core Features & Modules

### 1. 🔐 Secure Authentication & Protected Routing
- **Login & Register**: Authentication forms with user session management in `AuthContext`.
- **Protected Routing**: Directs unauthenticated users to the Login view, while authenticated researchers land on the Dashboard.

### 2. 📊 Dashboard Overview
- **Analytics Metrics**: Real-time stats for Active Research Projects, Indexed Manuscripts, Gemini AI Insights Generated, and Research Hours.
- **Progress Tracking**: Visual progress bars showing project completion status.
- **Activity Log & Quick Actions**: Timelines of recent events and 1-click launchers for AI synthesis.

### 3. 🔬 Research Projects Manager
- **Project Tracking**: Manage projects with status badges (*Draft*, *In Progress*, *Peer Review*, *Published*).
- **Domain Filters**: Filter projects by *Artificial Intelligence*, *Bioinformatics*, *Materials Science*, *Cybersecurity*, etc.
- **Collaborator Management & Creation**: Create new projects with objectives, domains, and team members.

### 4. 📄 Document & Visual Media Management
- **Drag & Drop Uploader**: Upload research papers (PDF, DOCX), datasets (CSV), and visual media files (JPG, PNG, WebP up to 25 MB).
- **Reader Preview**: View extracted text and document details.
- **1-Click Gemini AI Summarizer**: Generates executive summaries highlighting core hypotheses, empirical validation, and takeaways.

### 5. 🤖 Google Gemini AI Research Assistant
- **Interactive Research Q&A**: Powered by Google Gemini (`@google/generative-ai`) model (`gemini-1.5-flash`).
- **Quick Action Prompt Chips**:
  - 📚 *Synthesize Literature Gaps*
  - 🧬 *Draft Research Methodology*
  - 📄 *Summarize Key Findings*
- **Streaming Response Display & 1-Click Copy**: Easily copy AI responses to clipboard.

### 6. 👤 Academic Profile & System Settings
- **Profile Editor**: Edit Title, University/Institution, Research Bio, and Research Interest Keywords.
- **Settings**: Input custom Google Gemini API Key (`GEMINI_API_KEY`), view Supabase connection status, and toggle Dark/Light themes.

### 7. 🖼️ Visual Media & Image Gallery Integration
- Includes Pinterest-style high-density masonry visual gallery with location pins, color palettes, EXIF viewer, and likes.

---

## 📁 Project Folder Structure

```
Image_project/
├── frontend/                   # React 19 + Vite App
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/           # Login & Register views
│   │   │   ├── Sidebar/        # Collapsible Navigation Sidebar
│   │   │   ├── Header/         # Top Header with search & Gemini status badge
│   │   │   ├── Dashboard/      # Overview Metrics & Progress
│   │   │   ├── Projects/       # Research Project Manager & Modal
│   │   │   ├── Documents/      # Document Manager & AI Summarizer
│   │   │   ├── AiAssistant/    # Gemini AI Chat Interface
│   │   │   ├── Profile/        # Researcher Academic Profile
│   │   │   └── Settings/       # Gemini API Key & System Settings
│   │   ├── context/
│   │   │   ├── AuthContext.jsx # Authentication state
│   │   │   ├── ResearchContext.jsx # Projects, Documents & Gemini AI state
│   │   │   └── GalleryContext.jsx  # Visual Media Gallery state
│   │   ├── services/
│   │   │   ├── gemini.js       # Gemini AI client integration
│   │   │   ├── api.js          # REST API services
│   │   │   └── supabase.js     # Supabase database client
│   │   ├── App.jsx             # Main Router & Layout Shell
│   │   └── index.css           # Glassmorphism design tokens & styles
│   └── package.json
│
├── backend/                    # Express REST API Backend
│   ├── config/                 # gemini.js & supabase.js
│   ├── controllers/            # aiController.js, projectController.js, documentController.js
│   ├── middleware/             # uploadMiddleware.js
│   ├── models/                 # db.js & schema.sql (Supabase/PostgreSQL schema)
│   ├── routes/                 # aiRoutes.js, projectRoutes.js, documentRoutes.js
│   ├── uploads/                # Local upload storage
│   ├── .env.example            # Environment variables setup guide
│   └── server.js               # Express server entry point
│
└── README.md                   # System Documentation
```

---

## ⚡ Quick Start Guide

### 1. Start Backend (`backend`)

```bash
cd backend
npm install
npm run dev
```
The server will start at `http://localhost:5000`.

### 2. Start Frontend (`frontend`)

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```
The React application will launch at `http://localhost:5173`.

---

## 🗄️ Supabase & Gemini API Setup

1. Copy `backend/.env.example` to `backend/.env`.
2. Add your keys:
   ```env
   PORT=5000
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_ANON_KEY=your-supabase-anon-key
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
3. Run `backend/models/schema.sql` in your Supabase SQL Editor to create tables for `projects`, `documents`, `ai_chats`, and `users`.

---

## 📜 License

MIT License - free for academic and commercial extension.
