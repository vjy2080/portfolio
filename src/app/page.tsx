import About from "@/components/About";
import Home from "@/components/Home";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vijay's Portfolio",
  description: "Personal portfolio of Vijay Prajapati",
};

export default async function Page() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <div className="container mx-auto px-4">
        <Home />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  );
}
