import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Tabs from "../components/Tabs.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import ProdutoCard from "../components/ProdutoCard.jsx";
import { PRODUTOS } from "../data/produtos.js";

// pagina inicial (landing). tem as Abas e a Barra de Progresso
export default function Home() {
  // valores finais das barras do cafe em destaque
  const perfilAlvo = [
    { rotulo: "Intensidade", valor: 90 },
    { rotulo: "Acidez", valor: 45 },
    { rotulo: "Corpo", valor: 75 },
    { rotulo: "Doçura", valor: 60 },
  ];

  // começam em 0 e o useEffect joga pro valor final (anima ao abrir a pagina)
  const [perfil, setPerfil] = useState(perfilAlvo.map((p) => ({ ...p, valor: 0 })));

  useEffect(() => {
    const t = setTimeout(() => setPerfil(perfilAlvo), 250);
    return () => clearTimeout(t);
  }, []);

  // conteudo das abas
  const abas = [
    {
      titulo: "Nossa história",
      conteudo: (
        <p>
          O <strong>Café Aroma</strong> nasceu em 2018 da paixão por um café bem
          tirado. Selecionamos grãos de pequenos produtores e torramos em pequenos
          lotes para garantir frescor e sabor em cada xícara.
        </p>
      ),
    },
    {
      titulo: "O ambiente",
      conteudo: (
        <p>
          Nosso espaço foi pensado para você relaxar: mesas amplas, Wi-Fi gratuito
          e uma trilha sonora aconchegante. Um lugar perfeito para trabalhar,
          estudar ou simplesmente desacelerar com um bom café.
        </p>
      ),
    },
    {
      titulo: "Nossos grãos",
      conteudo: (
        <ul style={{ paddingLeft: "1.2rem" }}>
          <li>100% arábica de origem rastreada</li>
          <li>Torra artesanal em pequenos lotes</li>
          <li>Moagem na hora, do jeito que você preferir</li>
          <li>Opções de assinatura mensal com desconto</li>
        </ul>
      ),
    },
  ];

  // blocos de diferenciais
  const diferenciais = [
    { icone: "🔥", titulo: "Torra artesanal", texto: "Pequenos lotes torrados na medida certa, toda semana." },
    { icone: "🚚", titulo: "Entrega rápida", texto: "Receba café fresquinho em casa em poucos dias." },
    { icone: "🌱", titulo: "Origem rastreada", texto: "Grãos selecionados direto de pequenos produtores." },
    { icone: "🔄", titulo: "Assinatura", texto: "Café novo todo mês, com desconto e sem compromisso." },
  ];

  const maisVendidos = PRODUTOS.slice(0, 3);

  return (
    <>
      {/* hero */}
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Cafés especiais &middot; desde 2018</span>
          <h1>Um café feito com alma</h1>
          <p>
            Grãos selecionados e torrados artesanalmente, entregues fresquinhos
            na sua casa. Descubra o aroma de um café feito com cuidado.
          </p>
          <div className="hero-cta">
            <Link to="/loja" className="btn btn-primario">Ver a loja</Link>
            <Link to="/faq" className="btn btn-contorno">Perguntas frequentes</Link>
          </div>
        </div>
      </section>

      {/* diferenciais */}
      <section className="secao secao-clara">
        <div className="container">
          <div className="features-grid">
            {diferenciais.map((d) => (
              <div className="feature" key={d.titulo}>
                <div className="feature-icone" aria-hidden="true">{d.icone}</div>
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sobre a casa: imagem + Abas */}
      <section className="secao secao-branca">
        <div className="container">
          <div className="split">
            <img className="split-img" src="/img/interior.jpg" alt="Ambiente aconchegante do Café Aroma" />
            <div className="split-conteudo">
              <span className="eyebrow">Conheça a casa</span>
              <h2>Mais que um café, um encontro</h2>
              <Tabs abas={abas} />
            </div>
          </div>
        </div>
      </section>

      {/* cafe em destaque: imagem + Barra de Progresso */}
      <section className="secao secao-clara">
        <div className="container">
          <div className="split invertido">
            <img className="split-img" src="/img/featured.jpg" alt="Xícara de café Bourbon Amarelo" />
            <div className="split-conteudo">
              <span className="eyebrow">Café em destaque</span>
              <h2>Bourbon Amarelo</h2>
              <p className="secao-descricao" style={{ marginBottom: "1.5rem" }}>
                Um clássico brasileiro com notas de chocolate e caramelo. Veja o
                perfil sensorial deste lote:
              </p>
              {perfil.map((atributo) => (
                <ProgressBar key={atributo.rotulo} valor={atributo.valor} rotulo={atributo.rotulo} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* mais vendidos */}
      <section className="secao secao-branca">
        <div className="container">
          <div className="secao-cabecalho">
            <span className="eyebrow">Queridinhos da casa</span>
            <h2 className="secao-titulo">Os mais vendidos</h2>
            <p className="secao-descricao">Comece por aqui se ainda não sabe qual escolher.</p>
          </div>
          <div className="grade-produtos">
            {maisVendidos.map((produto) => (
              <ProdutoCard key={produto.id} produto={produto} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/loja" className="btn btn-primario">Ver todos os produtos</Link>
          </div>
        </div>
      </section>

      {/* chamada pra assinatura */}
      <section className="secao secao-clara">
        <div className="container">
          <div className="cta-band">
            <h2>Assine e receba café fresco todo mês</h2>
            <p>Escolha a quantidade e a frequência. Pause ou cancele quando quiser.</p>
            <Link to="/contato" className="btn btn-claro">Quero assinar</Link>
          </div>
        </div>
      </section>
    </>
  );
}
