import Link from "next/link";
import Image from "next/image";
import { type Ebook, formatPrice } from "@/lib/ebooks";

export function Logo() {
  return <Link href="/" className="logo" aria-label="Desafio 30 Dias, página inicial"><span className="logo-mark">30<span>dias</span></span><span className="logo-name">DESAFIO<br /><strong>30 DIAS</strong></span></Link>;
}

export function Header() {
  return <header className="site-header"><div className="container header-inner"><Logo /><nav aria-label="Navegação principal"><Link href="/#como-funciona">Como funciona</Link><Link href="/#ebooks">E-books</Link><Link href="/#duvidas">Dúvidas</Link></nav><Link className="header-cta" href="/#ebooks">Conheça os e-books <span aria-hidden="true">↗</span></Link></div></header>;
}

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-main"><div><Logo /><p>Inspiração para cuidar de você,<br />um dia de cada vez.</p></div><div className="footer-links"><div><strong>Explore</strong><Link href="/#como-funciona">Como funciona</Link><Link href="/#ebooks">E-books</Link><Link href="/#duvidas">Perguntas frequentes</Link></div><div><strong>Informações</strong><Link href="/contato">Contato</Link><Link href="/politicas/privacidade">Privacidade</Link><Link href="/politicas/termos">Termos de uso</Link></div></div></div><div className="footer-bottom"><span>© Desafio 30 Dias</span><span>Feito para acompanhar sua jornada.</span></div></div></footer>;
}

export function BookCover({ ebook, large = false }: { ebook: Ebook; large?: boolean }) {
  if (ebook.coverImage) {
    return <Image className={`book-cover-image ${large ? "book-cover-image-large" : ""}`} src={ebook.coverImage} alt="" width={1100} height={1561} sizes={large ? "(max-width: 560px) 70vw, 280px" : "(max-width: 560px) 155px, 205px"} />;
  }

  return <div className={`book-cover cover-${ebook.color} ${large ? "book-cover-large" : ""}`} aria-hidden="true"><div className="cover-top">DESAFIO <strong>30 DIAS</strong><span>COLEÇÃO DIGITAL</span></div><div className="cover-title">{ebook.shortTitle}<small>{ebook.category}</small></div><div className="cover-art"><span>✳</span><span>✳</span><span>✳</span></div><div className="cover-bottom">SABOR &nbsp; • &nbsp; ROTINA &nbsp; • &nbsp; INSPIRAÇÃO</div></div>;
}

export function BuyButton({ ebook }: { ebook: Ebook }) {
  return ebook.checkoutUrl ? <a className="button button-primary buy-button" href={ebook.checkoutUrl}>Comprar agora <span aria-hidden="true">↗</span></a> : <button className="button button-disabled buy-button" disabled>Em breve</button>;
}

export function ProductHighlights({ ebook }: { ebook: Ebook }) {
  return <section className="product-highlights" aria-label="Detalhes do e-book">
    <div className="product-highlight-block"><p className="eyebrow">PARA SUA ROTINA</p><h2>Por que explorar este e-book</h2><ul>{ebook.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul></div>
    <div className="product-highlight-block"><p className="eyebrow">O MATERIAL</p><h2>Conteúdo incluído</h2><ul>{ebook.included.map((item) => <li key={item}>{item}</li>)}</ul></div>
  </section>;
}

export function EbookCard({ ebook }: { ebook: Ebook }) {
  return <article className="ebook-card"><Link href={`/ebooks/${ebook.slug}`} className="card-image" aria-label={`Conhecer ${ebook.title}`}><BookCover ebook={ebook} /></Link><div className="card-content"><p className="eyebrow">{ebook.category}</p><h3><Link href={`/ebooks/${ebook.slug}`}>{ebook.title}</Link></h3><div className="card-bottom"><div><span className="price-label">E-book digital</span><strong>{formatPrice(ebook.price)}</strong></div><Link href={`/ebooks/${ebook.slug}`} className="round-link" aria-label={`Ver detalhes de ${ebook.title}`}>↗</Link></div></div></article>;
}
