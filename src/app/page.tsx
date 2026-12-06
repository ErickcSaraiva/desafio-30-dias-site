import Link from "next/link";
import { BookCover, EbookCard } from "@/components/store";
import { ebooks } from "@/lib/ebooks";

const questions = [
  ["O que são os e-books?", "São materiais digitais em formato PDF do Desafio 30 Dias, com ideias e inspiração para sua rotina na cozinha."],
  ["Como faço para comprar?", "Escolha um e-book, acesse a página do produto e clique em Comprar agora. O pagamento é realizado na Greenn."],
  ["Vou receber um produto físico?", "Não. Os e-books são arquivos digitais em formato PDF."],
  ["Como vou acessar meu e-book?", "Após a confirmação do pagamento, siga as instruções de entrega informadas pela Greenn para acessar o PDF."],
  ["Como tiro dúvidas ou solicito reembolso?", "Consulte os canais e as condições informados pela loja e pela Greenn, respeitando a legislação aplicável."],
];

export default function Home() {
  return <main id="conteudo">
    <section className="hero"><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow hero-eyebrow"><span /> BEM-VINDO AO DESAFIO 30 DIAS</p><h1>Uma rotina com mais <em>sabor</em> e inspiração.</h1><p className="hero-description">Pequenas escolhas fazem parte de grandes jornadas. Descubra e-books para transformar suas refeições e trazer novas ideias para o seu dia a dia.</p><div className="hero-actions"><Link className="button button-primary" href="#ebooks">Explore os e-books <span aria-hidden="true">↗</span></Link><Link className="text-link" href="#como-funciona">Saiba como funciona <span aria-hidden="true">↓</span></Link></div><div className="hero-note"><span className="note-icon">✳</span><span>Ideias para sua mesa,<br /><strong>inspiração para seus dias.</strong></span></div></div><div className="hero-visual"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-book hero-book-back"><BookCover ebook={ebooks[0]} /></div><div className="hero-book hero-book-front"><BookCover ebook={ebooks[3]} /></div><div className="hero-stamp">FEITO PARA<br /><strong>o seu dia a dia</strong><span>✳</span></div><p className="hero-caption">BOAS ESCOLHAS COMEÇAM AQUI <span>↗</span></p></div></div></section>
    <section className="intro-strip"><div className="container strip-inner"><p>UMA JORNADA DE CADA VEZ</p><span>✳</span><p>MAIS SABOR À MESA</p><span>✳</span><p>INSPIRAÇÃO PARA A ROTINA</p></div></section>
    <section className="section how-section" id="como-funciona">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">SIMPLES ASSIM</p><h2>Seu próximo passo<br /><em>começa aqui.</em></h2></div>
          <p>Escolha seu e-book e conclua a compra pela Greenn.</p>
        </div>
        <div className="steps">
          <article>
            <span className="step-icon">⌕</span>
            <div><span className="step-number">01 / ESCOLHA</span><h3>Escolha seu e-book</h3><p>Explore os cinco e-books e escolha o material que deseja comprar.</p></div>
          </article>
          <article>
            <span className="step-icon">♡</span>
            <div><span className="step-number">02 / COMPRE</span><h3>Acesse o produto</h3><p>Na página do e-book, clique em Comprar agora.</p></div>
          </article>
          <article>
            <span className="step-icon">✳</span>
            <div><span className="step-number">03 / PAGUE</span><h3>Finalize na Greenn</h3><p>Conclua o pagamento na plataforma Greenn.</p></div>
          </article>
          <article>
            <span className="step-icon">↓</span>
            <div><span className="step-number">04 / ACESSE</span><h3>Acesse o PDF</h3><p>Após a confirmação do pagamento, siga as instruções de entrega da plataforma para acessar o arquivo.</p></div>
          </article>
        </div>
      </div>
    </section>
    <section className="section catalog-section" id="ebooks"><div className="container"><div className="section-heading catalog-heading"><div><p className="eyebrow">A NOSSA COLEÇÃO</p><h2>Escolha sua próxima<br /><em>boa ideia.</em></h2></div><p>Sabores, receitas e planejamento para acompanhar você em diferentes momentos do dia.</p></div><div className="catalog-grid">{ebooks.map((ebook) => <EbookCard key={ebook.slug} ebook={ebook} />)}</div></div></section>
    <section className="manifesto"><div className="container manifesto-inner"><div className="manifesto-symbol">✳</div><div><p className="eyebrow">UM DIA DE CADA VEZ</p><h2>O cuidado começa nas<br /><em>pequenas escolhas.</em></h2><p>O Desafio 30 Dias acredita no poder de uma rotina construída com intenção, sabor e possibilidades. Estamos aqui para inspirar cada passo dessa jornada.</p><Link href="#ebooks" className="light-link">Encontre seu e-book <span aria-hidden="true">↗</span></Link></div></div></section>
    <section className="section faq-section" id="duvidas"><div className="container faq-grid"><div><p className="eyebrow">ESTAMOS AQUI PARA AJUDAR</p><h2>Ficou alguma<br /><em>dúvida?</em></h2><p>Reunimos algumas respostas para ajudar você a conhecer a coleção.</p><Link href="/contato" className="text-link">Ir para contato <span aria-hidden="true">↗</span></Link></div><div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>
  </main>;
}
