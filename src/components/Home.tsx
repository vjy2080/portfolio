'use client';
import Image from 'next/image';

export default function Home() {
    const onButtonClick = () => {
        const pdfUrl = "CV.pdf";
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = "Vijay's Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="h-screen w-screen flex items-center">
           <div className='w-32'/>
            <main className="w-full ">
                <div className="w-full">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        {/* Left content */}
                        <div className="w-full  md:w-1/2 space-y-8 animate-slide-in-left">
                            <div className="inline-block">
                                <span className="text-yellow-500 text-lg font-medium bg-yellow-500/10 px-4 py-2 rounded-full">
                                    Web Developer
                                </span>
                            </div>
                            <div className="space-y-4">
                                <h1 className="text-6xl font-bold leading-tight">
                                    Hi, I&apos;m {' '}
                                    <span className="gradient-text">
                                        Vijay Prajapati
                                    </span>
                                </h1>
                                <p className="text-2xl text-gray-400 max-w-lg">
                                    I craft responsive websites where technology meets creativity
                                </p>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    onClick={onButtonClick}
                                    className="group px-8 py-4 bg-yellow-500 text-black font-semibold rounded-xl hover-lift hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] transition-all duration-300"
                                >
                                    Download CV
                                    <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
                                </button>
                                <a
                                    href="/contact"
                                    className="group px-8 py-4 border-2 border-yellow-500/20 hover:border-yellow-500 text-yellow-500 font-semibold rounded-xl hover-lift transition-all duration-300"
                                >
                                    Let&apos;s Talk
                                    <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
                                </a>
                            </div>
                        </div>

                        {/* Right content */}
                        <div className="w-full md:w-1/2 flex justify-center animate-slideInRight">
                            <div className="relative">
                                {/* Decorative elements */}
                                <div className="absolute inset-0 bg-yellow-500/20 rounded-3xl blur-3xl animate-pulse"></div>

                                {/* Image container */}
                                <div className="relative w-[300px] h-[400px] rounded-3xl overflow-hidden border border-yellow-500/20 animate-glow">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>
                                    <Image
                                        src="/Vijay_Office.png"
                                        fill
                                        alt="Vijay Prajapati"
                                        className="object-cover"
                                        priority
                                    />
                                </div>

                                {/* Tech stack bubbles */}
                                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                                    {['react', 'javascript', 'html', 'css'].map((tech, index) => (
                                        <div
                                            key={tech}
                                            className={`w-12 h-12 rounded-full bg-[#0A0A0A] border border-yellow-500/20 flex items-center justify-center hover-scale animate-fadeIn`}
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            <Image
                                                src={`/icons/${tech}.png`}
                                                width={24}
                                                height={24}
                                                alt={tech}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
