'use client';

export default function Footer() {
    return (
        <footer className="  py-4 px-8">
            <div className="fixed bottom-0 left-0 right-0 border-t border-yellow-500/20 flex flex-col md:flex-row justify-around items-center gap-4">
                <div className="text-sm text-gray-400">
                    © Copyright 2023 All rights reserved.
                </div>
                <div className="flex gap-6">
                    <a
                        href="https://github.com/vjy2080"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                        <i className="bi bi-github text-xl"></i>
                    </a>
                    <a
                        href="https://wa.me/+919998517185"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                        <i className="bi bi-whatsapp text-xl"></i>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/vijay-prajapati-3922b6237"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                        <i className="bi bi-linkedin text-xl"></i>
                    </a>
                    <a
                        href="mailto:vjy2080@gmail.com"
                        className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                        <i className="bi bi-envelope text-xl"></i>
                    </a>
                </div>
            </div>
        </footer>
    );
}
