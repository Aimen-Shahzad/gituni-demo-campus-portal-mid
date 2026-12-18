import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";

export const metadata = {
  title: "CampusPortal — Student Portal",
  description: "University student portal for courses, enrollments, grades, and transcripts.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
