import React, { useState, useRef } from 'react';
import { useGallery } from '../context/GalleryContext';
import { ImageEditor } from './ImageEditor';
import { Upload, X, Sparkles, Edit3, Image as ImageIcon, Check } from 'lucide-react';

const CATEGORIES = ['Nature', 'Animals', 'Technology', 'Travel', 'Food', 'Architecture', 'Art'];

export const UploadModal = () => {
  const { setActiveModal, uploadNewImage, showToast, user } = useGallery();

  const [file, setFile] = useState(null);
  const [previewSrc, setPreviewSrc] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Nature');
  const [tagsInput, setTagsInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    // Validate type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      showToast('Unsupported file format! Please upload JPG, PNG, or WebP images.', 'error');
      return;
    }

    // Validate size (10 MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      showToast('File too large! Maximum image size is 10 MB.', 'error');
      return;
    }

    setFile(selectedFile);
    if (!title) {
      const nameWithoutExt = selectedFile.name.replace(/\.[^/.]+$/, "");
      setTitle(nameWithoutExt.replace(/[-_]/g, ' '));
    }

    const reader = new FileReader();
    reader.onload = (e) => setPreviewSrc(e.target.result);
    reader.readAsDataURL(selectedFile);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // AI Auto Tagging Simulation based on title & category
  const handleAiTagging = () => {
    setIsAiGenerating(true);
    setTimeout(() => {
      const suggestedMap = {
        Nature: ['landscape', 'outdoor', 'scenic', 'vibrant', 'wilderness'],
        Animals: ['wildlife', 'fauna', 'creature', 'nature', 'cute'],
        Technology: ['digital', 'modern', 'innovation', 'tech', 'future'],
        Travel: ['destination', 'explore', 'adventure', 'vacation', 'sightseeing'],
        Food: ['delicious', 'gourmet', 'culinary', 'fresh', 'tasty'],
        Architecture: ['structure', 'design', 'building', 'urban', 'modern'],
        Art: ['creative', 'abstract', 'artistic', 'design', 'gallery']
      };

      const baseTags = suggestedMap[category] || ['photography', 'gallery'];
      const extraTag = title.toLowerCase().split(' ')[0];
      const finalTags = Array.from(new Set([...baseTags, extraTag])).filter(Boolean);

      setTagsInput(finalTags.join(', '));
      setIsAiGenerating(false);
      showToast('AI Tags generated successfully! ✨', 'success');
    }, 800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!previewSrc) {
      showToast('Please select or drag an image first.', 'error');
      return;
    }

    const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    const formData = new FormData();
    if (file) {
      formData.append('image', file);
    }
    formData.append('title', title || 'Untitled');
    formData.append('category', category);
    formData.append('tags', JSON.stringify(tagsArray));
    formData.append('uploader', user ? user.name : 'You');

    const clientImageObj = {
      id: 'img-' + Date.now(),
      title: title || 'Untitled',
      category: category,
      tags: tagsArray,
      url: previewSrc,
      thumbnailUrl: previewSrc,
      dimensions: '1920x1080',
      fileSize: file ? (file.size / (1024 * 1024)).toFixed(2) + ' MB' : '1.2 MB',
      likes: 0,
      isFavorite: false,
      uploader: user ? user.name : 'You',
      exifData: { camera: 'Web Browser Upload', focalLength: 'Auto', aperture: 'f/2.0', iso: '100' },
      comments: [],
      createdAt: new Date().toISOString()
    };

    uploadNewImage(formData, clientImageObj);
  };

  return (
    <div className="modal-backdrop" onClick={() => setActiveModal(null)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title gradient-text">
            {isEditing ? 'Image Editor' : 'Upload New Image'}
          </h2>
          <button className="close-btn" onClick={() => setActiveModal(null)}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {isEditing ? (
            <ImageEditor
              imageSrc={previewSrc}
              onSave={(editedDataUrl) => {
                setPreviewSrc(editedDataUrl);
                setIsEditing(false);
                showToast('Edits applied to preview!', 'info');
              }}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <form onSubmit={handleSubmit}>
              {!previewSrc ? (
                <div 
                  className={`dropzone ${dragActive ? 'active' : ''}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={40} color="var(--accent-primary)" style={{ marginBottom: '0.75rem' }} />
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    Drag & Drop your image here
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                    Supports JPG, PNG, JPEG, WebP up to 10 MB
                  </p>
                  <button type="button" className="gradient-btn" style={{ padding: '0.5rem 1.2rem', borderRadius: '99px' }}>
                    Browse File
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg, image/webp, image/jpg"
                    style={{ display: 'none' }}
                    onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
                  />
                </div>
              ) : (
                <div style={{ marginBottom: '1.25rem' }}>
                  <div 
                    style={{ 
                      position: 'relative', 
                      borderRadius: '12px', 
                      overflow: 'hidden', 
                      maxHeight: '260px', 
                      background: '#000', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}
                  >
                    <img src={previewSrc} alt="Preview" style={{ maxWidth: '100%', maxHeight: '240px', objectFit: 'contain' }} />
                    <button
                      type="button"
                      onClick={() => setPreviewSrc(null)}
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'rgba(0,0,0,0.7)',
                        border: 'none',
                        color: '#fff',
                        borderRadius: '50%',
                        padding: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      <X size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="category-pill active"
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        right: '10px',
                        fontSize: '0.8rem',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
                      }}
                    >
                      <Edit3 size={14} /> Open Image Editor
                    </button>
                  </div>
                </div>
              )}

              <div className="form-group" style={{ marginTop: '1rem' }}>
                <label className="form-label">Image Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Misty Mountain Peak"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <label className="form-label" style={{ marginBottom: 0 }}>Tags (comma separated)</label>
                  <button
                    type="button"
                    onClick={handleAiTagging}
                    disabled={isAiGenerating}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent-primary)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <Sparkles size={14} /> {isAiGenerating ? 'Generating...' : 'AI Auto-Tag'}
                  </button>
                </div>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. nature, mountain, sunset"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  style={{
                    padding: '0.65rem 1.4rem',
                    borderRadius: '99px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="gradient-btn upload-btn">
                  <Upload size={18} /> Upload Image
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
