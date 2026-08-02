import express from 'express';
import { getDocuments, uploadDocument } from '../controllers/documentController.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getDocuments);
router.post('/upload', upload.single('file'), uploadDocument);

export default router;
