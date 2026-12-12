import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pelgo",
  description: "ИИ-ассистент для разработчиков",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-[#0a0a0a]">{children}</body>
    </html>
  );
}