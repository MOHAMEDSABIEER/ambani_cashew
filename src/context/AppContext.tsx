import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, CartItem, Order, Product } from '../types/index';
import { MOCK_PRODUCTS } from '../data/constants';
import { userStorage, cartStorage, ordersStorage, wishlistStorage, productsStorage } from '../utils/storage';

interface AppContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    products: Product[];
    updateProductPrice: (id: string, newPrice: number) => void;
    cart: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string, weight: string) => void;
    updateQuantity: (id: string, weight: string, q: number) => void;
    clearCart: () => void;
    wishlist: string[];
    toggleWishlist: (productId: string) => void;
    clearWishlist: () => void;
    isLoginModalOpen: boolean;
    setLoginModalOpen: (open: boolean) => void;
    orders: Order[];
    addOrder: (order: Order) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<string[]>([]);
    const [isLoginModalOpen, setLoginModalOpen] = useState(false);
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const savedUser = userStorage.getUser();
        if (savedUser) setUser(savedUser);

        const savedCart = cartStorage.getCart();
        if (savedCart) setCart(savedCart);

        const savedOrders = ordersStorage.getOrders();
        if (savedOrders) setOrders(savedOrders);

        const savedWishlist = wishlistStorage.getWishlist();
        if (savedWishlist) setWishlist(savedWishlist);

        const savedProducts = productsStorage.getProducts();
        if (savedProducts) {
            const mergedProducts = MOCK_PRODUCTS.map(codeProduct => {
                const savedProduct = savedProducts.find((p: Product) => p.id === codeProduct.id);
                if (savedProduct) {
                    return {
                        ...codeProduct,
                        price: savedProduct.price,
                        originalPrice: savedProduct.originalPrice
                    };
                }
                return codeProduct;
            });
            setProducts(mergedProducts);
        } else {
            setProducts(MOCK_PRODUCTS);
        }
    }, []);

    useEffect(() => {
        cartStorage.setCart(cart);
    }, [cart]);

    useEffect(() => {
        ordersStorage.setOrders(orders);
    }, [orders]);

    useEffect(() => {
        wishlistStorage.setWishlist(wishlist);
    }, [wishlist]);

    useEffect(() => {
        if (products.length > 0) {
            productsStorage.setProducts(products);
        }
    }, [products]);

    const updateProductPrice = (id: string, newPrice: number) => {
        setProducts(prev => prev.map(p => {
            if (p.id === id) {
                return {
                    ...p,
                    price: newPrice,
                    originalPrice: Math.round(newPrice * 1.3)
                };
            }
            return p;
        }));
    };

    const addToCart = (item: CartItem) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id && i.selectedWeight === item.selectedWeight);
            if (existing) {
                return prev.map(i => i === existing ? { ...i, quantity: i.quantity + item.quantity } : i);
            }
            return [...prev, item];
        });
    };

    const removeFromCart = (id: string, weight: string) => {
        setCart(prev => prev.filter(i => !(i.id === id && i.selectedWeight === weight)));
    };

    const updateQuantity = (id: string, weight: string, q: number) => {
        if (q < 1) return;
        setCart(prev => prev.map(i => (i.id === id && i.selectedWeight === weight) ? { ...i, quantity: q } : i));
    };

    const clearCart = () => setCart([]);

    const addOrder = (order: Order) => setOrders(prev => [order, ...prev]);

    const toggleWishlist = (productId: string) => {
        setWishlist(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [productId, ...prev]
        );
    };

    const clearWishlist = () => setWishlist([]);

    const contextValue = React.useMemo(() => ({
        user, setUser, products, updateProductPrice, cart, addToCart, removeFromCart, updateQuantity, clearCart,
        wishlist, toggleWishlist, clearWishlist, isLoginModalOpen, setLoginModalOpen, orders, addOrder
    }), [user, products, cart, wishlist, isLoginModalOpen, orders]);

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};
