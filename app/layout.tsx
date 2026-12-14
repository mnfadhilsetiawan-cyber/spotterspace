import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpotterSpace — Global Spotting Community",
  description:
    "Discover, share, and explore spotting photography from around the world."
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
