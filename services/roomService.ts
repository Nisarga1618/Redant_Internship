import { Room } from '../models/room';

export const createRoom = async (roomData: { roomNumber: number; capacity: number; availability?: boolean }) => {
  const room = new Room({
    roomNumber: roomData.roomNumber,
    capacity: roomData.capacity,
    availability: roomData.availability !== undefined ? roomData.availability : true,
  });
  return await room.save();
};

export const getRoomsWithFilter = async (filter: any) => {
  return await Room.find(filter);
};

export const updateRoomById = async (id: string, roomData: { roomNumber: number; capacity: number; availability: boolean }) => {
  return await Room.findByIdAndUpdate(id, roomData, { new: true });
};

export const deleteRoomById = async (id: string) => {
  return await Room.findByIdAndDelete(id);
};