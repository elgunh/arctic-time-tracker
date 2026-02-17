import type { Metadata } from "next";
import { Providers } from "./providers";
import { TimerBar } from "@/components/TimerBar";
import { Navigation } from "@/components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Time Tracker",
  description: "Track your time, manage projects, and generate reports.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Providers>
          <TimerBar />
          <Navigation />
          <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
