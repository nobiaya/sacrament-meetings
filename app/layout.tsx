
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sacrament-gatherings.vercel.app"),

  title: {
    default: "Sacrament Planner",
    template: "%s | Sacrament Planner",
  },

  description:
    "Plan, manage, and view sacrament meeting programmes for your ward.",

  openGraph: {
    title: "Sacrament Planner",
    description:
      "Plan, manage, and view sacrament meeting programmes for your ward.",
    siteName: "Sacrament Planner",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${inter.className} flex min-h-screen flex-col bg-gray-50 text-gray-900`}
      >
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
