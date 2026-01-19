"use client";
import { create } from 'zustand';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
    collection: string;
}

interface CartStore {
    items: CartItem[];
    isOpen: boolean;
    totalItems: number;
    totalPrice: number;
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
    incrementItem: (id: number) => void;
    decrementItem: (id: number) => void;
    clearCart: () => void;
    setIsOpen: (isOpen: boolean) => void;
}

export const useCartStore = create<CartStore>((set) => ({
    items: [],
    isOpen: false,
    totalItems: 0,
    totalPrice: 0,

    addItem: (item) => set((state) => {
        const existingItem = state.items.find((i) => i.id === item.id);
        let newItems;

        if (existingItem) {
            newItems = state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            );
        } else {
            newItems = [...state.items, { ...item, quantity: 1 }];
        }

        const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

        return { items: newItems, totalItems, totalPrice, isOpen: true };
    }),

    removeItem: (id) => set((state) => {
        const newItems = state.items.filter((i) => i.id !== id);
        const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

        return { items: newItems, totalItems, totalPrice };
    }),

    incrementItem: (id) => set((state) => {
        const newItems = state.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
        const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

        return { items: newItems, totalItems, totalPrice };
    }),

    decrementItem: (id) => set((state) => {
        const item = state.items.find((i) => i.id === id);
        let newItems;

        if (item && item.quantity > 1) {
            newItems = state.items.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity - 1 } : i
            );
        } else {
            newItems = state.items.filter((i) => i.id !== id);
        }

        const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const totalPrice = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

        return { items: newItems, totalItems, totalPrice };
    }),

    clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0, isOpen: false }),

    setIsOpen: (isOpen) => set({ isOpen }),
}));
