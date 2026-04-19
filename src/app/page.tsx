'use client';

import Home from "@/components/Home";
import { Metadata } from "next";

export default function Page() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4">
        <Home />
      </div>
    </main>
  );
}
