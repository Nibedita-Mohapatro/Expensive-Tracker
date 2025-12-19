import { User, Group, Expense, Balance, Settlement } from './types';

export const MOCK_USERS: User[] = [
  { id: 1, username: 'you', email: 'you@example.com', avatar: 'https://github.com/shadcn.png' },
  { id: 2, username: 'asit', email: 'asit@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Asit' },
  { id: 3, username: 'nibedita', email: 'nibedita@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nibedita' },
  { id: 4, username: 'saniya', email: 'saniya@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Saniya' },
  { id: 5, username: 'asu', email: 'asu@example.com', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Asu' },
];

export const MOCK_GROUPS: Group[] = [
  { 
    id: 1, 
    name: 'Goa Trip 2024', 
    created_by: 1, 
    members: [1, 2, 3], 
    created_at: '2024-11-15T10:00:00Z', 
    total_expenses: 45250.50,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  },
  { 
    id: 2, 
    name: 'Delhi Apartment', 
    created_by: 1, 
    members: [1, 4, 5], 
    created_at: '2024-01-01T12:00:00Z', 
    total_expenses: 185000.00,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  },
  { 
    id: 3, 
    name: 'Office Lunch Group', 
    created_by: 2, 
    members: [1, 2, 3, 4], 
    created_at: '2024-12-10T18:30:00Z', 
    total_expenses: 12850.75,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
  },
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: 101,
    group_id: 1,
    description: 'Baga Beach Resort Booking',
    amount: 15000.00,
    paid_by: 1,
    split_type: 'EQUAL',
    created_at: '2024-12-15T09:30:00Z',
    participants: [1, 2, 3]
  },
  {
    id: 102,
    group_id: 1,
    description: 'Dinner at Fisherman\'s Cove',
    amount: 8500.00,
    paid_by: 2,
    split_type: 'EQUAL',
    created_at: '2024-12-15T20:00:00Z',
    participants: [1, 2, 3]
  },
  {
    id: 103,
    group_id: 2,
    description: 'December Rent',
    amount: 60000.00,
    paid_by: 1,
    split_type: 'EQUAL',
    created_at: '2024-12-01T08:00:00Z',
    participants: [1, 4, 5]
  },
  {
    id: 104,
    group_id: 2,
    description: 'Grocery Shopping at Big Bazaar',
    amount: 8450.50,
    paid_by: 4,
    split_type: 'EQUAL',
    created_at: '2024-12-13T17:15:00Z',
    participants: [1, 4, 5]
  },
  {
    id: 105,
    group_id: 3,
    description: 'Biryani at Haleem House',
    amount: 3200.00,
    paid_by: 3,
    split_type: 'EQUAL',
    created_at: '2024-12-18T12:30:00Z',
    participants: [1, 2, 3, 4]
  },
  {
    id: 106,
    group_id: 3,
    description: 'Chai and Samosas',
    amount: 450.00,
    paid_by: 1,
    split_type: 'EQUAL',
    created_at: '2024-12-18T16:00:00Z',
    participants: [1, 2, 3]
  },
];

// Simplified balances (Mock calculation results)
export const MOCK_BALANCES: Balance[] = [
  { from_user: 2, to_user: 1, amount: 850.00 }, // Asit owes You
  { from_user: 3, to_user: 1, amount: 2100.00 }, // Nibedita owes You
  { from_user: 4, to_user: 1, amount: 17400.00 }, // Saniya owes You (mostly rent)
  { from_user: 5, to_user: 1, amount: 19500.00 }, // Asu owes You
];

export const MOCK_SETTLEMENTS: Settlement[] = [
  { id: 1, from_user: 2, to_user: 1, amount: 5000.00, date: '2024-12-10T10:00:00Z', group_id: 1 },
];
