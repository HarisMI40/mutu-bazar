import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google'
import "./globals.css";
import { WishlistProvider } from "@/lib/wishlist";
import { Toaster } from "@/components/ui/sonner";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: {
    template: "%s | Mutu Bazar",
    default: "Mutu Bazar - Discover Snacks from 12th Grade Stands",
  },
  metadataBase: new URL('https://bazar.smkmutucikampek.sch.id'),
  description: "Browse and discover delicious snacks offered by 12th-grade stands. A marketplace for students from 10th to 12th grade to explore and purchase quality food items.",
  keywords: ["snacks", "food", "school", "marketplace", "12th grade", "stands", "students"],
  authors: [{ name: "Mutu Bazar Team" }],
  creator: "Mutu Bazar",
  publisher: "Mutu Bazar",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://bazar.smkmutucikampek.sch.id",
    siteName: "Mutu Bazar",
    title: "Mutu Bazar - Discover Snacks from 12th Grade Stands",
    description: "Browse and discover delicious snacks offered by 12th-grade stands. A marketplace for students from 10th to 12th grade to explore and purchase quality food items.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mutu Bazar - Student Marketplace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mutu Bazar - Discover Snacks from 12th Grade Stands",
    description: "Browse and discover delicious snacks offered by 12th-grade stands. A marketplace for students from 10th to 12th grade to explore and purchase quality food items.",
    images: ["/og-image.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <Providers>
        <WishlistProvider>
          {children}
        </WishlistProvider>
        <Toaster position="bottom-right" />
      </Providers>
      <GoogleAnalytics gaId="G-36K459ZSKR" />
      </body>
    </html>
  );
}
