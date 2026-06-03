import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "MCG Global — Import from China Made Easy",
  description:
    "MCG Global connects African importers with trusted Chinese suppliers, warehouses, drivers, and logistics services in one digital ecosystem.",
  keywords: [
    "import from china",
    "suppliers",
    "logistics",
    "warehouses",
    "africa trade",
    "MCG Global",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-gray-50 text-primary antialiased`}>
        {children}
      </body>
    </html>
  );
}
