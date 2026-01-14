
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  merchant: string;
  status: 'completed' | 'pending' | 'failed';
  type: 'income' | 'expense';
}

export interface Investment {
  id: string;
  name: string;
  symbol: string;
  value: number;
  change: number;
  allocation: number;
}

export interface DashboardState {
  transactions: Transaction[];
  investments: Investment[];
  balance: number;
  monthlyRevenue: number[];
  monthlyExpenses: number[];
}

export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
