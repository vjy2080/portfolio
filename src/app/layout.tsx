import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import "@/styles/home.css";
import Sidebar from "@/components/Sidebar";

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
      <body className={`${geist.className} antialiased bg-gray-50 dark:bg-gray-900`}>
        <Sidebar />
        {children}
      </body>
    </html>
  );
}
