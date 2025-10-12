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
        <div className="min-h-screen ml-64">
            <main className="container mx-auto px-8 py-16">
                <div className="relative">
                    {/* Background gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-blue-300 to-yellow-200 opacity-20 rounded-3xl"></div>

                    <div className="relative flex flex-col md:flex-row items-center justify-between p-8">
                        <div className="w-full md:w-1/2 space-y-6">
                            <h2 className="text-5xl font-bold slide-bottom">
                                Hi, My name is <br />
                                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text slide-right-name">
                                    Vijay Prajapati
                                </span>
                            </h2>
                            <p className="text-3xl slide-bottom">I build things for web</p>
                            <button
                                onClick={onButtonClick}
                                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 shake-horizontal"
                            >
                                Download CV
                            </button>
                        </div>
                        <div className="w-full md:w-1/2 flex justify-center slide-right mt-8 md:mt-0">
                            <div className="relative w-[350px] h-[350px] rounded-full bg-gradient-to-br from-pink-500 to-purple-500 p-1">
                                <Image
                                    src="/MainIMG.png"
                                    fill
                                    alt="Vijay Prajapati"
                                    className="rounded-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
