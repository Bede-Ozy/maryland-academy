import React from 'react';

function About() {
    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <h1 className="text-5xl font-serif font-bold text-primary mb-8">About Maryland Academy</h1>
            <div className="grid lg:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-2xl font-bold text-accent mb-4">Our Mission</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                        At Maryland Academy, we are dedicated to fostering a community of learners who are empowered to lead, innovate, and excel in a global society. Our holistic approach to education ensures that every student reaches their full potential.
                    </p>
                    <h2 className="text-2xl font-bold text-accent mb-4">Our History</h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Founded with a vision for excellence, Maryland Academy has consistently set the standard for academic achievement and character development. Over the years, we have grown into a diverse and vibrant institution, pridefully serving our community.
                    </p>
                </div>
                <div className="rounded-2xl h-96 overflow-hidden shadow-xl">
                    <img
                        src="/images/school-campus.jpg"
                        alt="Maryland Academy Campus"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
}

export default About;
