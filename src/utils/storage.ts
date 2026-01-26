/**
 * Storage Utilities for Ambani Cashews E-commerce
 * Centralized local storage management for cart, user, orders, and products
 */
import { User, CartItem, Order, Product } from '../types';

// Storage Keys
export const STORAGE_KEYS = {
    USER: 'user',
    CART: 'cart',
    ORDERS: 'orders',
    PRODUCTS: 'products',
    WISHLIST: 'wishlist',
    ADMIN_CREDENTIALS: 'admin_credentials',
    ADMIN_RESET_TOKEN: 'admin_reset_token',
} as const;

type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];

// Generic storage functions
export const storage = {
    get<T>(key: StorageKey): T | null {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error reading ${key} from storage:`, error);
            return null;
        }
    },

    set<T>(key: StorageKey, value: T): boolean {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error writing ${key} to storage:`, error);
            return false;
        }
    },

    remove(key: StorageKey): void {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`Error removing ${key} from storage:`, error);
        }
    },

    clearAll(): void {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    },
};

// User-specific storage functions
export const userStorage = {
    getUser: () => storage.get<User>(STORAGE_KEYS.USER),
    setUser: (user: User) => storage.set(STORAGE_KEYS.USER, user),
    removeUser: () => storage.remove(STORAGE_KEYS.USER),
    isLoggedIn: () => !!storage.get(STORAGE_KEYS.USER),
};

// Cart-specific storage functions
export const cartStorage = {
    getCart: () => storage.get<CartItem[]>(STORAGE_KEYS.CART) || [],
    setCart: (cart: CartItem[]) => storage.set(STORAGE_KEYS.CART, cart),
    clearCart: () => storage.remove(STORAGE_KEYS.CART),
};

// Orders-specific storage functions
export const ordersStorage = {
    getOrders: () => storage.get<Order[]>(STORAGE_KEYS.ORDERS) || [],
    setOrders: (orders: Order[]) => storage.set(STORAGE_KEYS.ORDERS, orders),
};

// Products storage (for admin edits)
export const productsStorage = {
    getProducts: () => storage.get<Product[]>(STORAGE_KEYS.PRODUCTS),
    setProducts: (products: Product[]) => storage.set(STORAGE_KEYS.PRODUCTS, products),
    clearProducts: () => storage.remove(STORAGE_KEYS.PRODUCTS),
};

// Wishlist storage
export const wishlistStorage = {
    getWishlist: () => storage.get<string[]>(STORAGE_KEYS.WISHLIST) || [],
    setWishlist: (ids: string[]) => storage.set(STORAGE_KEYS.WISHLIST, ids),
};

// Admin and Secure Reset Storage
export const adminStorage = {
    getCredentials: () => storage.get<{ estateId: string, masterKey: string }>(STORAGE_KEYS.ADMIN_CREDENTIALS) || { estateId: 'admin', masterKey: 'password@123' },
    setCredentials: (creds: { estateId: string, masterKey: string }) => storage.set(STORAGE_KEYS.ADMIN_CREDENTIALS, creds),
};

export const resetStorage = {
    setToken: (token: string, expiryMinutes = 15) => {
        const data = {
            token,
            expiresAt: Date.now() + (expiryMinutes * 60 * 1000)
        };
        storage.set(STORAGE_KEYS.ADMIN_RESET_TOKEN, data);
    },
    validateToken: (token: string) => {
        const data = storage.get<{ token: string, expiresAt: number }>(STORAGE_KEYS.ADMIN_RESET_TOKEN);
        if (!data) return false;
        const isValid = data.token === token && Date.now() < data.expiresAt;
        return isValid;
    },
    clearToken: () => storage.remove(STORAGE_KEYS.ADMIN_RESET_TOKEN),
};

export default storage;

