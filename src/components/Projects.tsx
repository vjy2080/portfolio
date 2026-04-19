'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function Projects() {
    const projects = [
        {
            title: "Homepage-Design",
            imageSrc: "/Images/Home_page_design(CSS).png",
            gitHubLink: "https://github.com/vjy2080/Assignment/tree/master/02_CSS_and_CSS_3/Example2",
            technologies: 'HTML, CSS',
            previewLink: "https://raw.githack.com/vjy2080/Assignment/master/02_CSS_and_CSS_3/Example2/index.html",
        },
        {
            title: "Marksheet",
            imageSrc: "/Images/Marksheet.png",
            gitHubLink: "https://github.com/vjy2080/Assignment/blob/master/03_JAVASCRIPT_BASIC_%26_DOM/Module-6/Example_3_Marksheet.html",
            technologies: 'HTML, CSS, JavaSript',
            previewLink: "https://raw.githack.com/vjy2080/Assignment/master/03_JAVASCRIPT_BASIC_&_DOM/Module-6/Example_3_Marksheet.html",
        },
        // ... other projects
    ];

    interface Project {
        title: string;
        imageSrc: string;
        gitHubLink: string;
        technologies: string;
        previewLink: string;
    }

    const ProjectCard = ({ project }: { project: Project }) => (
        <div className="my-5 bounce-in-left">
            <div className="w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="relative h-48">
                    <Image
                        src={project.imageSrc}
                        alt={project.title}
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-4">
                        Usage Technology: {project.technologies}
                    </p>
                    <div className="flex items-center gap-4">
                        <Link
                            href={project.gitHubLink}
                            target="_blank"
                            className="bg-yellow-400 text-gray-900 rounded hover:bg-yellow-500 transition-colors"
                        >
                            GitHub
                        </Link>
                        <Link
                            href={project.previewLink}
                            target="_blank"
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                        >
                            Preview
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <section className="py-16 h-screen w-screen flex flex-col gap-8 justify-center items-center">
            <div>
                 <div className="text-4xl text-center mb-12 swing-in-top-fwd">
                My Projects
            </div>
            <div className="text-2xl text-center mb-16 swing-in-top-fwd">
                Projects developed by me during my coding journey
            </div>
            </div>
            <div className="flex justify-center items-center flex-wrap gap-8 px-4">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    );
}
