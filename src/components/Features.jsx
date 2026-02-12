import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, Palette } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, image, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100"
    >
        <div className="relative h-64 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <div className="bg-accent p-3 rounded-lg shadow-lg">
                    <Icon className="text-primary h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{title}</h3>
            </div>
        </div>
        <div className="p-8">
            <p className="text-gray-600 leading-relaxed mb-6">
                {description}
            </p>
            <button className="text-primary font-bold flex items-center gap-2 hover:text-accent transition-colors group-hover:translate-x-2 duration-300">
                Learn More <BookOpen size={18} />
            </button>
        </div>
    </motion.div>
);

const Features = () => {
    const features = [
        {
            icon: BookOpen,
            title: "Academic Excellence",
            description: "Our rigorous curriculum exceeds international standards, preparing students for the world's top universities.",
            image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
            delay: 0.1
        },
        {
            icon: Users,
            title: "Leadership Lab",
            description: "Dedicated programs that develop public speaking, critical thinking, and social responsibility from preschool through high school.",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
            delay: 0.2
        },
        {
            icon: Trophy,
            title: "Elite Athletics",
            description: "State-of-the-art facilities and professional coaching empower student-athletes to compete at the highest levels.",
            image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800",
            delay: 0.3
        },
        {
            icon: Palette,
            title: "Creative Arts",
            description: "A vibrant environment where students explore their talents in music, visual arts, and digital media production.",
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
            delay: 0.4
        }
    ];

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-accent text-lg font-bold uppercase tracking-[0.2em] mb-4">Core Pillars</h2>
                    <h3 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-6">The Maryland Way</h3>
                    <p className="text-gray-600 text-lg">
                        We provide a holistic education that nurtures the whole child, focusing on intellectual growth, physical development, and creative expression.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((f, i) => (
                        <FeatureCard key={i} {...f} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
