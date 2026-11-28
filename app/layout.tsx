import type { Metadata } from "next";
import { Inter, Stack_Sans_Headline } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const stackSans = Stack_Sans_Headline({
  variable: "--font-stack",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://evtrify.com"),
  openGraph: {
    siteName: "Evtrify",
    type: "website",
    images: [
      {
        url: "/landing/movement.png",
        alt: "Evtrify EV Mobility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/landing/movement.png"],
  },
  title: "Evtrify — The Smart Way To Find EV Services",
  description:
    "Nigeria's first all-in-one ecosystem for the EV revolution. Find charging stations, verified EV technicians, service workshops and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${stackSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
