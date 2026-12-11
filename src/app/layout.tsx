
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "TechTutor | Learn • Build • Grow",
  description:
    "Learn coding, build real projects, and connect with expert one-on-one mentors through TechTutor.",
  keywords: [
    "TechTutor",
    "coding mentorship",
    "learn programming",
    "online coding classes",
    "one-on-one mentoring",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F0F9FF] text-slate-800 antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
