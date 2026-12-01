import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAYA COIN | Digital Payments & Wallet",
  description: "MAYA COIN platform foundation"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
