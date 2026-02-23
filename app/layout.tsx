import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LiveDocs – Real-Time Collaborative Documents",
  description:
    "Collaborate on documents in real time with built-in HD video conferencing. LiveDocs keeps your team connected, productive, and focused.",
  keywords: ["collaboration", "documents", "video conferencing", "real-time", "LiveDocs"],
  openGraph: {
    title: "LiveDocs – Real-Time Collaborative Documents",
    description: "Collaborate on documents with built-in video conferencing",
    type: "website",
  },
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
