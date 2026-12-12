import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Umer Riaz — Software Engineer & Builder",
  description:
    "Interactive developer portfolio of Umer Riaz featuring modern web engineering, systems thinking, and real-world projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="bg-[#07080a] text-zinc-100 font-sans antialiased selection:bg-violet-500/30 selection:text-violet-200 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}