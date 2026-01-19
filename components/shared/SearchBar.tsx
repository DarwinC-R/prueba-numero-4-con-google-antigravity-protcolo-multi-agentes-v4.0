"use client";
import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchBarProps {
    isOpen: boolean;
    onClose: () => void;
    onSearch: (query: string) => void;
}

export default function SearchBar({ isOpen, onClose, onSearch }: SearchBarProps) {
    const [query, setQuery] = useState('');

    const handleSearch = (value: string) => {
        setQuery(value);
        onSearch(value);
    };

    const handleClose = () => {
        setQuery('');
        onSearch('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="fixed left-0 right-0 top-20 z-40 border-b border-[color:var(--color-border)] bg-[color:var(--color-background)] backdrop-blur-xl"
                >
                    <div className="container mx-auto px-6 py-6">
                        <div className="flex items-center gap-4">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.1, type: 'spring', stiffness: 500 }}
                            >
                                <Search className="h-5 w-5 text-[color:var(--color-primary)]" />
                            </motion.div>
                            <motion.input
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: '100%', opacity: 1 }}
                                transition={{ delay: 0.15 }}
                                type="text"
                                value={query}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Search products..."
                                className="flex-1 bg-transparent text-lg font-bold uppercase tracking-tight outline-none placeholder:opacity-40"
                                autoFocus
                            />
                            <motion.button
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={handleClose}
                                className="p-2 hover:opacity-70 transition-opacity"
                            >
                                <X className="h-5 w-5" />
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
