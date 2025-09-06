import express from 'express';
import { getImages } from '../../middleware/services/imageGetter.ts';

const router = express.Router();

router.get('/', getImages);

export default router;
