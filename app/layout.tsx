// This is the root layout component for your Next.js app.
// Learn more: https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts#root-layout-required
import { IBM_Plex_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";
import type { Metadata } from "next";
import Head from "next/head";

const fontHeading = IBM_Plex_Mono({
  weight: "500",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
});

const fontBody = IBM_Plex_Mono({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Joaquín de la Iglesia",
  description: "Joaquín de la Iglesia's developer portfolio",
  keywords: ["Joaquín de la Iglesia", "developer portfolio"],
};

export default function Layout({ children }: any) {
  return (
    <html lang="en" translate="no">
      <body
        className={cn("antialiased", fontHeading.variable, fontBody.variable)}
      >
        {children}
      </body>
    </html>
  );
}
