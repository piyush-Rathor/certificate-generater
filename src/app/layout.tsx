import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// ClientProviders moved to template.tsx for proper SSR/client boundary
import { APP_NAME, APP_DESCRIPTION } from "@/constants";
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
  title: `${APP_NAME} - Free Online Certificate Maker & Generator`,
  description: "Create professional digital certificates instantly. Free certificate generator for schools, colleges, companies & events. Customizable templates with PDF & image download.",
  keywords: "certificate generator, digital certificates, certificate maker, online certificates, free certificate template, certificate design",
  robots: "index, follow",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: `${APP_NAME} - Create Professional Certificates in Minutes`,
    description: "Generate beautiful, customizable certificates for your team, students, or event participants. No design skills needed!",
    type: "website",
    url: "https://certificate-generator.com",
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} - Online Certificate Generator`,
    description: "Create professional digital certificates instantly.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-white">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white overflow-x-hidden`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
