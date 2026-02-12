import React, { useState } from 'react';
import { ClipboardCheck, Users, GraduationCap } from 'lucide-react';

function ApplyNow() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="pt-32 pb-20 px-4 text-center max-w-xl mx-auto">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ClipboardCheck size={40} />
                </div>
                <h1 className="text-3xl font-bold text-primary mb-4">Application Received!</h1>
                <p className="text-gray-600 mb-8">
                    Thank you for applying to Maryland Academy. Our admissions team will review your application and get back to you shortly.
                </p>
                <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary font-bold hover:underline"
                >
                    Apply for another student
                </button>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-5xl font-serif font-bold text-primary mb-6">Join Maryland Academy</h1>
                <p className="text-xl text-gray-600">
                    We're excited that you're considering Maryland Academy for your child's education. Please fill out the form below to start the application process.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-primary mb-8 border-b pb-4">Apply Now Form</h2>

                        <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Student's Full Name</label>
                                    <input required type="text" placeholder="John Doe" className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Parent/Guardian Full Name</label>
                                    <input required type="text" placeholder="Jane Doe" className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                    <input required type="email" placeholder="jane@example.com" className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                                    <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Number of Kids to Enroll</label>
                                    <input required type="number" min="1" max="10" defaultValue="1" className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-accent outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Program/Class of Interest</label>
                                    <select required className="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-accent outline-none appearance-none">
                                        <option value="">Select a program</option>
                                        <option value="primary">Primary School</option>
                                        <option value="secondary">Secondary School</option>
                                        <option value="arts">Specialized Arts</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-xl text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-xl">
                                Submit Application
                            </button>
                        </div>
                    </form>
                </div>

                <div className="space-y-8">
                    <div className="p-8 bg-primary text-white rounded-3xl">
                        <Users className="text-accent mb-4" size={32} />
                        <h3 className="text-xl font-bold mb-2">Visit Our Campus</h3>
                        <p className="text-primary-foreground/80 mb-4">Experience our community firsthand by scheduling a tour.</p>
                        <button className="text-accent font-bold hover:underline">Schedule Tour →</button>
                    </div>

                    <div className="p-8 bg-accent text-primary rounded-3xl">
                        <GraduationCap className="mb-4" size={32} />
                        <h3 className="text-xl font-bold mb-2">Financial Aid</h3>
                        <p className="text-primary/70 mb-4">We offer various scholarships and financial aid programs.</p>
                        <button className="font-bold hover:underline">Learn More →</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ApplyNow;
