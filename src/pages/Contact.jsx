import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <h1 className="text-5xl font-serif font-bold text-primary mb-8">Get In Touch</h1>

            <div className="grid lg:grid-cols-2 gap-16">
                <div>
                    <p className="text-xl text-gray-600 mb-10">
                        Have questions? We're here to help. Reach out to us through any of the following channels or send us a message.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent rounded-lg text-primary">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-primary">Our Location</h3>
                                <p className="text-gray-600">123 Education Way, Maryland City, MD 21001</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent rounded-lg text-primary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-primary">Phone</h3>
                                <p className="text-gray-600">+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-accent rounded-lg text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-primary">Email</h3>
                                <p className="text-gray-600">admissions@marylandacademy.edu</p>
                            </div>
                        </div>
                    </div>
                </div>

                <form className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                    <div className="space-y-4">
                        <input type="text" placeholder="Your Name" className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
                        <input type="email" placeholder="Your Email" className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
                        <textarea placeholder="Your Message" rows="4" className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent outline-none"></textarea>
                        <button className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Contact;
