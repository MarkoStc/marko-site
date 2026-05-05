import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marko Stojanović | AI/ML Researcher",
  description:
    "Personal portfolio of Marko Stojanović, EPFL M.Sc. student working on reinforcement learning, LLMs, robust decision-making, and ML systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}