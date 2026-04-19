'use client';

import Projects from "@/components/Projects";

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
            <div className="container mx-auto px-4">
                <Projects />
            </div>
        </main>
    );
}