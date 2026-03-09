import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Campus Pro | AI Resume for Students",
  description: "Apple-level AI resume generator for university students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen font-sans antialiased",
          geistSans.variable,
          geistMono.variable
        )}
      >
        <header className="glass-header">
          <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">
                ✨ Campus <span className="text-primary">Pro</span>
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">Dashboard</a>
              <a href="#" className="transition-colors hover:text-foreground">Editor</a>
              <a href="#" className="transition-colors hover:text-foreground">Admin</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-muted-foreground hover:text-foreground">Sign In</button>
              <button className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-[0.98]">
                Get Started
              </button>
            </div>
          </div>
        </header>
        <main className="relative flex min-h-[calc(100vh-4rem)] flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
