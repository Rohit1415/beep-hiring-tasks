import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Launchpad — Fresher Job Feed & Entry-Level Roles",
  description:
    "Launchpad helps freshers discover curated, deduplicated entry-level jobs and internships across India and remote locations.",
  openGraph: {
    title: "Launchpad — Fresher Job Feed & Entry-Level Roles",
    description:
      "Launchpad helps freshers discover curated, deduplicated entry-level jobs and internships across India and remote locations.",
    siteName: "Launchpad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
