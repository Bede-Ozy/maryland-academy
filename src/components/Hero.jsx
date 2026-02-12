import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-height-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=2000"
                    alt="Maryland Academy Campus"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20 lg:py-32">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-2 mb-6 bg-accent/20 border border-accent/30 w-fit px-4 py-1.5 rounded-full"
                    >
                        <Star className="text-accent h-4 w-4 fill-accent" />
                        <span className="text-accent text-sm font-bold uppercase tracking-wider">Nigeria's Premier Leadership School</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl lg:text-7xl text-white font-serif font-bold leading-tight mb-8"
                    >
                        Developing Tomorrow's <br />
                        <span className="text-accent italic">Global Leaders</span> Today
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl"
                    >
                        Maryland Academy For Leaders provides a world-class education rooted in character, excellence, and the pursuit of leadership in every field.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button className="bg-accent hover:bg-accent-light text-primary font-bold py-4 px-10 rounded-full transition-all flex items-center justify-center gap-2 text-lg shadow-xl shadow-accent/20">
                            Start Your Journey <ArrowRight size={20} />
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold py-4 px-10 rounded-full transition-all flex items-center justify-center gap-2 text-lg backdrop-blur-sm">
                            View Curriculum
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Element */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute right-[-10%] bottom-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl"
            />
        </section>
    );
};

export default Hero;
