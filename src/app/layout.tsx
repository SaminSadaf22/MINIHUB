import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiniHub",
  description: "Lightweight GitHub-style MVP for repos, uploads, and history.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 min-h-screen antialiased">{children}</body>
    </html>
  );
}
