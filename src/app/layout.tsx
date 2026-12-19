import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { preconnect } from "react-dom";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Developer",
  description: "Professional Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preconnect("https://prod.spline.design", { crossOrigin: "anonymous" });

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-base-900 text-base-100 font-sans">
        {children}
      </body>
    </html>
  );
}
