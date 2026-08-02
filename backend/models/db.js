import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import supabase from '../config/supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../data');
const DATA_FILE = path.join(DATA_DIR, 'gallery_store.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Pre-populated seed dataset with vibrant photos
const INITIAL_IMAGES = [
  {
    id: "img-1",
    title: "Alpine Lake Reflection",
    category: "Nature",
    tags: ["mountain", "lake", "reflection", "nature", "blue"],
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    dimensions: "1920x1080",
    fileSize: "2.4 MB",
    likes: 42,
    isFavorite: true,
    uploader: "Elena Rostova",
    exifData: { camera: "Sony A7 III", focalLength: "24mm", aperture: "f/8", iso: "100" },
    comments: [
      { id: "c-1", author: "Mark D.", text: "Breathtaking clarity! The water looks unreal.", createdAt: "2026-07-28T10:15:00Z" }
    ],
    createdAt: "2026-07-28T10:00:00Z"
  },
  {
    id: "img-2",
    title: "Majestic Snow Leopard",
    category: "Animals",
    tags: ["leopard", "wildlife", "snow", "nature", "predator"],
    url: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=400&q=80",
    dimensions: "2048x1365",
    fileSize: "3.1 MB",
    likes: 89,
    isFavorite: true,
    uploader: "Wildlife Geographic",
    exifData: { camera: "Canon EOS R5", focalLength: "400mm", aperture: "f/4", iso: "400" },
    comments: [
      { id: "c-2", author: "Sarah Jenkins", text: "Incredible shot of such a rare creature!", createdAt: "2026-07-29T14:20:00Z" }
    ],
    createdAt: "2026-07-29T12:30:00Z"
  },
  {
    id: "img-3",
    title: "Futuristic Cyber City",
    category: "Technology",
    tags: ["cyberpunk", "neon", "city", "future", "tech"],
    url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=400&q=80",
    dimensions: "1920x1200",
    fileSize: "1.8 MB",
    likes: 67,
    isFavorite: false,
    uploader: "Neo Tokyo Labs",
    exifData: { camera: "Fujifilm X-T4", focalLength: "35mm", aperture: "f/2.8", iso: "800" },
    comments: [],
    createdAt: "2026-07-29T18:45:00Z"
  },
  {
    id: "img-4",
    title: "Sunset Over Santorini",
    category: "Travel",
    tags: ["greece", "travel", "sunset", "ocean", "architecture"],
    url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=400&q=80",
    dimensions: "1920x1080",
    fileSize: "2.9 MB",
    likes: 114,
    isFavorite: true,
    uploader: "Wanderlust Diary",
    exifData: { camera: "Nikon Z7 II", focalLength: "28mm", aperture: "f/5.6", iso: "200" },
    comments: [
      { id: "c-3", author: "Liam Vance", text: "Santorini is on top of my bucket list!", createdAt: "2026-07-30T08:10:00Z" }
    ],
    createdAt: "2026-07-29T21:00:00Z"
  },
  {
    id: "img-5",
    title: "Artisanal Espresso & Pastry",
    category: "Food",
    tags: ["coffee", "bakery", "food", "breakfast", "cozy"],
    url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
    dimensions: "1600x1200",
    fileSize: "1.5 MB",
    likes: 38,
    isFavorite: false,
    uploader: "Barista Chronicles",
    exifData: { camera: "Leica Q2", focalLength: "28mm", aperture: "f/1.7", iso: "160" },
    comments: [],
    createdAt: "2026-07-30T07:30:00Z"
  },
  {
    id: "img-6",
    title: "Modern Glass Skyscraper",
    category: "Architecture",
    tags: ["building", "architecture", "minimal", "glass", "urban"],
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80",
    dimensions: "2000x1333",
    fileSize: "2.1 MB",
    likes: 53,
    isFavorite: false,
    uploader: "Architex Studio",
    exifData: { camera: "Sony A7R IV", focalLength: "16mm", aperture: "f/11", iso: "100" },
    comments: [],
    createdAt: "2026-07-30T11:20:00Z"
  },
  {
    id: "img-7",
    title: "Abstract Fluid Color Splash",
    category: "Art",
    tags: ["abstract", "art", "colorful", "fluid", "creative"],
    url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=400&q=80",
    dimensions: "1920x1280",
    fileSize: "3.5 MB",
    likes: 95,
    isFavorite: true,
    uploader: "Canvas Visuals",
    exifData: { camera: "Phase One XF", focalLength: "80mm", aperture: "f/8", iso: "50" },
    comments: [
      { id: "c-4", author: "Maya Lin", text: "The color harmony here is so mesmerizing!", createdAt: "2026-07-30T16:45:00Z" }
    ],
    createdAt: "2026-07-30T15:00:00Z"
  },
  {
    id: "img-8",
    title: "Golden Hour Forest Trail",
    category: "Nature",
    tags: ["forest", "trees", "sunlight", "trail", "autumn"],
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80",
    dimensions: "1920x1080",
    fileSize: "2.7 MB",
    likes: 72,
    isFavorite: false,
    uploader: "Forest Walker",
    exifData: { camera: "Canon 5D Mark IV", focalLength: "50mm", aperture: "f/2.8", iso: "200" },
    comments: [],
    createdAt: "2026-07-31T09:15:00Z"
  }
];

// Helper to read local JSON store
function loadLocalStore() {
  if (!fs.existsSync(DATA_FILE)) {
    saveLocalStore(INITIAL_IMAGES);
    return INITIAL_IMAGES;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading JSON store, initializing default:', err);
    saveLocalStore(INITIAL_IMAGES);
    return INITIAL_IMAGES;
  }
}

// Helper to write local JSON store
function saveLocalStore(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Main DB Access Object
export const DB = {
  // Get all images with optional search & filtering
  async getImages({ category, search, sort = 'newest' }) {
    let images = [];
    
    if (supabase) {
      try {
        let query = supabase.from('images').select('*');
        if (category && category !== 'All') {
          if (category === 'Favorites') {
            query = query.eq('is_favorite', true);
          } else {
            query = query.eq('category', category);
          }
        }
        
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          images = data.map(item => ({
            id: item.id,
            title: item.title,
            category: item.category,
            tags: item.tags || [],
            url: item.url,
            thumbnailUrl: item.thumbnail_url || item.url,
            dimensions: item.dimensions || '1920x1080',
            fileSize: item.file_size || '2 MB',
            likes: item.likes || 0,
            isFavorite: item.is_favorite || false,
            uploader: item.uploader || 'User',
            exifData: item.exif_data || {},
            comments: [],
            createdAt: item.created_at
          }));
        } else {
          images = loadLocalStore();
        }
      } catch (err) {
        images = loadLocalStore();
      }
    } else {
      images = loadLocalStore();
    }

    // Apply Client-side filtering & search for local/unified format
    if (category && category !== 'All') {
      if (category === 'Favorites') {
        images = images.filter(img => img.isFavorite);
      } else {
        images = images.filter(img => img.category.toLowerCase() === category.toLowerCase());
      }
    }

    if (search && search.trim() !== '') {
      const term = search.toLowerCase().trim();
      images = images.filter(img => 
        img.title.toLowerCase().includes(term) ||
        img.category.toLowerCase().includes(term) ||
        (img.tags && img.tags.some(tag => tag.toLowerCase().includes(term)))
      );
    }

    // Apply Sorting
    if (sort === 'oldest') {
      images.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sort === 'likes') {
      images.sort((a, b) => b.likes - a.likes);
    } else if (sort === 'title') {
      images.sort((a, b) => a.title.localeCompare(b.title));
    } else { // default 'newest'
      images.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return images;
  },

  // Save new image
  async addImage(imageData) {
    const newImage = {
      id: "img-" + Date.now(),
      title: imageData.title || "Untitled Image",
      category: imageData.category || "Uncategorized",
      tags: imageData.tags || [],
      url: imageData.url,
      thumbnailUrl: imageData.thumbnailUrl || imageData.url,
      dimensions: imageData.dimensions || "1920x1080",
      fileSize: imageData.fileSize || "1.5 MB",
      likes: 0,
      isFavorite: false,
      uploader: imageData.uploader || "You",
      exifData: imageData.exifData || { camera: "Mobile / Web Upload", focalLength: "Standard", aperture: "f/2.0", iso: "100" },
      comments: [],
      createdAt: new Date().toISOString()
    };

    if (supabase) {
      try {
        await supabase.from('images').insert([{
          id: newImage.id,
          title: newImage.title,
          category: newImage.category,
          tags: newImage.tags,
          url: newImage.url,
          thumbnail_url: newImage.thumbnailUrl,
          dimensions: newImage.dimensions,
          file_size: newImage.fileSize,
          uploader: newImage.uploader,
          exif_data: newImage.exifData
        }]);
      } catch (e) {
        console.warn('Supabase insert fallback:', e.message);
      }
    }

    // Always mirror to local store for reliability
    const localData = loadLocalStore();
    localData.unshift(newImage);
    saveLocalStore(localData);

    return newImage;
  },

  // Toggle Like count
  async toggleLike(id) {
    const localData = loadLocalStore();
    const item = localData.find(img => img.id === id);
    if (item) {
      item.likes = (item.likes || 0) + 1;
      saveLocalStore(localData);

      if (supabase) {
        try {
          await supabase.from('images').update({ likes: item.likes }).eq('id', id);
        } catch (e) {}
      }
      return item;
    }
    return null;
  },

  // Toggle Favorite status
  async toggleFavorite(id) {
    const localData = loadLocalStore();
    const item = localData.find(img => img.id === id);
    if (item) {
      item.isFavorite = !item.isFavorite;
      saveLocalStore(localData);

      if (supabase) {
        try {
          await supabase.from('images').update({ is_favorite: item.isFavorite }).eq('id', id);
        } catch (e) {}
      }
      return item;
    }
    return null;
  },

  // Add Comment to an image
  async addComment(imageId, commentData) {
    const localData = loadLocalStore();
    const item = localData.find(img => img.id === imageId);
    if (item) {
      const newComment = {
        id: "c-" + Date.now(),
        author: commentData.author || "Guest User",
        text: commentData.text,
        createdAt: new Date().toISOString()
      };
      if (!item.comments) item.comments = [];
      item.comments.push(newComment);
      saveLocalStore(localData);

      if (supabase) {
        try {
          await supabase.from('comments').insert([{
            image_id: imageId,
            author: newComment.author,
            text: newComment.text
          }]);
        } catch (e) {}
      }
      return newComment;
    }
    return null;
  },

  // Delete image
  async deleteImage(id) {
    const localData = loadLocalStore();
    const updatedData = localData.filter(img => img.id !== id);
    saveLocalStore(updatedData);

    if (supabase) {
      try {
        await supabase.from('images').delete().eq('id', id);
      } catch (e) {}
    }
    return true;
  }
};
