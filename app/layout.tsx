import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // TODO: update these to your own product before deploying.
  title: "Join the waitlist",
  description: "A minimal Plunk double opt-in demo.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
