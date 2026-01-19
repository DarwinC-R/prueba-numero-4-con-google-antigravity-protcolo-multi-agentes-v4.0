"use client";
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NotificationModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    message: string;
    type?: 'success' | 'warning' | 'error' | 'info';
}

export default function NotificationModal({
    isOpen,
    onClose,
    title,
    message,
    type = 'info'
}: NotificationModalProps) {
    const getTypeStyles = () => {
        switch (type) {
            case 'success':
                return 'border-green-500 bg-green-500/10';
            case 'warning':
                return 'border-yellow-500 bg-yellow-500/10';
            case 'error':
                return 'border-red-500 bg-red-500/10';
            default:
                return 'border-[color:var(--color-primary)] bg-[color:var(--color-primary)]/10';
        }
    };

    const getTypeIcon = () => {
        switch (type) {
            case 'success':
                return '✓';
            case 'warning':
                return '⚠';
            case 'error':
                return '✕';
            default:
                return 'ℹ';
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-[201] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className={`relative w-full max-w-md border-2 ${getTypeStyles()} bg-[color:var(--color-background)] p-8`}
                        >
                            {/* Close Button */}
                            <motion.button
                                onClick={onClose}
                                className="absolute right-4 top-4 p-2 opacity-60 hover:opacity-100 transition-opacity"
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <X className="h-5 w-5" />
                            </motion.button>

                            {/* Icon */}
                            <div className="mb-6 flex justify-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                    className={`flex h-16 w-16 items-center justify-center rounded-full border-2 ${getTypeStyles()}`}
                                >
                                    <span className="text-3xl font-black">{getTypeIcon()}</span>
                                </motion.div>
                            </div>

                            {/* Title */}
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="mb-4 text-center text-2xl font-black uppercase tracking-tighter"
                            >
                                {title}
                            </motion.h2>

                            {/* Message */}
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="mb-8 text-center text-base opacity-80"
                            >
                                {message}
                            </motion.p>

                            {/* Action Button */}
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                onClick={onClose}
                                className="urban-btn w-full py-3 text-sm"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                ENTENDIDO
                            </motion.button>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
