import express from 'express';
import * as roomController from './roomController';

const router = express.Router();

// GET API for room table
router.get('/details', roomController.getRoomDetails);

export default router;