import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, ShieldCheck } from 'lucide-react';

const AboutBrief = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="/images/school-campus.jpg"
                                alt="Maryland Academy Campus Heritage"
                                className="w-full h-auto"
                            />
                        </div>
                        {/* Decorative Gold Frame */}
                        <div className="absolute top-4 left-4 -right-4 -bottom-4 border-2 border-accent rounded-2xl z-0 hidden sm:block"></div>

                        {/* Experience Badge */}
                        <div className="absolute -bottom-10 -right-10 bg-primary text-white p-8 rounded-2xl shadow-xl z-20 hidden md:block">
                            <div className="text-4xl font-serif font-bold text-accent mb-1">25+</div>
                            <div className="text-sm uppercase tracking-widest font-bold">Years of Leadership</div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <h2 className="text-accent text-lg font-bold uppercase tracking-[0.2em] mb-4">Our Heritage</h2>
                        <h3 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-8 leading-tight">
                            A Tradition of Excellence, <br />
                            <span className="text-accent">A Future of Impact</span>
                        </h3>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Founded on the principles of integrity and academic rigour, Maryland Academy For Leaders has been the breeding ground for Nigeria's most influential young minds for over two decades.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                            {[
                                "Global Standards Curriculum",
                                "Value-Based Leadership",
                                "World-Class Faculty",
                                "Secure & Serene Campus",
                                "Holistic Student Support",
                                "Strong Alumni Network"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-primary font-medium">
                                    <CheckCircle2 className="text-accent h-5 w-5" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="bg-primary hover:bg-primary-light text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg">
                            Discover Our Story
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutBrief;
