'use client';
import '@/styles/animations.css';
import { ReactNode } from 'react';

interface MainBgProps {
    children: ReactNode;
}

export default function MainBg({ children }: MainBgProps) {
    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white relative overflow-hidden">
            {/* Gradient orbs in the background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[100px] animate-pulse delay-300"></div>
            </div>

            {/* Grid pattern overlay */}
            <div className="fixed inset-0 bg-[url('/grid.svg')] bg-repeat opacity-[0.02] pointer-events-none"></div>

            <div className="flex relative z-10">
                {children}
            </div>
        </div>
    );
}
