import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import "@/styles/home.css";
import "@/styles/animations.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MainBg from "@/components/MainBg";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vijay Prajapati - Portfolio",
  description: "Personal portfolio website of Vijay Prajapati",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"
        />
      </head>
      <body className={`${geist.className} antialiased`}>
        <MainBg>
          <Navbar />
          <main className="flex-1 pt-16 pb-20">
            {children}
          </main>
          <Footer />
        </MainBg>
      </body>
    </html>
  );
}
