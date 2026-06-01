import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'CryptoWave | Unlock the Future of Digital Finance',
  description: 'Experience secure, swift, and smart digital asset management with CryptoWave. Your gateway to the decentralized world of cryptocurrency.',
  keywords: ["crypto, cryptocurrency, blockchain, trading, digital assets, finance, secure, platform, web3"],
  openGraph: {
    "title": "CryptoWave | Unlock the Future of Digital Finance",
    "description": "Experience secure, swift, and smart digital asset management with CryptoWave. Your gateway to the decentralized world of cryptocurrency.",
    "url": "https://www.cryptowave.com",
    "siteName": "CryptoWave",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/cybersecurity-threats-map-with-real-time-pulse-visualization_23-2152001128.jpg",
        "alt": "Futuristic crypto dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "CryptoWave | Unlock the Future of Digital Finance",
    "description": "Experience secure, swift, and smart digital asset management with CryptoWave. Your gateway to the decentralized world of cryptocurrency.",
    "images": [
      "http://img.b2bpic.net/free-photo/cybersecurity-threats-map-with-real-time-pulse-visualization_23-2152001128.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
