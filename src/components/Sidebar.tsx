'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Sidebar() {
    return (
        <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white p-6 flex flex-col justify-between">
            <div>
                {/* Logo/Brand */}
                <div className="mb-12">
                    <div className="bg-yellow-400 rounded-full w-16 h-16 flex items-center justify-center mb-2">
                        <span className="text-black text-2xl font-bold">VP</span>
                    </div>
                    <h1 className="text-xl font-bold text-yellow-400">Vijay&apos;s Portfolio</h1>
                </div>

                {/* Navigation */}
                <nav className="space-y-4">
                    <Link href="/" className="block py-2 hover:text-yellow-400 transition-colors">
                        Home
                    </Link>
                    <Link href="#skills" className="block py-2 hover:text-yellow-400 transition-colors">
                        Skills
                    </Link>
                    <Link href="#projects" className="block py-2 hover:text-yellow-400 transition-colors">
                        Projects
                    </Link>
                    <Link href="#about" className="block py-2 hover:text-yellow-400 transition-colors">
                        About
                    </Link>
                    <Link href="#contact" className="block py-2 hover:text-yellow-400 transition-colors">
                        Contact
                    </Link>
                </nav>
            </div>

            {/* Social Links & Copyright */}
            <div>
                <div className="flex space-x-4 mb-4">
                    <a href="https://github.com/vjy2080" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
                        <i className="bi bi-github text-xl"></i>
                    </a>
                    <a href="https://wa.me/+919998517185" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
                        <i className="bi bi-whatsapp text-xl"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/vijay-prajapati-3922b6237" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
                        <i className="bi bi-linkedin text-xl"></i>
                    </a>
                    <a href="mailto:vjy2080@gmail.com" className="hover:text-yellow-400">
                        <i className="bi bi-envelope text-xl"></i>
                    </a>
                </div>
                <div className="text-sm text-gray-400">
                    © Copyright 2023 All rights reserved.
                </div>
            </div>
        </aside>
    );
}
