'use client';
import Image from 'next/image';

export default function About() {
    return (
        <main className="container mx-auto px-4 py-12">
            <div className="text-4xl text-center mb-12 swing-in-top-fwd">
                My Tech Stack
            </div>
            <div className="text-2xl text-center mb-16 swing-in-top-fwd">
                Technologies I've been working with recently
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center tracking-in-contract">
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/html.png" alt="HTML" />
                    <span>HTML</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/css.png" alt="CSS" />
                    <span>CSS</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/javaScript.png" alt="JavaScript" />
                    <span>JAVASCRIPT</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/bootstrap.png" alt="Bootstrap" />
                    <span>BOOTSTRAP</span>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mt-12 tracking-in-contract">
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/react.png" alt="React" />
                    <span>REACT-JS</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/git.png" alt="Git" />
                    <span>GIT</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/github.png" alt="GitHub" />
                    <span>GITHUB</span>
                </div>
                <div className="flex flex-col items-center space-y-2">
                    <Image width={50} height={50} src="/icons/vscode.png" alt="VS Code" />
                    <span>VS-CODE</span>
                </div>
            </div>
        </main>
    );
}
