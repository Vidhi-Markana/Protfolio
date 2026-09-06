import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Er. Vidhi Markana | Full Stack & AI Developer | Portfolio",
  description:
    "Explore the portfolio of Er. Vidhi Markana — Full Stack Engineer & Creative Technologist specializing in React, Next.js, Python, IoT, Machine Learning, and interactive 3D web applications.",
  keywords: [
    "Vidhi Markana",
    "Full Stack Developer",
    "Creative Technologist",
    "Portfolio",
    "Next.js",
    "React Developer",
    "Python Developer",
    "IoT Developer",
    "AI ML Engineer",
    "Three.js Developer"
  ],
  authors: [{ name: "Er. Vidhi Markana", url: "https://github.com/Vidhi-Markana" }],
  creator: "Er. Vidhi Markana",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vidhimarkana.dev",
    title: "Er. Vidhi Markana | Full Stack & AI Developer Portfolio",
    description:
      "Interactive 3D portfolio featuring IoT solutions, Full-Stack applications, and AI Emotion Recognition pipelines by Er. Vidhi Markana.",
    siteName: "Vidhi Markana Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Er. Vidhi Markana | Portfolio",
    description:
      "Full Stack Engineer & Creative Technologist. Explore interactive projects, live demos, and telemetry.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-neutral-800 selection:text-white">
        {children}
      </body>
    </html>
  );
}
