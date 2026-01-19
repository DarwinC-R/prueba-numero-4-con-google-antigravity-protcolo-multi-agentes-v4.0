"use client";
import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/shared/Navbar';
import { Reveal } from '@/components/animations/Reveal';
import { Magnetic } from '@/components/animations/Magnetic';
import { useCartStore } from '@/store/useCart';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';

const PRODUCTS = [
    {
        id: 1,
        name: "Oversized Cargo Tee",
        collection: "Urban Core",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Industrial Tech Jacket",
        collection: "Distopian Wear",
        price: 120.00,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Distressed Graphite Denim",
        collection: "Raw Series",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop"
    }
];

export default function Home() {
    const addItem = useCartStore((state) => state.addItem);
    const router = useRouter();
    const productsRef = useRef<HTMLElement>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredProducts, setFilteredProducts] = useState(PRODUCTS);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.anim-hero-text', {
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: 'power4.out'
            });
        });
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredProducts(PRODUCTS);
        } else {
            const filtered = PRODUCTS.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.collection.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredProducts(filtered);
        }
    }, [searchQuery]);

    const handleShopNow = () => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleViewLookbook = () => {
        router.push('/collections');
    };

    const handleSearch = (query: string) => {
        setSearchQuery(query);
    };

    return (
        <>
            <Navbar onSearch={handleSearch} />
            <main className="min-h-screen bg-[color:var(--color-background)]">
                {/* Hero Section */}
                <section className="relative flex h-screen items-center justify-center overflow-hidden pt-20">
                    <div className="absolute inset-0 z-0">
                        {/* Background Texture/Image */}
                        <div className="absolute inset-0 z-0 opacity-40">
                            <img
                                src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1600&auto=format&fit=crop"
                                className="h-full w-full object-cover mix-blend-overlay grayscale"
                                alt="Background"
                            />
                        </div>
                        <motion.div
                            initial={{ scale: 1.2, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.5 }}
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-[color:var(--color-background)]/50 to-[color:var(--color-background)]"
                        />
                    </div>

                    <div className="relative z-10 text-center px-6">
                        <Reveal>
                            <h1 className="anim-hero-text mb-6 text-8xl font-black uppercase leading-none tracking-tighter md:text-9xl">
                                Street<br />Culture
                            </h1>
                        </Reveal>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.4 }}
                            className="anim-hero-text mx-auto mb-8 max-w-2xl text-lg opacity-70"
                        >
                            Premium urban apparel designed for the concrete jungle.<br />
                            High contrast. High performance.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex justify-center gap-4"
                        >
                            <Magnetic>
                                <button
                                    onClick={handleShopNow}
                                    className="urban-btn px-8 py-4"
                                >
                                    Shop Now
                                </button>
                            </Magnetic>
                            <Magnetic>
                                <button
                                    onClick={handleViewLookbook}
                                    className="urban-btn-outline px-8 py-4"
                                >
                                    View Lookbook
                                </button>
                            </Magnetic>
                        </motion.div>
                    </div>
                </section>

                {/* Divider */}
                <section className="relative h-[40vh] overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center opacity-5">
                        <p className="text-[20rem] font-black uppercase leading-none tracking-tighter">
                            Urban
                        </p>
                    </div>
                </section>

                {/* Featured Products */}
                <section id="featured-products" ref={productsRef} className="container mx-auto px-6 py-20">
                    <Reveal>
                        <h2 className="text-5xl font-black uppercase tracking-tighter mb-12">
                            New <span className="text-[color:var(--color-primary)]">Drops</span>
                        </h2>
                    </Reveal>

                    {filteredProducts.length === 0 ? (
                        <div className="py-20 text-center">
                            <p className="text-2xl font-bold uppercase tracking-widest opacity-40">
                                No products found
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="group relative overflow-hidden bg-[color:var(--color-surface)] border border-[color:var(--color-border)]"
                                >
                                    <div className="aspect-[4/5] overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <p className="mb-2 text-xs uppercase tracking-widest opacity-50">{product.collection}</p>
                                        <h3 className="mb-4 text-xl font-black uppercase tracking-tight">{product.name}</h3>
                                        <div className="flex items-center justify-between">
                                            <p className="text-2xl font-black text-[color:var(--color-primary)]">${product.price.toFixed(2)}</p>
                                            <Magnetic>
                                                <button
                                                    onClick={() => addItem(product)}
                                                    className="urban-btn px-6 py-2 text-sm"
                                                >
                                                    Add to Cart
                                                </button>
                                            </Magnetic>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}
