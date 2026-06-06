import type { Metadata } from "next";
import { Instrument_Sans, Syne } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

// Using local font for Cabinet Grotesk if available, or just fallback to Syne/Sans
// For now, let's treat Syne as our display font for high impact headings
// and Instrument Sans for body.

export const metadata: Metadata = {
  title: "Buzmeteo - Weather-Driven Business Intelligence",
  description: "Turn tomorrow's forecast into today's business decisions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
