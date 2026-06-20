import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESTIEM Events Prototype",
  description: "Events-first my.estiem.org portal prototype",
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
