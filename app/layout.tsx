import type { Metadata } from "next";
import SectionMotion from "../components/SectionMotion";
import "./globals.css";
import "./school-content.css";

export const metadata: Metadata = {
  title: { default: "Unique Higher Secondary School | Betul", template: "%s | Unique Higher Secondary School" },
  description: "English-medium M.P. State Board education from Nursery to Class 12 in Sadar, Betul, Madhya Pradesh.",
  robots: { index: true, follow: true },
  icons: { icon: "/unique-school-logo.webp", shortcut: "/unique-school-logo.webp", apple: "/unique-school-logo.webp" },
  openGraph: { title: "Unique Higher Secondary School · Sadar, Betul", description: "Uniqueness in Every Mind, Excellence in Every Step", images: [{ url: "/unique-school-logo.webp" }] },
  twitter: { card: "summary_large_image", images: ["/unique-school-logo.webp"] },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><head><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" crossOrigin="anonymous"/></head><body>{children}<SectionMotion /></body></html>;
}
