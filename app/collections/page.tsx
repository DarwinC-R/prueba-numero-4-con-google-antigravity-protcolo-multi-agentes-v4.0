"use client";
import Navbar from '@/components/shared/Navbar';
import { motion } from 'framer-motion';
import { useCartStore } from '@/store/useCart';

const products = [
    { id: 1, name: 'Oversized Hoodie', price: 129, collection: 'Urban', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop' },
    { id: 2, name: 'Cargo Pants', price: 89, collection: 'Street', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop' },
    { id: 3, name: 'Graphic Tee', price: 45, collection: 'Urban', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop' },
    { id: 4, name: 'Bomber Jacket', price: 159, collection: 'Premium', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop' },
    { id: 5, name: 'Distressed Jeans', price: 95, collection: 'Street', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop' },
    { id: 6, name: 'Track Jacket', price: 119, collection: 'Urban', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop' },
    { id: 7, name: 'Utility Vest', price: 109, collection: 'Street', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop' },
    { id: 8, name: 'Leather Jacket', price: 249, collection: 'Premium', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop' },
    { id: 9, name: 'Streetwear Shorts', price: 65, collection: 'Urban', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop' },
    { id: 10, name: 'Tech Windbreaker', price: 139, collection: 'Premium', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop' },
    { id: 11, name: 'Baggy Jeans', price: 99, collection: 'Street', image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400&h=500&fit=crop' },
    { id: 12, name: 'Puffer Jacket', price: 189, collection: 'Premium', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring" as const,
            stiffness: 100,
            damping: 12
        }
    }
};

export default function CollectionsPage() {
    const addItem = useCartStore((state) => state.addItem);

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[color:var(--color-background)] pt-32 pb-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">
                            Full <span className="text-[color:var(--color-primary)]">Collection</span>
                        </h1>
                        <p className="text-lg opacity-60 mb-12">Explore our complete urban streetwear catalog</p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {products.map((product) => (
                            <motion.div
                                key={product.id}
                                variants={itemVariants}
                                className="group relative overflow-hidden bg-[color:var(--color-surface)] border border-[color:var(--color-border)]"
                                whileHover={{ y: -8 }}
                            >
                                <div className="relative h-96 overflow-hidden">
                                    <motion.img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.4 }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <div className="p-6">
                                    <p className="text-xs uppercase tracking-widest opacity-50 mb-2">{product.collection}</p>
                                    <h3 className="text-xl font-black uppercase tracking-tight mb-2">{product.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-2xl font-black text-[color:var(--color-primary)]">${product.price}</p>
                                        <button
                                            onClick={() => addItem(product)}
                                            className="urban-btn px-6 py-2 text-sm"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </main>
        </>
    );
}
