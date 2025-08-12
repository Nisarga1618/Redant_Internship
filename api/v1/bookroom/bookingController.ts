import { Request, Response } from 'express';
import { Booking } from '../../../models/booking';
import { User } from '../../../models/employee';
import mongoose, { Document } from 'mongoose';

// Define type for populated user
interface PopulatedUserDocument extends Document {
  name: string;
  phoneNo: string;
}

// Helper to verify user
const verifyUserExists = async (phoneNo: string) => {
  const user = await User.findOne({ phoneNo });
  return user;
};

// Helper to verify admin phoneNo
const verifyAdminPhoneNo = async (roomName: string, adminPhoneNo: string) => {
  const booking = await Booking.findOne({ roomName });
  return booking && booking.adminPhoneNo === adminPhoneNo;
};

// Helper to check time conflict
const hasTimeConflict = (existing: any, newStartDate: Date, newEndDate: Date, newStartTime: string, newEndTime: string) => {
  const [newStartHour, newStartMin] = newStartTime.match(/(\d+):(\d+)/)!.map(Number);
  const [newEndHour, newEndMin] = newEndTime.match(/(\d+):(\d+)/)!.map(Number);
  const [existingStartHour, existingStartMin] = existing.meetingStartTime.match(/(\d+):(\d+)/)!.map(Number);
  const [existingEndHour, existingEndMin] = existing.meetingEndTime.match(/(\d+):(\d+)/)!.map(Number);

  const newStart = new Date(newStartDate);
  newStart.setHours(newStartHour, newStartMin, 0, 0);
  const newEnd = new Date(newEndDate);
  newEnd.setHours(newEndHour, newEndMin, 0, 0);

  const existingStart = new Date(existing.meetingStartDate);
  existingStart.setHours(existingStartHour, existingStartMin, 0, 0);
  const existingEnd = new Date(existing.meetingEndDate);
  existingEnd.setHours(existingEndHour, existingEndMin, 0, 0);

  return newStart < existingEnd && newEnd > existingStart;
};

// POST API for booking a room
// POST API for booking a room (Updated with enhanced conflict checking)
export const bookRoom = async (req: Request, res: Response) => {
  try {
    const { roomName, meetingStartDate, meetingEndDate, meetingStartTime, meetingEndTime, adminName, department, capacity, adminPhoneNo } = req.body;
    const user = await verifyUserExists(adminPhoneNo);
    if (!user) {
      return res.status(403).json({ error: 'User not registered' });
    }
    if (!['Room1', 'Room2'].includes(roomName)) {
      return res.status(400).json({ error: 'Invalid room name' });
    }

    const newStartDate = new Date(meetingStartDate);
    const newEndDate = new Date(meetingEndDate);

    // Check all existing bookings for conflicts
    const existingBookings = await Booking.find();
    for (const existing of existingBookings) {
      // Same room, same date, same time
      if (
        existing.roomName === roomName &&
        new Date(existing.meetingStartDate).toDateString() === newStartDate.toDateString() &&
        existing.meetingStartTime === meetingStartTime &&
        existing.meetingEndTime === meetingEndTime
      ) {
        return res.status(400).json({ error: 'Room is already booked for the specified time slot' });
      }
      // Same room, same date, overlapping time
      if (
        existing.roomName === roomName &&
        new Date(existing.meetingStartDate).toDateString() === newStartDate.toDateString() &&
        hasTimeConflict(existing, newStartDate, newEndDate, meetingStartTime, meetingEndTime)
      ) {
        return res.status(400).json({ error: 'Room is already booked for the specified time slot' });
      }
    }

    // If no conflicts, create the booking
    const booking = new Booking({ roomName, adminName, meetingStartDate, meetingEndDate, meetingStartTime, meetingEndTime, department, capacity, usersJoining: [], adminPhoneNo });
    await booking.save();
    res.status(201).json({ message: 'Room booked successfully', booking });
  } catch (error) {
    res.status(500).json({ error: 'Failed to book room' });
  }
};




