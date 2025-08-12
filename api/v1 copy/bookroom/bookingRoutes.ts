import { Router } from 'express';
import { createBooking, getBookings, updateBooking, deleteBooking } from './bookingController';

const router = Router();

router.post('/bookings', createBooking);
router.get('/bookings', getBookings);
router.put('/bookings/:id', updateBooking);
router.delete('/bookings/:id', deleteBooking);

export default router;