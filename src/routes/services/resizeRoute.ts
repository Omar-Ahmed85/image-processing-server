import express from 'express';
import imageResizer from '../../middleware/services/imageResizer.ts';

const router = express.Router();
router.post('/', imageResizer);

export default router;
