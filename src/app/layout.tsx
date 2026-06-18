import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: `${brand.name} | Digital products engineered for sharper launches`,
  description: brand.description,
  openGraph: {
    title: `${brand.name} | Digital product studio`,
    description: brand.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: brand.colors.ink,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
