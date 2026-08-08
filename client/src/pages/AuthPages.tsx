import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../store/slices/authSlice';
import { UserRole } from '../types';
import { Shield, Lock, Mail, User, Phone, CheckCircle2, ArrowRight } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState('admin@rescuesphere.ai');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<UserRole>('Government Admin');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      dispatch(
        loginSuccess({
          token: 'demo_jwt_token_123',
          user: {
            id: 'usr_active',
            name: email.split('@')[0].toUpperCase(),
            email,
            role,
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
          },
        })
      );
      setLoading(false);
      navigate('/dashboard');
    }, 600);
  };

  const handleGoogleLogin = () => {
    dispatch(
      loginSuccess({
        token: 'google_jwt_token_999',
        user: {
          id: 'google_user_1',
          name: 'Google Verified User',
          email: 'user@gmail.com',
          role: 'Citizen',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
        },
      })
    );
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 text-left">
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full glass-panel shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 text-red-500 border border-red-500/40 flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">RescueSphere AI Auth Portal</h2>
          <p className="text-xs text-slate-400">Sign in to access tactical disaster command centers.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="text-slate-300 font-bold block mb-1">Select Access Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500 font-medium"
            >
              <option value="Citizen">Citizen</option>
              <option value="Volunteer">Volunteer</option>
              <option value="Police">Police</option>
              <option value="Fire Department">Fire Department</option>
              <option value="Hospital">Hospital</option>
              <option value="NGO">NGO</option>
              <option value="Government Admin">Government Admin</option>
              <option value="Super Admin">Super Admin</option>
            </select>
          </div>

          <div>
            <label className="text-slate-300 font-bold block mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500"
              required
            />
          </div>

          <div>
            <label className="text-slate-300 font-bold block mb-1">Account Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-red-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-red-950/60 flex items-center justify-center gap-2 hover:opacity-95 transition-all"
          >
            {loading ? <span>Authenticating...</span> : <span>Sign In to Platform</span>}
          </button>
        </form>

        <div className="relative border-t border-slate-800 pt-4 text-center">
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-200 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google Single Sign-On</span>
          </button>
        </div>
      </div>
    </div>
  );
};
