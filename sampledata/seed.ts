import { config } from 'dotenv';
config({ path: '../.env' });

import { connectDB } from '../config/db';
import { Employee } from '../models/employee';
import { Room } from '../models/room';
import { Booking } from '../models/booking';

const seed = async () => {
  try {
    await connectDB();
    console.log('Seeding database...');

    // Sample Room
    const room = new Room({ roomNumber: 101, capacity: 10, availability: true });
    await room.save();

    // Sample Employee
    const employee = new Employee({ name: 'John Doe', email: 'john@example.com', department: 'IT' });
    await employee.save();

    // Sample Booking
    const booking = new Booking({
      roomId: room._id,
      employeeId: employee._id,
      startTime: new Date(),
      endTime: new Date(Date.now() + 3600000), // 1 hour from now
    });
    await booking.save();

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    process.exit();
  }
};

seed();