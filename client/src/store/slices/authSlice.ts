import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserRole } from '../../types';

interface AuthState {
  token: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    phone?: string;
    avatar?: string;
  } | null;
  isAuthenticated: boolean;
}

const initialRole: UserRole = (localStorage.getItem('rescuesphere_role') as UserRole) || 'Government Admin';

const initialState: AuthState = {
  token: localStorage.getItem('rescuesphere_token') || 'demo_token_123',
  user: {
    id: 'usr_active',
    name: 'Commander Alex Vance',
    email: 'alex.vance@rescuesphere.ai',
    role: initialRole,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  },
  isAuthenticated: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<UserRole>) => {
      if (state.user) {
        state.user.role = action.payload;
        localStorage.setItem('rescuesphere_role', action.payload);
      }
    },
    loginSuccess: (state, action: PayloadAction<{ token: string; user: any }>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      localStorage.setItem('rescuesphere_token', action.payload.token);
      localStorage.setItem('rescuesphere_role', action.payload.user.role);
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('rescuesphere_token');
    },
  },
});

export const { setRole, loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
