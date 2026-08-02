import React from 'react';
import { GalleryProvider, useGallery } from './context/GalleryContext';
import { Navbar } from './components/Navbar';
import { CategoryBar } from './components/CategoryBar';
import { GalleryGrid } from './components/GalleryGrid';
import { LightboxModal } from './components/LightboxModal';
import { UploadModal } from './components/UploadModal';
import { AuthModal } from './components/AuthModal';
import { StatsBar } from './components/StatsBar';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastOverlay = () => {
  const { toasts } = useGallery();
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className="toast">
          {toast.type === 'success' && <CheckCircle size={18} color="#10b981" />}
          {toast.type === 'error' && <AlertCircle size={18} color="#ef4444" />}
          {toast.type === 'info' && <Info size={18} color="#6366f1" />}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

const MainLayout = () => {
  const { activeModal } = useGallery();

  return (
    <div className="app-container">
      <Navbar />
      <CategoryBar />
      <GalleryGrid />
      <StatsBar />

      <LightboxModal />
      {activeModal === 'upload' && <UploadModal />}
      {activeModal === 'auth' && <AuthModal />}

      <ToastOverlay />
    </div>
  );
};

export default function App() {
  return (
    <GalleryProvider>
      <MainLayout />
    </GalleryProvider>
  );
}
