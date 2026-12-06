import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookCover, BuyButton, EbookCard, ProductHighlights } from "@/components/store";
import { ebooks, formatPrice } from "@/lib/ebooks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ebooks.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ebook = ebooks.find((item) => item.slug === slug);
  return ebook
    ? { title: ebook.title, description: ebook.description }
    : { title: "E-book não encontrado" };
}

async function EbookContent({ params }: Props) {
  const { slug } = await params;
  const ebook = ebooks.find((item) => item.slug === slug);
  if (!ebook) notFound();
  const related = ebooks.filter((item) => item.slug !== slug).slice(0, 3);

  return <>
    <div className="container product-page">
      <Link className="back-link" href="/#ebooks">← Voltar para os e-books</Link>
      <div className="product-grid">
        <div className="product-image"><BookCover ebook={ebook} large /></div>
        <div className="product-info">
          <p className="eyebrow">{ebook.category} &nbsp; / &nbsp; E-BOOK DIGITAL</p>
          <h1>{ebook.title}</h1>
          <p className="product-description">{ebook.description}</p>
          <div className="product-purchase">
            <p className="price-label">Valor do e-book</p>
            <p className="product-price">{formatPrice(ebook.price)}</p>
            <BuyButton ebook={ebook} />
            {!ebook.checkoutUrl && <p className="availability">As compras estarão disponíveis em breve.</p>}
          </div>
        </div>
      </div>
      <ProductHighlights ebook={ebook} />
    </div>
    <section className="section catalog-section">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">CONTINUE EXPLORANDO</p><h2>Mais para <em>descobrir.</em></h2></div>
          <Link className="text-link" href="/#ebooks">Ver todos os e-books ↗</Link>
        </div>
        <div className="catalog-grid related-grid">
          {related.map((item) => <EbookCard key={item.slug} ebook={item} />)}
        </div>
      </div>
    </section>
  </>;
}

export default function EbookPage({ params }: Props) {
  return <main id="conteudo">
    <Suspense fallback={<div className="container product-page product-loading" aria-label="Carregando e-book"><div className="product-grid"><div className="product-image" /><div className="product-loading-info" /></div></div>}>
      <EbookContent params={params} />
    </Suspense>
  </main>;
}
