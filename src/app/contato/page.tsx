import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Contato", description: "Entre em contato com o Desafio 30 Dias." };

export default function Contato() {
  return <main id="conteudo" className="container info-page"><p className="eyebrow">FALE COM A GENTE</p><h1>Contato</h1><p>Quer saber mais sobre o Desafio 30 Dias? Nosso canal de atendimento será divulgado em breve.</p><p>Enquanto isso, confira as respostas às perguntas frequentes e conheça nossa coleção.</p><Link className="button button-primary" href="/#duvidas">Ver perguntas frequentes ↗</Link></main>;
}
