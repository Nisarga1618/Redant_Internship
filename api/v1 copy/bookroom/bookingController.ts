import { Request, Response } from 'express';
import { Booking } from '../../../models/booking';

export const createBooking = async (req: Request, res: Response) => {
  try {
    const { roomId, employeeId, startTime, endTime } = req.body;
    const booking = new Booking({ roomId, employeeId, startTime, endTime });
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
};

export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find().populate('roomId employeeId');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

export const updateBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { roomId, employeeId, startTime, endTime } = req.body;
    const booking = await Booking.findByIdAndUpdate(id, { roomId, employeeId, startTime, endTime }, { new: true });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update booking' });
  }
};

export const deleteBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.status(200).json({ message: 'Booking deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete booking' });
  }
};