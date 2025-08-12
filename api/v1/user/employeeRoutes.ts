import express from 'express';
import * as userController from './employeeController';

const router = express.Router();

// POST API for user registration
router.post('/register', userController.registerUser);

// GET API to verify if user is registered (for internal use or testing)
router.get('/verify/:email', userController.verifyUser);

export default router;