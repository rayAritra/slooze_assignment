export enum Role {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  MEMBER = 'MEMBER',
}

export enum Country {
  INDIA = 'INDIA',
  AMERICA = 'AMERICA',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  PAID = 'PAID',
}

export enum PaymentType {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  UPI = 'UPI',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  country: Country;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category?: string;
  imageUrl?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  country: Country;
  imageUrl?: string;
  menuItems?: MenuItem[];
}

export interface OrderItem {
  id: string;
  menuItem?: MenuItem;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  restaurant?: Restaurant;
  items?: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  country: Country;
  createdAt: string;
}

export interface PaymentMethod {
  id: string;
  type: string;
  last4: string;
  holderName: string;
  isDefault: boolean;
}

export interface CartItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}