// POST API for joining a meeting
export const joinMeeting = async (req: Request, res: Response) => {
  try {
    const { name, adminName, roomName, department, phoneNo } = req.body;
    const user = await verifyUserExists(phoneNo);
    if (!user) {
      return res.status(403).json({ error: 'User not registered' });
    }
    const booking = await Booking.findOne({ roomName, adminName });
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    if (booking.usersJoining.length >= booking.capacity) {
      return res.status(400).json({ error: 'Room at full capacity' });
    }
    booking.usersJoining.push(user._id);
    await booking.save();
    res.status(200).json({ message: 'Joined meeting successfully', booking });
  } catch (error) {
    res.status(500).json({ error: 'Failed to join meeting' });
  }
};

// PUT API for admin to update meeting
export const updateMeeting = async (req: Request, res: Response) => {
  try {
    const { roomName, adminPhoneNo } = req.params;
    const { meetingStartDate, meetingEndDate, meetingStartTime, meetingEndTime } = req.body;
    if (!await verifyAdminPhoneNo(roomName, adminPhoneNo)) {
      return res.status(403).json({ error: 'Only the admin who booked can update' });
    }
    const booking = await Booking.findOneAndUpdate(
      { roomName },
      { meetingStartDate, meetingEndDate, meetingStartTime, meetingEndTime, updateTime: Date.now() },
      { new: true }
    );
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.status(200).json({ message: 'Meeting updated successfully', booking });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update meeting' });
  }
};

// DELETE API for admin to cancel meeting
export const cancelMeeting = async (req: Request, res: Response) => {
  try {
    const { roomName, adminPhoneNo } = req.params;
    if (!await verifyAdminPhoneNo(roomName, adminPhoneNo)) {
      return res.status(403).json({ error: 'Only the admin who booked can cancel' });
    }
    const booking = await Booking.findOneAndDelete({ roomName });
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.status(200).json({ message: 'Meeting canceled successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to cancel meeting' });
  }
};



//NEW GET API for bookings  -Booking in POSTMAN 
export const getBookings = async (req: Request, res: Response) => {
  try {
    const { roomName } = req.query;
    const query = roomName ? { roomName } : {};
    const bookings = await Booking.find(query).populate<{ usersJoining: PopulatedUserDocument[] }>('usersJoining', 'name phoneNo');
    if (!bookings || bookings.length === 0) {
      console.log('No bookings found for the given criteria');
      return res.status(200).json([]);
    }
    const bookingDetails = bookings.map(b => ({
      _id: b._id,
      roomName: b.roomName,
      adminName: b.adminName,
      adminPhoneNo: b.adminPhoneNo,
      usersJoining: Array.isArray(b.usersJoining) ? b.usersJoining.map(u => ({ name: u.name, phoneNo: u.phoneNo })) : [],
      meetingStartDate: b.meetingStartDate,
      meetingEndDate: b.meetingEndDate,
      meetingStartTime: b.meetingStartTime,
      meetingEndTime: b.meetingEndTime,
      department: b.department,
      capacity: b.capacity,
      bookingTime: b.bookingTime,
      updateTime: b.updateTime,
    }));
    res.status(200).json(bookingDetails);
  } catch (error) {
    console.error('Error in getBookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// GET API FOR User to see wt all meetings are there 
export const availableBookings_to_join = async (req: Request, res: Response) => {
  try {
    const { roomName } = req.query;
    const query = roomName ? { roomName } : {};
    const bookings = await Booking.find(query).populate<{ usersJoining: PopulatedUserDocument[] }>('usersJoining', 'name phoneNo');
    if (!bookings || bookings.length === 0) {
      console.log('No bookings found for the given criteria');
      return res.status(200).json([]);
    }
    const bookingDetails = bookings.map(b => ({
      _id: b._id, // Included for identification
      roomName: b.roomName,
      meetingStartDate: b.meetingStartDate,
      meetingEndDate: b.meetingEndDate,
      meetingStartTime: b.meetingStartTime,
      meetingEndTime: b.meetingEndTime,
      adminName: b.adminName,
      department: b.department,
      capacity: b.capacity,
      adminPhoneNo: b.adminPhoneNo
    }));
    res.status(200).json(bookingDetails);
  } catch (error) {
    console.error('Error in getBookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};