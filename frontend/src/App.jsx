import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ResearchProvider, useResearch } from './context/ResearchContext';
import { GalleryProvider } from './context/GalleryContext';

import { StudentLogin } from './components/Student/StudentLogin';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Header } from './components/Header/Header';
import { DashboardOverview } from './components/Dashboard/DashboardOverview';
import { DocumentManager } from './components/Documents/DocumentManager';
import { GeminiAiAssistant } from './components/AiAssistant/GeminiAiAssistant';
import { ProjectsManager } from './components/Projects/ProjectsManager';
import { UserProfile } from './components/Profile/UserProfile';
import { SettingsPage } from './components/Settings/SettingsPage';

import { CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastOverlay = () => {
  const { toasts } = useResearch();
  if (!toasts || toasts.length === 0) return null;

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

  return (
    <div style={{ display: 'flex', gap: '1.5rem', padding: '1rem', maxWidth: '1600px', margin: '0 auto' }}>
      {/* Permanent Left Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main style={{ flex: 1, minWidth: 0 }}>
        {/* Top Header Navigation */}
        <Header />

        {/* Dedicated Section View Router */}
        {activeTab === 'dashboard' && <DashboardOverview />}
        {activeTab === 'documents' && <DocumentManager />}
        {activeTab === 'ai-assistant' && <GeminiAiAssistant />}
        {activeTab === 'projects' && <ProjectsManager />}
        {activeTab === 'profile' && <UserProfile />}
        {activeTab === 'settings' && <SettingsPage />}

        <ToastOverlay />
      </main>
    </div>
  );
};

const AppShell = () => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <StudentLogin />;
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
