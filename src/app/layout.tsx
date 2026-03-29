import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jasper Jabiya | Software Engineer & Backend Developer",
  description:
    "Jasper Jabiya is a backend-focused full stack software engineer based in Nairobi, Kenya. Specializing in Java Spring Boot, Python FastAPI/Django, PHP Laravel, React, and payment integrations including M-Pesa and PayPal.",
  keywords: [
    "Jasper Jabiya",
    "Software Engineer",
    "Backend Developer",
    "Full Stack Developer",
    "Java Spring Boot",
    "Python FastAPI",
    "Django",
    "PHP Laravel",
    "React Developer",
    "Nairobi Kenya",
    "M-Pesa Integration",
    "PayPal Integration",
    "Flutter Developer",
    "AI Developer",
    "Web Developer Kenya",
  ],
  authors: [{ name: "Jasper Jabiya", url: "https://github.com/otienojj99" }],
  creator: "Jasper Jabiya",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Jasper Jabiya | Software Engineer & Backend Developer",
    description:
      "Backend-focused full stack developer building scalable APIs, payment integrations, and production-ready applications.",
    siteName: "Jasper Jabiya Portfolio",
    images: [
      {
        url: "https://assets.kiloapps.io/user_e6ddef6c-b0e7-4522-9fb9-35f7ee02e118/14e6ef0d-9530-47e8-bae4-ca537afdd7cc/2f635247-ace1-4a6e-ac26-6d943349ba2a.jpg",
        width: 1200,
        height: 630,
        alt: "Jasper Jabiya - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasper Jabiya | Software Engineer & Backend Developer",
    description:
      "Backend-focused full stack developer building scalable APIs, payment integrations, and production-ready applications.",
    images: [
      "https://assets.kiloapps.io/user_e6ddef6c-b0e7-4522-9fb9-35f7ee02e118/14e6ef0d-9530-47e8-bae4-ca537afdd7cc/2f635247-ace1-4a6e-ac26-6d943349ba2a.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
