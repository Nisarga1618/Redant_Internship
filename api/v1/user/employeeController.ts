import { Request, Response } from 'express';
import { User } from '../../../models/employee'; // Adjust path if needed

// POST API for user registration
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, phoneNo, department } = req.body;
    const existingUser = await User.findOne({ $or: [{ email }, { phoneNo }] });
    if (existingUser) {
      return res.status(400).json({ error: 'Email or phone number already in use' });
    }
    const user = new User({ name, email, password, phoneNo, department });
    await user.save();
    res.status(201).json({ message: 'User registered successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register user' });
  }
};

// Verify user registration (used before booking/joining)
export const verifyUser = async (req: Request, res: Response) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not registered' });
    }
    res.status(200).json({ message: 'User verified', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to verify user' });
  }
};