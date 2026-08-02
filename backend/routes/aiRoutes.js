import express from 'express';
import { chatWithGemini, summarizeDocument, generateInsights } from '../controllers/aiController.js';

const router = express.Router();

router.post('/chat', chatWithGemini);
router.post('/summarize', summarizeDocument);
router.post('/insights', generateInsights);

export default router;
