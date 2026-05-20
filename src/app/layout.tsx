import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Rahiman Basha | Anime Portfolio",
  description: "Software Engineer Portfolio - Full-Stack Developer | Powered by the spirit of anime",
  keywords: ["Software Engineer", "Full-Stack Developer", "React", "Node.js", "Portfolio", "AWS", "Python", "Java"],
  authors: [{ name: "Mohammed Rahiman Basha" }],
  icons: {
    icon: "/images/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/images/lookism-crew.jpg" as="image" />
        <link rel="preload" href="/images/avatar.jpg" as="image" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
