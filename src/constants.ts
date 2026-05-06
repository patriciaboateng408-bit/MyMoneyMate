import { Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food & Dining', icon: 'Utensils', color: '#FF9500' },
  { id: 'transport', label: 'Transport', icon: 'Car', color: '#5856D6' },
  { id: 'housing', label: 'Housing', icon: 'Home', color: '#FF2D55' },
  { id: 'entertainment', label: 'Entertainment', icon: 'Play', color: '#AF52DE' },
  { id: 'shopping', label: 'Shopping', icon: 'ShoppingBag', color: '#FFCC00' },
  { id: 'health', label: 'Health', icon: 'Activity', color: '#4CD964' },
  { id: 'other', label: 'Other', icon: 'MoreHorizontal', color: '#8E8E93' },
];

export const INITIAL_EXPENSES = [
  { id: '1', amount: 45.50, categoryId: 'food', note: 'Lunch with team', date: new Date().toISOString() },
  { id: '2', amount: 1200.00, categoryId: 'housing', note: 'Monthly Rent', date: new Date(Date.now() - 86400000).toISOString() },
  { id: '3', amount: 30.00, categoryId: 'transport', note: 'Fuel', date: new Date(Date.now() - 172800000).toISOString() },
];
