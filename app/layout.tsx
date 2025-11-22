import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Image from "next/image";
import bg2 from "@/assets/images/bg2.png";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nithin / Home",
  description: "Checkout my profile!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen overflow-hidden`}
      >
        <div className="fixed inset-0 -z-10">
          <Image
            src={bg2}
            alt="A calm lake reflects snowy mountains as soft pink cherry blossoms drift gently in the spring breeze."
            className="object-cover w-full h-full"
            fill 
          />
          <div className="absolute inset-0 bg-black/40 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.42)_20%,rgba(26,28,37,0.21)_84.41%,rgba(26,28,37,0.24)_100%)]" />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
