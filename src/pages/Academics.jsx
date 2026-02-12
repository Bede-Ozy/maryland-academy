import React from 'react';
import { GraduationCap, BookOpen, Music, Palette } from 'lucide-react';

function Academics() {
    const gradeLevels = [1, 2, 3, 4, 5];
    const juniorSecondary = ['JS 1', 'JS 2', 'JS 3'];
    const seniorSecondary = ['SS 1', 'SS 2', 'SS 3'];

    return (
        <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-5xl font-serif font-bold text-primary mb-6">Academic Excellence</h1>
                <p className="text-xl text-gray-600">
                    Our curriculum is designed to challenge students intellectually while providing them with the tools they need to succeed in their future endeavors.
                </p>
            </div>

            <div className="space-y-24">
                {/* Grade School Program */}
                <section className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-1">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-primary font-bold rounded-full mb-6">
                            <BookOpen size={20} />
                            <span>Ages 5-10</span>
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-primary mb-6">Grade School Program</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Building strong foundations in core subjects with a focus on curiosity and discovery. Our Grade School Program nurtures young minds through a balanced curriculum of literacy, numeracy, and creative exploration.
                        </p>

                        {/* Grade Infographic */}
                        <div className="flex flex-wrap gap-4">
                            {gradeLevels.map((grade) => (
                                <div key={grade} className="flex flex-col items-center">
                                    <div className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-gray-100 flex items-center justify-center text-primary font-bold text-xl hover:bg-accent transition-colors cursor-default">
                                        G{grade}
                                    </div>
                                    <span className="text-xs font-bold text-gray-400 mt-2 uppercase tracking-tighter">Grade {grade}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="order-1 lg:order-2 rounded-[2rem] aspect-video overflow-hidden shadow-2xl">
                        <img
                            src="/images/grade-school.jpg"
                            alt="Students in Grade School"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </section>

                {/* Secondary Program */}
                <section className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="rounded-[2rem] aspect-video overflow-hidden shadow-2xl">
                        <img
                            src="/images/secondary-school.jpg"
                            alt="Secondary School Students"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-primary font-bold rounded-full mb-6">
                            <GraduationCap size={20} />
                            <span>Ages 11-16</span>
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-primary mb-6">Secondary Program</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            A rigorous academic environment that prepares students for higher education and beyond. We focus on critical thinking, leadership, and specialized knowledge across two key stages.
                        </p>

                        <div className="space-y-8">
                            {/* Junior Secondary */}
                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Junior Secondary</h3>
                                <div className="flex flex-wrap gap-4">
                                    {juniorSecondary.map((js) => (
                                        <div key={js} className="flex flex-col items-center">
                                            <div className="w-16 h-16 rounded-2xl bg-primary text-white shadow-lg flex items-center justify-center font-bold text-lg hover:bg-accent hover:text-primary transition-all cursor-default">
                                                {js}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Senior Secondary */}
                            <div>
                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Senior Secondary</h3>
                                <div className="flex flex-wrap gap-4">
                                    {seniorSecondary.map((ss) => (
                                        <div key={ss} className="flex flex-col items-center">
                                            <div className="w-16 h-16 rounded-2xl bg-accent text-primary shadow-lg flex items-center justify-center font-bold text-lg hover:bg-primary hover:text-white transition-all cursor-default">
                                                {ss}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Specialized Arts */}
                <section className="grid lg:grid-cols-2 gap-12 items-center bg-primary/5 p-12 rounded-[3rem]">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-primary font-bold rounded-full mb-6">
                            <Palette size={20} />
                            <Music size={20} />
                        </div>
                        <h2 className="text-4xl font-serif font-bold text-primary mb-6">Specialized Arts</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Nurturing creativity and self-expression through music, visual arts, and drama. Our students excel in national competitions and find their unique voices through performance and creation.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded-2xl shadow-sm border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Theater Arts</h4>
                                <p className="text-sm text-gray-500 font-medium italic">Drama, Script Writing, Stage MGMT</p>
                            </div>
                            <div className="p-4 bg-white rounded-2xl shadow-sm border border-primary/10">
                                <h4 className="font-bold text-primary mb-2">Orchestra</h4>
                                <p className="text-sm text-gray-500 font-medium italic">Violin, Flute, Piano, Choral</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-[2rem] aspect-[4/5] overflow-hidden shadow-2xl">
                        <img
                            src="/images/specialized-arts.jpg"
                            alt="Drama and Orchestra Class"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Academics;
