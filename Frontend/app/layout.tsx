
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  title: "AI Startup Simulator",
  description: "Generate business plans, technical architecture, MVP roadmaps, and startup insights powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        {/* Noupe AI Chatbot Integration */}
        <Script
          id="noupe-chatbot"
          src="https://www.noupe.com/embed/01a254d0c1e8700082128d46b5e3912714e9.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
