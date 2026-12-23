import { Inter } from "next/font/google";
import Navbar from "../components/Navbar";
import { Metadata } from "next";
import TransitionLayout from "../components/TransitionLayout";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "z3hn.dev",
  description: "This is my portfolio",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <div className="flex flex-col min-h-screen min-w-0 pb-24 sm:pb-0">
          <Navbar />
          <TransitionLayout>{children}</TransitionLayout>
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
