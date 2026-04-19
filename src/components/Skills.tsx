'use client';
import Image from 'next/image';
import { CSSProperties } from 'react';

interface SkillProgressBarProps {
    style: CSSProperties;
}

export default function Skills() {
    const skills = [
        { name: 'HTML', level: 95, icon: '/icons/html.png' },
        { name: 'CSS', level: 90, icon: '/icons/css.png' },
        { name: 'JavaScript', level: 85, icon: '/icons/javaScript.png' },
        { name: 'Bootstrap', level: 80, icon: '/icons/bootstrap.png' },
        { name: 'React.js', level: 75, icon: '/icons/react.png' },
        { name: 'Git', level: 85, icon: '/icons/git.png' },
    ];

    return (
        <div className="min-h-screen w-full flex justify-center items-center py-20">
            <div className="w-full max-w-6xl mx-auto px-8">
                <div className="flex flex-col gap-4 items-center justify-center space-y-4 animate-fadeIn">
                    <h2 className="text-5xl font-bold gradient-text">My Skills</h2>
                    <p className="text-gray-400 text-lg max-w-2xl text-center">
                        I&apos;ve worked with a variety of technologies in the web development world.
                        Here are my top skills and expertise.
                    </p>
                    <div className='h-8'/>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={skill.name}
                            className="group bg-[#0A0A0A]/50 backdrop-blur-sm p-8 rounded-2xl border border-yellow-500/10 
                                     hover:border-yellow-500/50 transition-all duration-500 transform hover:-translate-y-1"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center
                                                  group-hover:bg-yellow-500/20 transition-all duration-300">
                                        <Image
                                            src={skill.icon}
                                            width={28}
                                            height={28}
                                            alt={skill.name}
                                            className="group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
                                        <p className="text-yellow-500 font-medium">{skill.level}% Proficiency</p>
                                    </div>
                                </div>

                                <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 progress-bar animate"
                                        style={{
                                            '--target-width': `${skill.level}%`,
                                            animationDelay: `${index * 100 + 500}ms`
                                        } as CSSProperties}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
