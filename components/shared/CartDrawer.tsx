"use client";
import { X, ShoppingBag, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    items: CartItem[];
    totalPrice: number;
    onIncrement: (id: number) => void;
    onDecrement: (id: number) => void;
    onRemove: (id: number) => void;
    onCheckout: () => void;
}

export default function CartDrawer({
    isOpen,
    onClose,
    items,
    totalPrice,
    onIncrement,
    onDecrement,
    onRemove,
    onCheckout
}: CartDrawerProps) {
    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Drawer */}
            <aside
                className={`fixed right-0 top-0 z-[101] h-full w-full max-w-md border-l border-[color:var(--color-border)] bg-[color:var(--color-background)] p-8 transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex h-full flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-[color:var(--color-border)] pb-6">
                        <div className="flex items-center gap-3">
                            <ShoppingBag className="h-6 w-6 text-[color:var(--color-primary)]" />
                            <h2 className="text-2xl font-black uppercase tracking-tighter">Your Bag</h2>
                        </div>
                        <motion.button
                            onClick={onClose}
                            className="group p-2"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <X className="h-6 w-6 transition-transform group-hover:rotate-90" />
                        </motion.button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto py-8">
                        {items.length === 0 ? (
                            <motion.div
                                className="flex h-full flex-col items-center justify-center text-center opacity-40"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 0.4, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ShoppingBag className="h-12 w-12 mb-4" />
                                <p className="font-bold uppercase tracking-widest text-sm">Bag is empty</p>
                            </motion.div>
                        ) : (
                            <div className="space-y-6">
                                <AnimatePresence mode="popLayout">
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            className="flex gap-4 border-b border-[color:var(--color-border)] pb-6"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20, height: 0 }}
                                            transition={{ duration: 0.3 }}
                                            layout
                                        >
                                            <div className="h-24 w-20 overflow-hidden bg-[color:var(--color-surface)]">
                                                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold uppercase text-sm tracking-tight">{item.name}</h3>
                                                <p className="mt-1 text-sm font-bold text-[color:var(--color-primary)]">
                                                    ${item.price.toFixed(2)}
                                                </p>

                                                {/* Quantity Controls */}
                                                <div className="mt-3 flex items-center gap-3">
                                                    <div className="flex items-center gap-2 border border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
                                                        <motion.button
                                                            onClick={() => onDecrement(item.id)}
                                                            className="p-2 hover:bg-[color:var(--color-primary)] hover:text-white transition-colors"
                                                            aria-label="Decrease quantity"
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.9 }}
                                                        >
                                                            <Minus className="h-3 w-3" />
                                                        </motion.button>
                                                        <motion.span
                                                            className="min-w-[2rem] text-center text-sm font-bold"
                                                            key={item.quantity}
                                                            initial={{ scale: 1.2, color: '#ff3e00' }}
                                                            animate={{ scale: 1, color: 'inherit' }}
                                                            transition={{ duration: 0.2 }}
                                                        >
                                                            {item.quantity}
                                                        </motion.span>
                                                        <motion.button
                                                            onClick={() => onIncrement(item.id)}
                                                            className="p-2 hover:bg-[color:var(--color-primary)] hover:text-white transition-colors"
                                                            aria-label="Increase quantity"
                                                            whileHover={{ scale: 1.1 }}
                                                            whileTap={{ scale: 0.9 }}
                                                        >
                                                            <Plus className="h-3 w-3" />
                                                        </motion.button>
                                                    </div>
                                                    <motion.button
                                                        onClick={() => onRemove(item.id)}
                                                        className="text-xs uppercase tracking-widest opacity-60 hover:opacity-100 hover:text-[color:var(--color-primary)] transition-all"
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        Remove
                                                    </motion.button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {items.length > 0 && (
                        <motion.div
                            className="border-t border-[color:var(--color-border)] pt-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <p className="font-bold uppercase tracking-widest text-sm opacity-50">Total</p>
                                <motion.p
                                    className="text-3xl font-black text-[color:var(--color-primary)]"
                                    key={totalPrice}
                                    initial={{ scale: 1.1 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring" as const, stiffness: 300 }}
                                >
                                    ${totalPrice.toFixed(2)}
                                </motion.p>
                            </div>
                            <motion.button
                                onClick={onCheckout}
                                className="urban-btn w-full py-5 text-lg"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Checkout Now
                            </motion.button>
                        </motion.div>
                    )}
                </div>
            </aside>
        </>
    );
}
