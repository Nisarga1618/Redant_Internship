import { Request, Response } from 'express';
import { createRoom, getRoomsWithFilter, updateRoomById, deleteRoomById } from '../../../services/roomService';

export const createRoomV1 = async (req: Request, res: Response) => {
  try {
    const { roomNumber, capacity, availability } = req.body;
    if (availability === undefined) {
      return res.status(400).json({ error: 'Availability is required in v1' });
    }
    const room = await createRoom({ roomNumber, capacity, availability });
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create room (v1)' });
  }
};

export const createRoomV2 = async (req: Request, res: Response) => {
  try { 
    const { roomNumber, capacity, availability = true } = req.body;
    const room = await createRoom({ roomNumber, capacity, availability });
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create room (v2)' });
  }
};

export const getRoomsV1 = async (req: Request, res: Response) => {
  try {
    const rooms = await getRoomsWithFilter({});
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

export const getRoomsV2 = async (req: Request, res: Response) => {
  try {
    const { available, minCapacity } = req.query;
    const filter: any = {};
    if (available !== undefined) filter.availability = available === 'true';
    if (minCapacity !== undefined) filter.capacity = { $gte: parseInt(minCapacity as string) };
    const rooms = await getRoomsWithFilter(filter);
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
};

export const updateRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { roomNumber, capacity, availability } = req.body;
    const room = await updateRoomById(id, { roomNumber, capacity, availability });
    if (!room) return res.status(404).json({ error: 'Room not found' });
    res.status(200).json(room);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update room' });
  }
};

export const deleteRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const room = await deleteRoomById(id);
    if (!room) return res.status(404).json({ error: 'Room not found' });
    res.status(200).json({ message: 'Room deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete room' });
  }
};