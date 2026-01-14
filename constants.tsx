
import React from 'react';
import { LayoutDashboard, Wallet, PieChart, ArrowUpRight, ArrowDownRight, Settings, Bell, Globe, Moon, Sun, Search, LogOut, TrendingUp, CreditCard, DollarSign } from 'lucide-react';

export const MOCK_TRANSACTIONS = [
  { id: '1', date: '2024-05-15', amount: 120.50, category: 'Food', merchant: 'Whole Foods', status: 'completed', type: 'expense' },
  { id: '2', date: '2024-05-14', amount: 2500.00, category: 'Salary', merchant: 'Tech Corp', status: 'completed', type: 'income' },
  { id: '3', date: '2024-05-14', amount: 45.00, category: 'Transport', merchant: 'Uber', status: 'completed', type: 'expense' },
  { id: '4', date: '2024-05-13', amount: 89.99, category: 'Utilities', merchant: 'City Power', status: 'pending', type: 'expense' },
  { id: '5', date: '2024-05-12', amount: 350.00, category: 'Shopping', merchant: 'Apple Store', status: 'completed', type: 'expense' },
];

export const MOCK_INVESTMENTS = [
  { id: '1', name: 'Bitcoin', symbol: 'BTC', value: 45200.50, change: 2.4, allocation: 40 },
  { id: '2', name: 'Ethereum', symbol: 'ETH', value: 3100.20, change: -1.2, allocation: 25 },
  { id: '3', name: 'S&P 500 Index', symbol: 'SPX', value: 5120.45, change: 0.8, allocation: 35 },
];

export const MENU_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { label: 'Wallet', icon: Wallet, path: '/wallet' },
  { label: 'Investments', icon: TrendingUp, path: '/investments' },
  { label: 'Analytics', icon: PieChart, path: '/analytics' },
  { label: 'Cards', icon: CreditCard, path: '/cards' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export const TRANSLATIONS = {
  en: {
    welcome: "Welcome back",
    balance: "Total Balance",
    income: "Monthly Income",
    expense: "Monthly Expense",
    transactions: "Recent Transactions",
    investments: "Your Investments",
    insights: "AI Financial Insights",
    search: "Search transactions...",
    logout: "Logout",
    notifications: "Notifications",
    allocation: "Portfolio Allocation",
    merchant: "Merchant",
    date: "Date",
    amount: "Amount",
    status: "Status"
  },
  ar: {
    welcome: "مرحباً بعودتك",
    balance: "إجمالي الرصيد",
    income: "الدخل الشهري",
    expense: "المصاريف الشهرية",
    transactions: "أحدث المعاملات",
    investments: "استثماراتك",
    insights: "رؤى مالية بالذكاء الاصطناعي",
    search: "البحث في المعاملات...",
    logout: "تسجيل الخروج",
    notifications: "التنبيهات",
    allocation: "توزيع المحفظة",
    merchant: "التاجر",
    date: "التاريخ",
    amount: "المبلغ",
    status: "الحالة"
  }
};
