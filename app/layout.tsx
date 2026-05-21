import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ForgeMind • Self-Evolving Autonomous Software Platform",
  description: "The embedded agent that owns planning, building, testing, deployment, and continuous self-improvement of production applications — 24/7.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full bg-[#0A0A0F] text-slate-200">
        {children}
      </body>
    </html>
  );
}
