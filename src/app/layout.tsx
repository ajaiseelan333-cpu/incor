import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MedFlow AI — Intelligent Clinic Scheduling",
  description:
    "Smart appointment booking, waitlist management, and patient scheduling powered by AI automation. Built for modern healthcare clinics.",
  keywords: [
    "clinic scheduling",
    "appointment booking",
    "healthcare",
    "waitlist management",
    "medical dashboard",
  ],
};

import Providers from "./providers";
import { GlobalInit } from "@/components/GlobalInit";
import { RouteGuard } from "@/components/RouteGuard";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <GlobalInit />
          <RouteGuard>
            {children}
          </RouteGuard>
        </Providers>
      </body>
    </html>
  );
}
