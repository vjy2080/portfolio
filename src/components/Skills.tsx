'use client';

export default function Skills() {
    const skills = [
        { name: 'HTML', level: 95, color: 'bg-green-500' },
        { name: 'CSS', level: 90, color: 'bg-green-500' },
        { name: 'JavaScript', level: 85, color: 'bg-blue-500' },
        { name: 'jQuery', level: 70, color: 'bg-yellow-500' },
        { name: 'Bootstrap', level: 80, color: 'bg-blue-500' },
        { name: 'ReactJS', level: 75, color: 'bg-yellow-500' },
    ];

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-12">My Skills</h2>
                <div className="max-w-2xl mx-auto space-y-6">
                    {skills.map((skill, index) => (
                        <div key={index} className="space-y-2">
                            <div className="flex justify-between items-center">
                                <p className="font-medium">{skill.name}</p>
                                <span>{skill.level}%</span>
                            </div>
                            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${skill.color} transition-all duration-500`}
                                    style={{ width: `${skill.level}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
