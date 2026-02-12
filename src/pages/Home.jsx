import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import AboutBrief from '../components/AboutBrief';
import Features from '../components/Features';

function Home() {
    return (
        <main>
            <Hero />
            <Stats />
            <AboutBrief />
            <Features />

            {/* Simple Testimonial Section */}
            <section className="py-24 bg-primary text-white">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h2 className="text-accent text-lg font-bold uppercase tracking-widest mb-4">Voices of Maryland</h2>
                    <p className="text-3xl lg:text-4xl font-serif italic mb-12 leading-relaxed">
                        "The leadership skills my daughter has developed at Maryland Academy are truly remarkable. She not only excels academically but has found her voice and confidence to lead."
                    </p>
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-accent mb-4 border-2 border-white/20"></div>
                        <div className="font-bold text-xl text-accent">Dr. Sarah Johnson</div>
                        <div className="text-gray-400">Academy Parent & Global Health Consultant</div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-accent relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-6">Ready to lead the future?</h2>
                    <p className="text-primary/80 text-xl mb-10 max-w-2xl mx-auto">
                        Join a community of excellence and start your journey towards becoming a global leader today.
                    </p>
                    <Link to="/apply" className="inline-block bg-primary text-white font-bold py-4 px-12 rounded-full text-lg shadow-xl hover:scale-105 transition-transform">
                        Apply for 2026/2027 Session
                    </Link>
                </div>
                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            </section>
        </main>
    );
}

export default Home;
