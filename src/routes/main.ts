import express from 'express';
import uploadRoute from './upload/uploadRoute.ts';
import resizeRoute from './services/resizeRoute.ts';
import getImagesRoute from './services/getImagesRoute.ts';

const router = express.Router();

router.use('/upload', uploadRoute);
router.use('/resize', resizeRoute);
router.use('/uploads', getImagesRoute);

export default router;
