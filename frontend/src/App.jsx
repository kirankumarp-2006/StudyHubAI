import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ResearchProvider, useResearch } from './context/ResearchContext';
import { GalleryProvider } from './context/GalleryContext';

import { StudentLogin } from './components/Student/StudentLogin';
import { StudentDashboard } from './components/Student/StudentDashboard';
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

const AppShell = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <StudentLogin />;
  }

  return (
    <main>
      <StudentDashboard />
      <ToastOverlay />
    </main>
  );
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
