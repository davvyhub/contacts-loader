import { Router } from 'express';
import { bulkInsert } from '../controllers/contactsController.js';

const router = Router();
router.post('/bulk', bulkInsert);
export default router;
