import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { vafle } from "@/lib/fonts";
import { VutProvider } from "@/lib/vut-context";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "VUT Design System",
  description: "Brno University of Technology component registry",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${vafle.variable}`}>
      <body className="antialiased">
        <VutProvider>{children}</VutProvider>
      </body>
    </html>
  );
}
