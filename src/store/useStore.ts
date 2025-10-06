import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Product, CartItem, Order, PromoCode, Brand, AdBanner, SupportTicket, TicketMessage } from '@/types';

interface StoreState {
  // Auth
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string, phone?: string) => boolean;
  logout: () => void;

  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Orders
  orders: Order[];
  createOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;

  // Site content
  heroTitle: string;
  heroSubtitle: string;
  updateHeroContent: (title: string, subtitle: string) => void;

  // Promo codes
  promoCodes: PromoCode[];
  applyPromoCode: (code: string) => PromoCode | null;

  // Brands
  brands: Brand[];
  addBrand: (brand: Brand) => void;
  updateBrand: (id: string, brand: Partial<Brand>) => void;
  deleteBrand: (id: string) => void;

  // Ad Banners
  adBanners: AdBanner[];
  addAdBanner: (ad: AdBanner) => void;
  updateAdBanner: (id: string, ad: Partial<AdBanner>) => void;
  deleteAdBanner: (id: string) => void;

  // Support Tickets
  supportTickets: SupportTicket[];
  createTicket: (ticket: Omit<SupportTicket, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTicket: (id: string, updates: Partial<SupportTicket>) => void;
  addTicketMessage: (ticketId: string, message: Omit<TicketMessage, 'id' | 'createdAt'>) => void;

  // Profile Management
  updateUserProfile: (updates: Partial<User>) => void;
  deleteAccount: () => void;
}

// Mock initial products
const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Ankara Print Dress',
    price: 15000,
    description: 'Beautiful vibrant Ankara print dress, perfect for any occasion',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    stock: 25,
    featured: true,
  },
  {
    id: '2',
    name: 'Samsung Galaxy A54',
    price: 285000,
    description: 'Latest Samsung smartphone with amazing camera and performance',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',
    stock: 15,
    featured: true,
  },
  {
    id: '3',
    name: 'Rice (50kg bag)',
    price: 42000,
    description: 'Premium quality Nigerian rice, stone-free',
    category: 'groceries',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500',
    stock: 50,
  },
  {
    id: '4',
    name: 'Nike Air Max Sneakers',
    price: 45000,
    description: 'Comfortable and stylish Nike sneakers for everyday wear',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    stock: 20,
    featured: true,
  },
  {
    id: '5',
    name: 'HP Laptop 15s',
    price: 320000,
    description: 'Reliable HP laptop for work and entertainment, 8GB RAM, 256GB SSD',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    stock: 10,
  },
  {
    id: '6',
    name: 'Shea Butter Set',
    price: 8500,
    description: 'Natural African shea butter skincare gift set',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500',
    stock: 30,
  },
  {
    id: '7',
    name: 'Adidas Tracksuit',
    price: 28000,
    description: 'Comfortable Adidas tracksuit for sports and casual wear',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500',
    stock: 18,
    featured: true,
  },
  {
    id: '8',
    name: 'iPhone 13 Pro',
    price: 580000,
    description: 'Latest iPhone with advanced camera system',
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500',
    stock: 8,
    featured: true,
  },
];

