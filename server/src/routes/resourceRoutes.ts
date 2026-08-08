import { Router } from 'express';
import { getResources, addResource, updateResource } from '../controllers/resourceController';

const router = Router();

router.get('/', getResources);
router.post('/', addResource);
router.patch('/:id', updateResource);

export default router;
