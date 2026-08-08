import { Router } from 'express';
import { getReportsSummary, exportReportCSV } from '../controllers/reportController';

const router = Router();

router.get('/summary', getReportsSummary);
router.get('/export/csv', exportReportCSV);

export default router;
