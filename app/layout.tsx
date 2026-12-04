import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Take Off CX · 09.12.26 | Inter",
  description:
    "Take Off CX · Inteligência que transforma experiências · 09 de dezembro de 2026, Espaço Meet. Conteúdo das 14h às 19h e Experience até 23h."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f0eb"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
