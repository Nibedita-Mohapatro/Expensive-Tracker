export interface User {
  id: number;
  username: string;
  email: string;
  avatar: string;
}

export interface Group {
  id: number;
  name: string;
  created_by: number;
  members: number[]; // User IDs
  created_at: string;
  total_expenses: number;
  image?: string;
}

export type SplitType = 'EQUAL' | 'EXACT' | 'PERCENT';

export interface Expense {
  id: number;
  group_id: number;
  description: string;
  amount: number;
  paid_by: number; // User ID
  split_type: SplitType;
  created_at: string;
  participants: number[]; // User IDs involved in the split
}

export interface Balance {
  from_user: number;
  to_user: number;
  amount: number;
}

export interface Settlement {
  id: number;
  from_user: number;
  to_user: number;
  amount: number;
  date: string;
  group_id: number;
}
