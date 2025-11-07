import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desafio Costas Sem Dor | YogaFitness",
  description:
    "Participe do Desafio Costas Sem Dor: aulas r?pidas, seguras e eficazes para aliviar dores nas costas em poucos dias.",
  openGraph: {
    title: "Desafio Costas Sem Dor | YogaFitness",
    description:
      "Aulas r?pidas e seguras para aliviar dores nas costas. Inscreva-se agora!",
    url: "https://agentic-56af193d.vercel.app",
    siteName: "YogaFitness",
    locale: "pt_BR",
    type: "website",
  },
  metadataBase: new URL("https://agentic-56af193d.vercel.app"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
