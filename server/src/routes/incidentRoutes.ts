import { Router } from 'express';
import {
  getIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  triggerSOS,
} from '../controllers/incidentController';

const router = Router();

router.get('/', getIncidents);
router.get('/:id', getIncidentById);
router.post('/', createIncident);
router.patch('/:id', updateIncident);
router.post('/sos', triggerSOS);

export default router;
