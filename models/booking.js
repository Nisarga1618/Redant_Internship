"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Booking = void 0;
var mongoose_1 = require("mongoose");
var bookingSchema = new mongoose_1.default.Schema({
    roomName: { type: String, required: true, enum: ['Room1', 'Room2'] },
    adminName: { type: String, required: true },
    adminPhoneNo: { type: String, required: true },
    usersJoining: { type: [{ type: mongoose_1.default.Schema.Types.ObjectId, ref: 'User' }], default: [] }, // Ensure default is applied
    meetingStartDate: { type: Date, required: true },
    meetingEndDate: { type: Date, required: true },
    meetingStartTime: { type: String, required: true },
    meetingEndTime: { type: String, required: true },
    department: { type: String, required: true },
    capacity: { type: Number, required: true },
    facilities: { type: String, default: 'tea, coffee, water' },
    equipments: { type: String, default: 'AC, diary, pen' },
    bookingTime: { type: Date, default: Date.now },
    updateTime: { type: Date, default: null },
});
exports.Booking = mongoose_1.default.model('Booking', bookingSchema);
