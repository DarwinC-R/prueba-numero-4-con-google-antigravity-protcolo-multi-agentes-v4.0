"use client";
import Navbar from '@/components/shared/Navbar';
import { motion } from 'framer-motion';

const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.15,
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1] as const
        }
    })
};

export default function About() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[color:var(--color-background)] pt-32 pb-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, type: 'spring' }}
                        className="max-w-4xl"
                    >
                        <h1 className="mb-8 text-6xl font-black uppercase tracking-tighter">
                            About <span className="text-[color:var(--color-primary)]">Urban Rhythm</span>
                        </h1>

                        <div className="space-y-8 text-lg leading-relaxed opacity-80">
                            <motion.p
                                custom={0}
                                variants={textVariants}
                                initial="hidden"
                                animate="visible"
                            >
                                Born from the concrete jungles and neon-lit streets, Urban Rhythm represents the pulse of modern street culture. We don't just create clothing—we craft statements.
                            </motion.p>

                            <motion.p
                                custom={1}
                                variants={textVariants}
                                initial="hidden"
                                animate="visible"
                            >
                                Our collections blend dystopian aesthetics with functional design, creating pieces that move with you through the urban landscape. Every garment tells a story of rebellion, innovation, and raw authenticity.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="my-12 border-l-4 border-[color:var(--color-primary)] pl-6"
                            >
                                <p className="text-2xl font-bold uppercase tracking-tight">
                                    "Street culture isn't a trend—it's a movement."
                                </p>
                            </motion.div>

                            <motion.p
                                custom={2}
                                variants={textVariants}
                                initial="hidden"
                                animate="visible"
                            >
                                From oversized silhouettes to tactical details, our designs are inspired by the streets that raised us. We believe in quality over quantity, substance over hype, and authenticity over everything.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8, duration: 0.6 }}
                                className="mt-16 grid grid-cols-3 gap-8 text-center"
                            >
                                {[
                                    { value: '2024', label: 'Founded' },
                                    { value: '100%', label: 'Authentic' },
                                    { value: '∞', label: 'Attitude' }
                                ].map((stat, i) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 1 + i * 0.1, type: 'spring', stiffness: 200 }}
                                    >
                                        <p className="text-4xl font-black text-[color:var(--color-primary)]">{stat.value}</p>
                                        <p className="mt-2 text-sm uppercase tracking-widest opacity-60">{stat.label}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
