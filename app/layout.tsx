import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zeyhel Danışmanlık — Depo Optimizasyonu & Lojistik Çözümler",
  description: "Depo optimizasyonu, talep tahminlemesi ve lojistik danışmanlık hizmetleri. Zeyhel Danışmanlık ile operasyonlarınızı verimli hale getirin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
