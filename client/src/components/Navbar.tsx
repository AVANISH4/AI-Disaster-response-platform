import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { logout } from '../store/slices/authSlice';
import { Shield, Bell, PhoneCall, Globe, Sun, Moon, Search, LogOut, Radio, UserCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const [time, setTime] = useState<string>('');
  const [showEmergencyNumbers, setShowEmergencyNumbers] = useState(false);
  const [lang, setLang] = useState('English');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/90 border-b border-slate-800/80 backdrop-blur-xl px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-red-500 to-amber-500 p-0.5 shadow-lg shadow-red-900/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-500 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              RescueSphere<span className="text-red-500 font-black ml-0.5">AI</span>
            </span>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Global Operations Hub</span>
            </div>
          </div>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center relative max-w-xs w-full">
          <Search className="w-4 h-4 absolute left-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search incidents, shelters, resources..."
            className="w-full bg-slate-900/90 text-xs text-slate-200 border border-slate-800 rounded-full pl-9 pr-4 py-2 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all placeholder:text-slate-500"
          />
        </div>

        {/* Right Nav Actions */}
        <div className="flex items-center gap-2.5">
          {/* Live Clock */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300 font-mono">
            <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>UTC {time || '18:40:00'}</span>
          </div>

          {/* Emergency Hotline Button */}
          <div className="relative">
            <button
              onClick={() => setShowEmergencyNumbers(!showEmergencyNumbers)}
              className="flex items-center gap-1.5 bg-red-950/80 hover:bg-red-900/90 text-red-400 border border-red-800/80 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5 text-red-500 animate-bounce" />
              <span className="hidden sm:inline">Emergency Hotlines</span>
            </button>

            {showEmergencyNumbers && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-3 z-50 glass-panel">
                <div className="font-bold text-xs text-slate-200 mb-2 border-b border-slate-800 pb-1.5 flex items-center justify-between">
                  <span>🚨 Emergency Toll-Free Hotline Numbers</span>
                  <span className="text-[10px] text-red-400">24/7 Active</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between items-center p-2 rounded bg-slate-800/50 hover:bg-slate-800">
                    <span className="text-slate-300">Police & Ambulance:</span>
                    <a href="tel:911" className="font-bold text-red-400 hover:underline">911</a>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-slate-800/50 hover:bg-slate-800">
                    <span className="text-slate-300">Disaster Management:</span>
                    <a href="tel:18005550199" className="font-bold text-red-400 hover:underline">1-800-DISASTER</a>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded bg-slate-800/50 hover:bg-slate-800">
                    <span className="text-slate-300">Hazmat & Fire Rescue:</span>
                    <a href="tel:18002221222" className="font-bold text-orange-400 hover:underline">1-800-HAZMAT</a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="bg-transparent text-xs text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="English" className="bg-slate-900">English (US)</option>
              <option value="Spanish" className="bg-slate-900">Español</option>
              <option value="French" className="bg-slate-900">Français</option>
              <option value="Hindi" className="bg-slate-900">हिंदी</option>
              <option value="Arabic" className="bg-slate-900">العربية</option>
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {/* User Profile Pill */}
          {user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'}
                alt={user.name}
                className="w-8 h-8 rounded-full border border-red-500/50 object-cover"
              />
              <div className="hidden xl:block text-left">
                <div className="text-xs font-semibold text-slate-200">{user.name}</div>
                <div className="text-[10px] text-red-400 font-medium flex items-center gap-1">
                  <UserCheck className="w-3 h-3" />
                  <span>{user.role}</span>
                </div>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-md shadow-red-900/40"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
