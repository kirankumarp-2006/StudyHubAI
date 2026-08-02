const API_BASE_URL = 'http://localhost:5000/api';

// --- Image Gallery API Services ---
export const fetchImagesFromAPI = async ({ category, search, sort }) => {
  try {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    if (sort) params.append('sort', sort);

    const res = await fetch(`${API_BASE_URL}/images?${params.toString()}`);
    if (!res.ok) throw new Error('API response not OK');
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    return null;
  }
};

export const uploadImageToAPI = async (formData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/images/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) throw new Error('Upload failed');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const toggleLikeAPI = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/images/${id}/like`, { method: 'PUT' });
    if (!res.ok) throw new Error('Like API failed');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const toggleFavoriteAPI = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/images/${id}/favorite`, { method: 'PUT' });
    if (!res.ok) throw new Error('Favorite API failed');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const addCommentAPI = async (id, commentData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/images/${id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(commentData),
    });
    if (!res.ok) throw new Error('Comment API failed');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const deleteImageAPI = async (id) => {
  try {
    const res = await fetch(`${API_BASE_URL}/images/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Delete API failed');
    return true;
  } catch (error) {
    return false;
  }
};

// --- Research Management System & Gemini AI API Services ---
export const sendAiChatAPI = async ({ prompt, customApiKey, category }) => {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, customApiKey, category })
    });
    if (!res.ok) throw new Error('AI service error');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const summarizeDocumentAPI = async ({ text, title, customApiKey }) => {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/summarize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, title, customApiKey })
    });
    if (!res.ok) throw new Error('Summarize API error');
    const json = await res.json();
    return json.summary;
  } catch (error) {
    return null;
  }
};

export const generateInsightsAPI = async ({ topic, customApiKey }) => {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/insights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, customApiKey })
    });
    if (!res.ok) throw new Error('Insights API error');
    const json = await res.json();
    return json.insights;
  } catch (error) {
    return null;
  }
};

export const fetchProjectsAPI = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/projects`);
    if (!res.ok) throw new Error('Fetch projects error');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const createProjectAPI = async (projectData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData)
    });
    if (!res.ok) throw new Error('Create project error');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const fetchDocumentsAPI = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/documents`);
    if (!res.ok) throw new Error('Fetch documents error');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};

export const uploadDocumentAPI = async (formData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: 'POST',
      body: formData
    });
    if (!res.ok) throw new Error('Upload document error');
    const json = await res.json();
    return json.data;
  } catch (error) {
    return null;
  }
};
