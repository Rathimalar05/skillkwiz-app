import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillKwiz - Verified Skills, Simplified Hiring",
  description:
    "SkillKwiz provides innovative skill assessment solutions for recruitment and employee development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <body className={`${inter.className} overflow-x-hidden antialiased`}>
        <div className="flex min-h-screen flex-col overflow-x-hidden">
          <SiteHeader />
          <main className="flex-grow pt-16 md:pt-[72px]">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
