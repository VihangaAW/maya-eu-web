import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smart Mirrors supporting healthier lives of Adolescents and Young Adults after cancer",
  description:
    "MAYA empowers Adolescents and Young Adults (AYA) cancer survivors to manage cardiovascular health using the iCARE health hub, smart mirror, and an AI-powered conversational agent.",
  metadataBase: new URL("https://maya-project.local"),
  openGraph: {
    title: "Smart Mirrors supporting healthier lives of Adolescents and Young Adults after cancer",
    description:
      "Empowering AYA cancer survivors to manage cardiovascular health with AI-driven, personalized interventions.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Mirrors supporting healthier lives of Adolescents and Young Adults after cancer",
    description:
      "Empowering AYA cancer survivors to manage cardiovascular health with AI-driven, personalized interventions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
