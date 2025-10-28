import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "P2M Connect | Stranger Chat",
  description:
    "Drop into spontaneous conversations with a dark, polished experience that mirrors the best of social and Apple aesthetics."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
