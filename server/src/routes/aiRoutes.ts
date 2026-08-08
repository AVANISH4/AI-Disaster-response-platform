import { Router } from 'express';
import multer from 'multer';
import { analyzeMedia, chatbotQuery, getAIPredictions } from '../controllers/aiController';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const router = Router();

router.post('/analyze', upload.single('media'), analyzeMedia);
router.post('/chatbot', chatbotQuery);
router.get('/predictions', getAIPredictions);

export default router;
