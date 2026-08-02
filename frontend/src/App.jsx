import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ResearchProvider, useResearch } from './context/ResearchContext';
import { GalleryProvider, useGallery } from './context/GalleryContext';

import { Sidebar } from './components/Sidebar/Sidebar';
import { Header } from './components/Header/Header';
import { DashboardOverview } from './components/Dashboard/DashboardOverview';
import { ProjectsManager } from './components/Projects/ProjectsManager';
import { DocumentManager } from './components/Documents/DocumentManager';
import { GeminiAiAssistant } from './components/AiAssistant/GeminiAiAssistant';
import { UserProfile } from './components/Profile/UserProfile';
import { SettingsPage } from './components/Settings/SettingsPage';
import { AuthPages } from './components/Auth/AuthPages';

// Visual Image Gallery components
import { CategoryBar } from './components/CategoryBar';
import { GalleryGrid } from './components/GalleryGrid';
import { LightboxModal } from './components/LightboxModal';
import { UploadModal } from './components/UploadModal';
import { StatsBar } from './components/StatsBar';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastOverlay = () => {
  const { toasts } = useResearch();
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className="toast">
          {toast.type === 'success' && <CheckCircle size={18} color="#10b981" />}
          {toast.type === 'error' && <AlertCircle size={18} color="#ef4444" />}
          {toast.type === 'info' && <Info size={18} color="#e60023" />}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

const MainDashboardLayout = () => {
  const { activeTab } = useResearch();
  const { activeModal } = useGallery();

  return (
    <div style={{ display: 'flex', gap: '1.5rem', padding: '1rem' }}>
      <Sidebar />
      <main style={{ flex: 1, minWidth: 0 }}>
        <Header />

        {/* Section View Router */}
        {activeTab === 'dashboard' && <DashboardOverview />}
        {activeTab === 'projects' && <ProjectsManager />}
        {activeTab === 'documents' && <DocumentManager />}
        {activeTab === 'ai-assistant' && <GeminiAiAssistant />}
        {activeTab === 'profile' && <UserProfile />}
        {activeTab === 'settings' && <SettingsPage />}

        {/* Visual Media Gallery Tab */}
        {activeTab === 'gallery' && (
          <div>
            <CategoryBar />
            <GalleryGrid />
            <StatsBar />
          </div>
        )}

        <LightboxModal />
        {activeModal === 'upload' && <UploadModal />}

        <ToastOverlay />
      </main>
    </div>
  );
};

const AppShell = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <AuthPages />;
  }
  return <MainDashboardLayout />;
};

export default function App() {
  return (
    <AuthProvider>
      <ResearchProvider>
        <GalleryProvider>
          <AppShell />
        </GalleryProvider>
      </ResearchProvider>
    </AuthProvider>
  );
}
