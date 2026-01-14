
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, Language, Theme, DashboardState } from '../types';
import { MOCK_TRANSACTIONS, MOCK_INVESTMENTS } from '../constants';

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

const initialAuthState: AuthState = {
  isAuthenticated: localStorage.getItem('isAuth') === 'true',
  user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem('isAuth');
      localStorage.removeItem('user');
    }
  }
});

interface UISliceState {
  language: Language;
  theme: Theme;
  currentPage: string;
}

const initialUIState: UISliceState = {
  language: (localStorage.getItem('lang') as Language) || 'en',
  theme: (localStorage.getItem('theme') as Theme) || 'light',
  currentPage: 'Dashboard',
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState: initialUIState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === 'en' ? 'ar' : 'en';
      localStorage.setItem('lang', state.language);
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', state.theme);
    },
    setPage: (state, action: PayloadAction<string>) => {
      state.currentPage = action.payload;
    }
  }
});

const initialDashboardState: DashboardState = {
  transactions: MOCK_TRANSACTIONS as any,
  investments: MOCK_INVESTMENTS as any,
  balance: 45850.75,
  monthlyRevenue: [4200, 3800, 5100, 4900, 6200, 5800],
  monthlyExpenses: [2100, 2400, 1800, 2900, 3100, 2800],
};

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: initialDashboardState,
  reducers: {
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
    }
  }
});
