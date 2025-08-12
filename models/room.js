"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = void 0;
var mongoose_1 = require("mongoose");
var roomSchema = new mongoose_1.default.Schema({
    roomName: { type: String, required: true, unique: true, enum: ['Room1', 'Room2'] },
    bookedByAdmin: { type: String }, // Admin name who booked
    users: [{ type: String }], // Users in the room
    startTime: { type: String },
    endTime: { type: String },
    startDate: { type: Date },
    endDate: { type: Date },
    capacity: { type: Number, default: 0 }, // Added
    facilities: { type: String, default: 'tea, coffee, water' }, // Added
    equipments: { type: String, default: 'AC, diary, pen' }, // Added
});
exports.Room = mongoose_1.default.model('Room', roomSchema);
