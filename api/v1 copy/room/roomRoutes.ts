import { Router } from 'express';
import { createRoomV1, createRoomV2, getRoomsV1, getRoomsV2, updateRoom, deleteRoom } from './roomController';

const router = Router();

router.post('/v1/rooms', createRoomV1);
router.post('/v2/rooms', createRoomV2);
router.get('/v1/rooms', getRoomsV1);
router.get('/v2/rooms', getRoomsV2);
router.put('/rooms/:id', updateRoom);
router.delete('/rooms/:id', deleteRoom);

export default router;