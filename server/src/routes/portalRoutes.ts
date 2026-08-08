import { Router } from 'express';
import {
  getHospitals,
  updateHospital,
  getVolunteers,
  updateVolunteer,
  getShelters,
  updateShelter,
  getPoliceStations,
  getFireStations,
} from '../controllers/portalController';

const router = Router();

router.get('/hospitals', getHospitals);
router.patch('/hospitals/:id', updateHospital);

router.get('/volunteers', getVolunteers);
router.patch('/volunteers/:id', updateVolunteer);

router.get('/shelters', getShelters);
router.patch('/shelters/:id', updateShelter);

router.get('/police', getPoliceStations);
router.get('/fire', getFireStations);

export default router;
