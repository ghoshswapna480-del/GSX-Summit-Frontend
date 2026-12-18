import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Server Component — loads the Inter font and document metadata without client-side behavior.
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const metadata: Metadata = {
  title: "GSX Innovation Summit 2027",
  description: "Ideas in motion. Meet the people shaping what comes next at GSX Innovation Summit 2027.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="light" className={inter.variable}><body>{children}</body></html>;
}
