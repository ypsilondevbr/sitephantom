import type { Metadata } from "next";
import { Inter, Syncopate } from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/config/brand";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-syncopate",
  display: "swap",
});

export const viewport = {
  themeColor: brandConfig.seo.themeColor,
};

export const metadata: Metadata = {
  title: brandConfig.seo.title,
  description: brandConfig.seo.description,
  openGraph: {
    title: brandConfig.seo.title,
    description: brandConfig.seo.description,
    siteName: brandConfig.name,
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: brandConfig.seo.title,
    description: brandConfig.seo.description,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${syncopate.variable}`}>
      <body className="antialiased bg-background-main text-text-primary font-inter">
        {children}
      </body>
    </html>
  );
}
