import type { Metadata } from "next";
import { Space_Grotesk, Inter, Caveat } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", weight: ["400","500","600","700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400","500","600"] });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["400","600"] });

export const metadata: Metadata = {
  title: "AuraStap — Made to be worn, not replaced.",
  description: "Handcrafted leather shoes. Repairable soles. Built for decades.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${caveat.variable} antialiased bg-offwhite text-ink font-body`}>
        {children}
      </body>
    </html>
  );
}