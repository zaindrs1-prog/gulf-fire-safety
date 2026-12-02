import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShieldFlow Gulf — Fire Safety & MEP Compliance Platform",
  description: "Fire Safety. Engineering. Compliance. Simplified.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
