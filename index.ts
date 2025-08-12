import express from 'express';
import { connectDB } from './config/db';
import roomRoutes from './api/v1/room/roomRoutes';
import employeeRoutes from './api/v1/user/employeeRoutes';
import bookingRoutes from './api/v1/bookroom/bookingRoutes';
import userRoutes from './api/v1/user/employeeRoutes'; // New

const app = express();
const port = 8000;

app.use(express.json());

connectDB();

// Mount routes
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/employees', employeeRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/users', userRoutes); // New

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});