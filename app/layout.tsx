import type { Metadata } from "next";
import {
  Chakra_Petch,
  IBM_Plex_Sans_Thai,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  weight: ["500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-chakra-petch",
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  weight: ["400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-ibm-plex-sans-thai",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "NATTHIDA.SITE — Retro Handheld Portfolio",
  description:
    "Retro handheld game-inspired Frontend Developer portfolio by Natthida Kueaprajong.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${chakraPetch.variable} ${ibmPlexSansThai.variable} ${jetbrainsMono.variable} scroll-smooth h-full antialiased`}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="dot-matrix-bg text-deep-navy font-body min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
