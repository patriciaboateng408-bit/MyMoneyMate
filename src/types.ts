export type CategoryId = 'food' | 'transport' | 'housing' | 'entertainment' | 'shopping' | 'health' | 'other';

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
  color: string;
}

export interface Expense {
  id: string;
  amount: number;
  categoryId: CategoryId;
  note: string;
  date: string; // ISO string
}

export interface Budget {
  categoryId: CategoryId | 'total';
  limit: number;
  period: 'monthly';
}
