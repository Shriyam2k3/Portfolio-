import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shriyam-portfolio.vercel.app"),
  title: "Shriyam Rastogi | Full Stack Developer",
  description:
    "Portfolio of Shriyam Rastogi — Final-year Computer Science student at VIT Bhopal University (graduating May 2027), Full Stack Developer seeking Junior Software Engineer and Full Stack roles.",
  keywords: [
    "Shriyam Rastogi",
    "Full Stack Developer",
    "Junior Software Engineer",
    "VIT Bhopal",
    "Next.js",
    "React.js",
    "Node.js",
    "MongoDB",
    "LeetCode",
  ],
  authors: [{ name: "Shriyam Rastogi" }],
  creator: "Shriyam Rastogi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shriyam-portfolio.vercel.app",
    siteName: "Shriyam Rastogi Portfolio",
    title: "Shriyam Rastogi | Full Stack Developer",
    description:
      "Full-stack software engineering projects, 300+ LeetCode DSA problems solved, and technical skills.",
    images: [
      {
        url: "/images/profile.jpeg",
        width: 1024,
        height: 1024,
        alt: "Shriyam Rastogi - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shriyam Rastogi | Full Stack Developer",
    description:
      "Final-year Computer Science student at VIT Bhopal University (May 2027) seeking Junior Software Engineer and Full Stack roles.",
    images: ["/images/profile.jpeg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E1E1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-off-white selection:bg-electric selection:text-off-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
