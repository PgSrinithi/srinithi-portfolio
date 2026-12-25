import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Srinithi P G | Frontend Engineer",
  description:
    "Frontend-focused Full Stack Engineer building fast, accessible React and Next.js experiences, with .NET and Azure expertise.",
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