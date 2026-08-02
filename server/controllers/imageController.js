import { DB } from '../models/db.js';

// GET /api/images - Fetch images with category/search/sort
export const getImages = async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    const images = await DB.getImages({ category, search, sort });
    res.json({ success: true, count: images.length, data: images });
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({ success: false, message: 'Server error fetching images' });
  }
};

// POST /api/images - Upload a new image
export const uploadImage = async (req, res) => {
  try {
    const { title, category, tags, uploader } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select an image file to upload.' });
    }

    const hostUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrl = `${hostUrl}/uploads/${req.file.filename}`;

    // Parse tags array if string
    let parsedTags = [];
    if (tags) {
      if (typeof tags === 'string') {
        try {
          parsedTags = JSON.parse(tags);
        } catch (e) {
          parsedTags = tags.split(',').map(t => t.trim()).filter(Boolean);
        }
      } else if (Array.isArray(tags)) {
        parsedTags = tags;
      }
    }

    const fileSizeMB = (req.file.size / (1024 * 1024)).toFixed(2) + ' MB';

    const newImage = await DB.addImage({
      title: title || 'Untitled Photograph',
      category: category || 'Nature',
      tags: parsedTags,
      url: fileUrl,
      thumbnailUrl: fileUrl,
      dimensions: '1920x1080',
      fileSize: fileSizeMB,
      uploader: uploader || 'User'
    });

    res.status(201).json({
      success: true,
      message: 'Image uploaded successfully!',
      data: newImage
    });
  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to upload image' });
  }
};

// PUT /api/images/:id/like - Toggle Like
export const toggleLike = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await DB.toggleLike(id);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error toggling like' });
  }
};

// PUT /api/images/:id/favorite - Toggle Favorite
export const toggleFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await DB.toggleFavorite(id);
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error toggling favorite' });
  }
};

// POST /api/images/:id/comments - Add Comment
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { author, text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ success: false, message: 'Comment text cannot be empty.' });
    }

    const comment = await DB.addComment(id, { author, text });
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    res.json({ success: true, data: comment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding comment' });
  }
};

// DELETE /api/images/:id - Delete Image
export const deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    await DB.deleteImage(id);
    res.json({ success: true, message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting image' });
  }
};
