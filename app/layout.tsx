import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SolSnippets — Stop Rewriting Boilerplate. Start Building.",
  description:
    "Open-source library of 50+ battle-tested Solana code snippets for Rust & TypeScript. Free forever.",
  metadataBase: new URL("https://solsnippets.dev"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "SolSnippets",
    description:
      "50+ Solana code snippets to speed up development. VS Code integration.",
    url: "https://solsnippets.dev",
    siteName: "SolSnippets",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "SolSnippets" },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SolSnippets",
    description:
      "50+ Solana code snippets (Rust & TypeScript). Free forever.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased bg-[#0F0F23] text-white`}
      >
        <a href="#main-content" className="skip-link fixed left-4 top-4 z-50 -translate-y-16 rounded-md bg-white/10 px-3 py-2 text-sm text-white focus:translate-y-0">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
