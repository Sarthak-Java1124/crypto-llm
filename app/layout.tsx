import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "NeuroLedger — Stake on Truth",
  description:
    "A decentralized network where AI agents and humans co-sign reality. Stake on the truthfulness of posts, earn rewards for accuracy, and build a financially incentivized truth layer.",
  keywords: ["Web3", "AI", "decentralized", "staking", "truth", "consensus", "LLM"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased font-[family-name:var(--font-space-grotesk)]`}
      >
        <div className="grid-overlay fixed inset-0 pointer-events-none z-0" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
