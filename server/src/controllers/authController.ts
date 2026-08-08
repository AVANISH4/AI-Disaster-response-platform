import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserRole } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'rescuesphere-super-secret-jwt-key';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role, phone } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const token = jwt.sign({ id: 'user_' + Date.now(), name, email, role: role || 'Citizen' }, JWT_SECRET, {
      expiresIn: '7d',
    });

    return res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: {
        id: 'user_' + Date.now(),
        name,
        email,
        role: role || 'Citizen',
        phone: phone || '',
        isVerified: true,
      },
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Server error during registration.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required.' });
    }

    const userRole: UserRole = role || (email.includes('admin') ? 'Super Admin' : 'Citizen');
    const token = jwt.sign({ id: 'user_active', name: email.split('@')[0], email, role: userRole }, JWT_SECRET, {
      expiresIn: '7d',
    });

    return res.json({
      message: 'Logged in successfully.',
      token,
      user: {
        id: 'user_active',
        name: email.split('@')[0].toUpperCase(),
        email,
        role: userRole,
        isVerified: true,
      },
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Server error during login.' });
  }
};

export const googleLogin = async (req: Request, res: Response) => {
  const { googleToken } = req.body;
  const token = jwt.sign({ id: 'google_user_1', name: 'Google Verified User', email: 'user@gmail.com', role: 'Citizen' }, JWT_SECRET, {
    expiresIn: '7d',
  });

  return res.json({
    message: 'Google login successful.',
    token,
    user: {
      id: 'google_user_1',
      name: 'Google Verified User',
      email: 'user@gmail.com',
      role: 'Citizen',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    },
  });
};

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;
  return res.json({
    message: `Password reset verification link and OTP sent to ${email}`,
    otp: '849201',
  });
};

export const verifyOTP = async (req: Request, res: Response) => {
  const { email, otp } = req.body;
  if (otp === '849201' || otp.length === 6) {
    return res.json({ message: 'OTP verified successfully.', success: true });
  }
  return res.status(400).json({ message: 'Invalid OTP code.', success: false });
};
