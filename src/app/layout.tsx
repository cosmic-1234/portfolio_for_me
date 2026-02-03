import type { Metadata } from "next";
import { Inter, Michroma, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const michroma = Michroma({
  weight: "400",
  variable: "--font-michroma",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shrirang Wanikar | Futuristic Portfolio",
  description: "Software Engineer & MBA Candidate. Cyber-Minimalist Portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${michroma.variable} ${orbitron.variable} antialiased bg-obsidian text-white selection:bg-electric-amber selection:text-obsidian overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
