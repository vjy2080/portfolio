'use client';

import Contact from "@/components/Contact";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
            <div className="container mx-auto px-4">
                <Contact />
            </div>
        </main>
    );
}