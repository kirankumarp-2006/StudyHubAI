# LuminaGallery - Full-Stack Image Gallery

A modern, high-performance, full-stack **Image Gallery** application built with React, Node.js, Express, and **Supabase / PostgreSQL**.

![LuminaGallery Banner](https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80)

---

## 🌟 Key Features

- 🖼️ **Responsive Image Grid & Masonry View**: Toggle between responsive CSS Grid auto-fit and Pinterest-style Masonry layout.
- 📂 **Categories & Filtering**: Organize photos into Nature, Animals, Technology, Travel, Food, Architecture, Art, and Favorites.
- 🔍 **Real-Time Live Search**: Search across image titles, categories, and tags instantly.
- 📤 **Drag & Drop Upload**: Upload JPG, PNG, JPEG, WebP images with size validation (up to 10 MB).
- 🎨 **Built-in Image Editor**: Rotate (90°/180°/270°), flip horizontally/vertically, and apply visual filter presets (Grayscale, Sepia, Vintage, High Contrast, Warm Sun, Cool Tone) directly in the browser using HTML5 Canvas.
- 🤖 **AI Auto-Tagging Simulation**: Automatically suggest relevant tags based on image color palette and title.
- 🔍 **Interactive Lightbox Viewer**:
  - Fullscreen view with smooth zoom (in/out/reset) & panning.
  - Keyboard & Arrow navigation (`Left`, `Right`, `Esc`).
  - Automated Slideshow Mode with play/pause timer.
  - EXIF Metadata Inspector (Dimensions, File Size, Camera, Focal Length, Aperture, Date).
  - Comments section with real-time add comment capability.
  - Direct Image Download & Shareable link generator.
- ❤️ **Favorites & Likes System**: One-click hearting and favorite collection filtering.
- 🗑️ **Deletion Confirmation**: Delete images safely with confirmation dialog.
- 🌙 **Dark & Light Mode**: Glassmorphism aesthetic tailored for high visual appeal.
- 🗄️ **Supabase / PostgreSQL Integration**: Database schema included (`backend/models/schema.sql`) with fallback persistent JSON store.

---

## 📁 Project Folder Structure

```
image-gallery/
├── frontend/                   # React Frontend (Vite)
│   ├── src/
│   │   ├── components/         # Navbar, CategoryBar, GalleryGrid, ImageCard, LightboxModal, UploadModal, ImageEditor, StatsBar, AuthModal
│   │   ├── context/            # GalleryContext.jsx (Global State Management)
│   │   ├── services/           # api.js & supabase.js
│   │   ├── App.jsx             # Main Application Shell
│   │   └── index.css           # Glassmorphism Design System & CSS Rules
│   └── package.json
│
├── backend/                    # Express Backend
│   ├── config/                 # supabase.js connection
│   ├── controllers/            # imageController.js & authController.js
│   ├── middleware/             # uploadMiddleware.js (Multer storage)
│   ├── models/                 # db.js & schema.sql (PostgreSQL / Supabase Migration)
│   ├── routes/                 # imageRoutes.js & authRoutes.js
│   ├── uploads/                # Uploaded image files directory
│   ├── .env.example            # Environment variables guide
│   └── server.js               # Express server entry point
│
└── README.md                   # Documentation
```

---

## ⚡ Quick Start Guide

### 1. Backend Setup (`backend`)

```bash
cd backend
npm install
npm run dev
```
The server will start at `http://localhost:5000`.

### 2. Frontend Setup (`frontend`)

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```
The React frontend will launch at `http://localhost:5173`.

---

## 🗄️ Supabase / PostgreSQL Setup

To connect to your live Supabase database:

1. Log in to your [Supabase Dashboard](https://supabase.com).
2. Go to the **SQL Editor** and paste the content of `backend/models/schema.sql`.
3. Click **Run** to create the `images`, `comments`, `likes`, and `users` tables.
4. Copy your project URL and Anon / Service Role Key from **Project Settings -> API**.
5. Create a `.env` file in the `backend/` directory:

```env
PORT=5000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
```

*Note: If no `.env` file is created, the backend automatically uses the built-in persistent store file (`backend/data/gallery_store.json`), allowing instant execution without external credentials.*

---

## 🛠 Tech Stack

- **Frontend**: React 19, Vite, Lucide Icons, Vanilla CSS (Glassmorphism design tokens)
- **Backend**: Node.js, Express.js, Multer
- **Database**: PostgreSQL / Supabase (`@supabase/supabase-js`)
- **Storage**: Local Multer Uploads + Cloudinary / Supabase Storage ready

---

## 📜 License

MIT License - feel free to use and expand!
