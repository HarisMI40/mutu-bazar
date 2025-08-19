import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google'
import "./globals.css";
import { WishlistProvider } from "@/lib/wishlist";
import { Toaster } from "@/components/ui/sonner";
import Providers from "./providers";
import { PromoProvider } from "@/components/promo-context";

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
    default: "Mutu Bazar - Peta Kuliner Bazarmu",
  },
  metadataBase: new URL('https://bazar.smkmutucikampek.sch.id'),
  description: "Temukan Jajanan Incaranmu Sebelum Kehabisan.",
  keywords: ["bazar sekolah", "jajanan sekolah", "smk mutu cikampek", "smks ti muhammadiyah cikampek", "smk ti muhammadiyah cikampek", "bazar", "daftar jajanan", "lokasi stan bazar", "rpl", 'event sekolah', "kuliner siswa", "karya siswa RPL", "Cikampek"],
  authors: [{ name: "RPL-DEV-GEN-9" }],
  creator: "RPL-DEV-GEN-9",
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
    title: "Mutu Bazar - Peta Kuliner Bazarmu",
    description: "Temukan Jajanan Incaranmu Sebelum Kehabisan.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mutu Bazar - Peta Kuliner Bazarmu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mutu Bazar - Peta Kuliner Bazarmu",
    description: "Temukan Jajanan Incaranmu Sebelum Kehabisan.",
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
         <PromoProvider>
        <WishlistProvider>
          {children}
        </WishlistProvider>
        </PromoProvider>
        <Toaster position="bottom-right" />
      </Providers>
      <GoogleAnalytics gaId="G-36K459ZSKR" />
      </body>
    </html>
  );
}
