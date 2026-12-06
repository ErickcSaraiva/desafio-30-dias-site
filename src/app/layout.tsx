import type { Metadata } from "next";
import { Footer, Header } from "@/components/store";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Desafio 30 Dias | E-books para sua rotina", template: "%s | Desafio 30 Dias" },
  description: "Conheça os e-books do Desafio 30 Dias e encontre inspiração para sua rotina e sua cozinha.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" data-scroll-behavior="smooth"><body><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header />{children}<Footer /></body></html>;
}
