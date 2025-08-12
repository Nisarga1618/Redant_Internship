import express from 'express';
import * as bookingController from './bookingController';

const router = express.Router();

// POST API for booking a room
router.post('/book', bookingController.bookRoom);

// POST API for joining a meeting
router.post('/join', bookingController.joinMeeting);

// PUT API for updating a meeting
router.put('/update/:roomName/:adminPhoneNo', bookingController.updateMeeting);

// DELETE API for canceling a meeting
router.delete('/cancel/:roomName/:adminPhoneNo', bookingController.cancelMeeting);


// NEW GET API for bookings
router.get('/book', bookingController.getBookings);

router.get('/available', bookingController.availableBookings_to_join);


export default router;