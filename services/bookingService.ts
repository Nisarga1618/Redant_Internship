import { Booking } from '../models/booking';

export const createBooking = async (bookingData: { roomId: string; employeeId: string; startTime: Date; endTime: Date }) => {
  const booking = new Booking(bookingData);
  return await booking.save();
};

export const getBookings = async () => {
  return await Booking.find().populate('roomId employeeId');
};

export const updateBookingById = async (id: string, bookingData: { roomId: string; employeeId: string; startTime: Date; endTime: Date }) => {
  return await Booking.findByIdAndUpdate(id, bookingData, { new: true });
};

export const deleteBookingById = async (id: string) => {
  return await Booking.findByIdAndDelete(id);
};