import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShieldFlow Gulf",
  description: "Fire Safety. Engineering. Compliance. Simplified.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
