import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        handleScroll(); // Check on mount
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Academics', path: '/academics' },
        { name: 'Contact', path: '/contact' },
    ];

    // Determine navbar style based on scroll and current page
    const isScrolledOrNotHome = scrolled || !isHomePage;
    const navBg = isScrolledOrNotHome ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5';
    const textColor = isScrolledOrNotHome ? 'text-primary' : 'text-white';
    const linkColor = isScrolledOrNotHome ? 'text-primary/80' : 'text-white/90';
    const toggleColor = isScrolledOrNotHome ? 'text-primary' : 'text-white';

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-primary p-2 rounded-lg">
                            <GraduationCap className="text-accent h-6 w-6" />
                        </div>
                        <span className={`text-xl font-serif font-bold tracking-tight ${textColor}`}>
                            Maryland Academy <span className="text-accent hidden sm:inline">For Leaders</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`font-medium transition-colors hover:text-accent ${linkColor}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/apply" className="bg-accent hover:bg-accent-light text-primary font-bold py-2 px-6 rounded-full transition-all flex items-center gap-2 text-sm">
                            Apply Now <ChevronRight size={16} />
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`${toggleColor} p-2`}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100 py-6' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="px-4 space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="block text-primary font-medium text-lg hover:text-accent"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/admissions"
                        className="w-full bg-primary text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                        onClick={() => setIsOpen(false)}
                    >
                        Apply Now <ChevronRight size={18} />
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
