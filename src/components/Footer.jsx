import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* School Info */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-2">
                            <GraduationCap className="text-accent h-8 w-8" />
                            <span className="text-2xl font-serif font-bold">Maryland Academy</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Empowering the next generation of global leaders through excellence in academics, character, and service.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-primary transition-all">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-primary transition-all">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-primary transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent hover:text-primary transition-all">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 border-b border-accent pb-2 inline-block">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors">About Our Academy</Link></li>
                            <li><Link to="/academics" className="text-gray-400 hover:text-accent transition-colors">Academic Programs</Link></li>
                            <li><Link to="/apply" className="text-gray-400 hover:text-accent transition-colors">Apply Now</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 border-b border-accent pb-2 inline-block">Our Programs</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Early Leadership</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Global Studies</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">STEM Excellence</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Arts & Culture</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Sports Academy</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 border-b border-accent pb-2 inline-block">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-accent shrink-0 mt-1" size={18} />
                                <span className="text-gray-400">123 Academy Drive, Maryland, USA</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-accent shrink-0" size={18} />
                                <span className="text-gray-400">+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-accent shrink-0" size={18} />
                                <span className="text-gray-400">info@marylandacademy.edu</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Maryland Academy For Leaders. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
