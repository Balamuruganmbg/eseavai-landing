import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Sevai Pro — Digital Services Simplified",
  description:
    "The all-in-one operating system for E-Sevai & CSC centers. Manage customers, services, applications, wallet & revenue — plus 25+ built-in PDF, image & AI tools.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-inter">{children}</body>
    </html>
  );
}
