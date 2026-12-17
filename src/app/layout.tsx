import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import Nav from "@/components/Nav";
import SiteEffects from "@/components/SiteEffects";
import FooterSection from "@/components/sections/FooterSection";
import { profile } from "@/lib/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className={GeistSans.className}>
        <SiteEffects />
        <Nav />
        <main>{children}</main>
        <FooterSection />
      </body>
    </html>
  );
}
