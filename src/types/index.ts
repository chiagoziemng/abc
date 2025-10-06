export interface User {
  id: string;
  email: string;
  phone?: string;
  name?: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'fashion' | 'electronics' | 'groceries' | 'home' | 'beauty';
  image: string;
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'delivered';
  shippingAddress: string;
  createdAt: string;
}

export interface PromoCode {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  featured?: boolean;
}

export interface AdBanner {
  id: string;
  title: string;
  description: string;
  image?: string;
  link?: string;
  position: 'hero' | 'sidebar' | 'footer';
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  messages: TicketMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketMessage {
  id: string;
  ticketId: string;
  userId: string;
  message: string;
  isAdmin: boolean;
  createdAt: string;
}
