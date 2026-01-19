"use client";
import { ShoppingBag, Search, Menu } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCart';
import CartDrawer from './CartDrawer';
import SearchBar from './SearchBar';
import NotificationModal from './NotificationModal';
import { useState } from 'react';

interface NavbarProps {
    onSearch?: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
    const { totalItems, isOpen, setIsOpen, items, totalPrice, incrementItem, decrementItem, removeItem, clearCart } = useCartStore();
    const [searchOpen, setSearchOpen] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleSearch = (query: string) => {
        if (onSearch) {
            onSearch(query);
        }
    };

    const handleCheckout = () => {
        // Simulate checkout process
        setShowNotification(true);
        clearCart();
    };

    const handleCloseNotification = () => {
        setShowNotification(false);
        setIsOpen(false); // Close cart drawer after notification
    };

    const handleNewDropsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const section = document.getElementById('featured-products');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            // If not on home page, navigate to home first
            window.location.href = '/#featured-products';
        }
    };

    return (
        <>
            <nav className="fixed top-0 z-50 w-full border-b border-[color:var(--color-border)] bg-[color:var(--color-background)]/80 backdrop-blur-md">
                <div className="container mx-auto flex h-20 items-center justify-between px-6">
                    <div className="flex items-center gap-8">
                        <Menu className="h-6 w-6 cursor-pointer md:hidden" />
                        <Link href="/" className="text-2xl font-black uppercase tracking-tighter">
                            Urban<span className="text-[color:var(--color-primary)]">Rhythm</span>
                        </Link>
                        <div className="hidden space-x-6 md:flex">
                            <a href="#featured-products" onClick={handleNewDropsClick} className="nav-link">New Drops</a>
                            <Link href="/collections" className="nav-link">Collections</Link>
                            <Link href="/about" className="nav-link">About</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <Search
                            className="h-5 w-5 cursor-pointer opacity-70 hover:opacity-100"
                            onClick={() => setSearchOpen(!searchOpen)}
                        />
                        <div
                            className="relative cursor-pointer"
                            data-logic="cart-button"
                            onClick={() => setIsOpen(true)}
                        >
                            <ShoppingBag className="h-5 w-5" />
                            {totalItems > 0 && (
                                <span
                                    className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[color:var(--color-primary)] text-[10px] font-bold text-white"
                                    data-logic="cart-count"
                                >
                                    {totalItems}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <SearchBar
                isOpen={searchOpen}
                onClose={() => setSearchOpen(false)}
                onSearch={handleSearch}
            />

            <CartDrawer
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                items={items}
                totalPrice={totalPrice}
                onIncrement={incrementItem}
                onDecrement={decrementItem}
                onRemove={removeItem}
                onCheckout={handleCheckout}
            />

            <NotificationModal
                isOpen={showNotification}
                onClose={handleCloseNotification}
                title="Orden Exitosa"
                message="🎉 Tu orden ha sido procesada exitosamente. ¡Gracias por comprar en Urban Rhythm!"
                type="success"
            />
        </>
    );
}
