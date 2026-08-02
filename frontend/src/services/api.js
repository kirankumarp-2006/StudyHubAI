const API_BASE_URL = 'http://localhost:5000/api';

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
    console.warn('API fetch error (using client state fallback):', error.message);
    return null;
  }
};

export const uploadImageToAPI = async (formData) => {
  try {
    const res = await fetch(`${API_BASE_URL}/images/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.message || 'Upload failed');
    }
    const json = await res.json();
    return json.data;
  } catch (error) {
    throw error;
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
