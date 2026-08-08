import { Router } from 'express';
import { register, login, googleLogin, forgotPassword, verifyOTP } from '../controllers/authController';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOTP);

export default router;
