import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, Building2, Globe } from 'lucide-react';

const StatItem = ({ icon: Icon, value, label, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="flex flex-col items-center text-center p-8 bg-primary-light/50 backdrop-blur-sm rounded-3xl border border-white/10"
    >
        <div className="bg-accent/20 p-4 rounded-2xl mb-4">
            <Icon className="text-accent h-8 w-8" />
        </div>
        <div className="text-4xl lg:text-5xl font-serif font-bold text-white mb-2">{value}</div>
        <div className="text-gray-400 font-medium uppercase tracking-widest text-sm">{label}</div>
    </motion.div>
);

const Stats = () => {
    return (
        <section className="py-20 bg-primary relative overflow-hidden">
            {/* Decorative Circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    <StatItem icon={Users} value="1,200+" label="Students" delay={0.1} />
                    <StatItem icon={GraduationCap} value="150+" label="Faculty" delay={0.2} />
                    <StatItem icon={Building2} value="15" label="Modern Labs" delay={0.3} />
                    <StatItem icon={Globe} value="20+" label="Nationalities" delay={0.4} />
                </div>
            </div>
        </section>
    );
};

export default Stats;