const initialBrands: Brand[] = [
  { id: '1', name: 'Samsung', logo: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200', featured: true },
  { id: '2', name: 'Nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200', featured: true },
  { id: '3', name: 'Indomie', logo: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200', featured: true },
  { id: '4', name: 'Gucci', logo: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=200', featured: true },
  { id: '5', name: 'Adidas', logo: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200', featured: true },
  { id: '6', name: 'HP', logo: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200', featured: true },
];

const initialAdBanners: AdBanner[] = [
  {
    id: '1',
    title: '70% Off Naija Fashion!',
    description: 'Limited time offer on all local fashion items',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    position: 'hero',
  },
  {
    id: '2',
    title: 'Oya Score Big—Flash Deals Await!',
    description: 'Don\'t miss out on our flash sales',
    image: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800',
    position: 'hero',
  },
  {
    id: '3',
    title: 'Free Delivery Lagos & Abuja',
    description: 'Shop now and get free same-day delivery',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800',
    position: 'hero',
  },
  {
    id: '4',
    title: 'Your Exclusive Splash Sale',
    description: '₦2000 Off on Electronics!',
    position: 'sidebar',
  },
  {
    id: '5',
    title: 'Weekend Special',
    description: 'Buy 2 Get 1 Free on Beauty Products',
    position: 'sidebar',
  },
];

// Mock users (stored in localStorage)
const getStoredUsers = (): User[] => {
  const users = localStorage.getItem('abcshop_users');
  if (!users) {
    // Seed default admin
    const defaultUsers = [
      {
        id: 'admin-1',
        email: 'admin@abcshop.com',
        role: 'admin' as const,
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem('abcshop_users', JSON.stringify(defaultUsers));
    localStorage.setItem('abcshop_passwords', JSON.stringify({ 'admin@abcshop.com': 'admin2' }));
    return defaultUsers;
  }
  return JSON.parse(users);
};

const getStoredPasswords = (): Record<string, string> => {
  const passwords = localStorage.getItem('abcshop_passwords');
  return passwords ? JSON.parse(passwords) : {};
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      login: (email: string, password: string) => {
        const users = getStoredUsers();
        const passwords = getStoredPasswords();
        const user = users.find((u) => u.email === email);
        
        if (user && passwords[email] === password) {
          set({ user });
          return true;
        }
        return false;
      },
      signup: (email: string, password: string, phone?: string) => {
        const users = getStoredUsers();
        const passwords = getStoredPasswords();
        
        if (users.some((u) => u.email === email)) {
          return false; // Email already exists
        }

        const newUser: User = {
          id: `user-${Date.now()}`,
          email,
          phone,
          role: 'user',
          createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        passwords[email] = password;
        
        localStorage.setItem('abcshop_users', JSON.stringify(users));
        localStorage.setItem('abcshop_passwords', JSON.stringify(passwords));
        
        set({ user: newUser });
        return true;
      },
      logout: () => set({ user: null, cart: [], wishlist: [] }),

      // Products
      products: initialProducts,
      addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      // Cart
      cart: [],
      addToCart: (productId) =>
        set((state) => {
          const existing = state.cart.find((item) => item.productId === productId);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
              ),
            };
          }
          return { cart: [...state.cart, { productId, quantity: 1 }] };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          ),
        })),
      clearCart: () => set({ cart: [] }),

      // Wishlist
      wishlist: [],
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),

      // Orders
      orders: [],
      createOrder: (order) =>
        set((state) => ({
          orders: [
            ...state.orders,
            { ...order, id: `order-${Date.now()}`, createdAt: new Date().toISOString() },
          ],
        })),

      // Site content
      heroTitle: 'Welcome to ABC Shop',
      heroSubtitle: 'Nigeria\'s Premier Online Marketplace - Shop Fashion, Electronics, Groceries & More!',
      updateHeroContent: (title, subtitle) => set({ heroTitle: title, heroSubtitle: subtitle }),

      // Promo codes
      promoCodes: [
        { code: 'NAIJA10', discount: 10, type: 'percentage' },
        { code: 'SAVE5K', discount: 5000, type: 'fixed' },
      ],
      applyPromoCode: (code) => {
        const promo = get().promoCodes.find((p) => p.code === code.toUpperCase());
        return promo || null;
      },

      // Brands
      brands: initialBrands,
      addBrand: (brand) => set((state) => ({ brands: [...state.brands, brand] })),
      updateBrand: (id, updates) =>
        set((state) => ({
          brands: state.brands.map((b) => (b.id === id ? { ...b, ...updates } : b)),
        })),
      deleteBrand: (id) =>
        set((state) => ({
          brands: state.brands.filter((b) => b.id !== id),
        })),

      // Ad Banners
      adBanners: initialAdBanners,
      addAdBanner: (ad) => set((state) => ({ adBanners: [...state.adBanners, ad] })),
      updateAdBanner: (id, updates) =>
        set((state) => ({
          adBanners: state.adBanners.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        })),
      deleteAdBanner: (id) =>
        set((state) => ({
          adBanners: state.adBanners.filter((a) => a.id !== id),
        })),

      // Support Tickets
      supportTickets: [],
      createTicket: (ticket) =>
        set((state) => ({
          supportTickets: [
            ...state.supportTickets,
            {
              ...ticket,
              id: `ticket-${Date.now()}`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateTicket: (id, updates) =>
        set((state) => ({
          supportTickets: state.supportTickets.map((t) =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
          ),
        })),
      addTicketMessage: (ticketId, message) =>
        set((state) => ({
          supportTickets: state.supportTickets.map((t) =>
            t.id === ticketId
              ? {
                  ...t,
                  messages: [
                    ...t.messages,
                    {
                      ...message,
                      id: `msg-${Date.now()}`,
                      createdAt: new Date().toISOString(),
                    },
                  ],
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        })),

      // Profile Management
      updateUserProfile: (updates) =>
        set((state) => {
          if (!state.user) return state;
          const updatedUser = { ...state.user, ...updates };
          
          // Update in localStorage
          const users = getStoredUsers();
          const userIndex = users.findIndex((u) => u.id === state.user!.id);
          if (userIndex !== -1) {
            users[userIndex] = updatedUser;
            localStorage.setItem('abcshop_users', JSON.stringify(users));
          }
          
          return { user: updatedUser };
        }),
      deleteAccount: () => {
        const state = get();
        if (!state.user) return;
        
        // Remove user from localStorage
        const users = getStoredUsers();
        const filteredUsers = users.filter((u) => u.id !== state.user!.id);
        localStorage.setItem('abcshop_users', JSON.stringify(filteredUsers));
        
        // Clear all user data
        set({ user: null, cart: [], wishlist: [], orders: [], supportTickets: [] });
      },
    }),
    {
      name: 'abcshop-storage',
      partialize: (state) => ({
        user: state.user,
        cart: state.cart,
        wishlist: state.wishlist,
        products: state.products,
        orders: state.orders,
        heroTitle: state.heroTitle,
        heroSubtitle: state.heroSubtitle,
        brands: state.brands,
        adBanners: state.adBanners,
        supportTickets: state.supportTickets,
      }),
      skipHydration: false,
    }
  )
);
