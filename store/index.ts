
import { configureStore } from '@reduxjs/toolkit';
import { authSlice, uiSlice, dashboardSlice } from './slices';

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    ui: uiSlice.reducer,
    dashboard: dashboardSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const { login, logout } = authSlice.actions;
export const { toggleLanguage, toggleTheme, setPage } = uiSlice.actions;
export const { addTransaction } = dashboardSlice.actions;
