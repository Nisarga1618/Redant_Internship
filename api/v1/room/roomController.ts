import { Request, Response } from 'express';
import { Room } from '../../../models/room'; // Ensure path is correct
import mongoose, { Document } from 'mongoose';

interface PopulatedUserDocument extends Document {
  name: string;
  phoneNo: string;
}

export const getRoomDetails = async (req: Request, res: Response) => {
  try {
    console.log('Querying Room collection...'); // Debug log
    const rooms = await Room.find();
    console.log('Retrieved rooms:', rooms); // Debug log
    if (!rooms || rooms.length === 0) {
      console.log('No rooms found in database');
      return res.status(200).json([]); // Return empty array if no data
    }
    const roomDetails = rooms.map(r => ({
      roomName: r.roomName,
      capacity: r.capacity,
      facilities: r.facilities,
      equipments: r.equipments,
      startTime: r.startTime,
      endTime: r.endTime,
      startDate: r.startDate,
      endDate: r.endDate,
    }));
    res.status(200).json(roomDetails);
  } catch (error) {
    console.error('Error in getRoomDetails:', error);
    res.status(500).json({ error: 'Failed to fetch room details' });
  }
};