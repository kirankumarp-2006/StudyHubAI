import express from 'express';
import { getImages, uploadImage, toggleLike, toggleFavorite, addComment, deleteImage } from '../controllers/imageController.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getImages);
router.post('/upload', upload.single('image'), uploadImage);
router.put('/:id/like', toggleLike);
router.put('/:id/favorite', toggleFavorite);
router.post('/:id/comments', addComment);
router.delete('/:id', deleteImage);

export default router;
