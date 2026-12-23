import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import { Metadata, Viewport } from "next";
import TransitionLayout from "../components/TransitionLayout";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../styles/globals.css";

export const viewport: Viewport = {
  themeColor: "#09090b",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://z3hn.dev"),
  title: {
    default: "Brandon Cohen | Software Engineer",
    template: "%s | Brandon Cohen",
  },
  description:
    "Portfolio of Brandon Cohen (z3hn), a Senior Software Engineer based in South Florida building full-stack web applications with TypeScript, React, Next.js, and Node.js.",
  authors: [{ name: "Brandon Cohen", url: "https://z3hn.dev" }],
  creator: "Brandon Cohen",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://z3hn.dev",
    siteName: "z3hn.dev",
    title: "Brandon Cohen | Software Engineer",
    description:
      "Senior Software Engineer based in South Florida building full-stack web applications and contributing to open-source.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandon Cohen | Software Engineer",
    description:
      "Senior Software Engineer based in South Florida building full-stack web applications and contributing to open-source.",
  },
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-zinc-950 focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <div className="flex flex-col min-h-screen min-w-0 pb-24 sm:pb-0">
          <Navbar />
          <main id="main-content" className="flex-1">
            <TransitionLayout>{children}</TransitionLayout>
          </main>
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
