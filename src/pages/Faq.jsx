import Accordion from "../components/Accordion.jsx";

// pagina de FAQ: as perguntas vao por props pro Accordion
export default function Faq() {
  const perguntas = [
    {
      titulo: "Qual o prazo de entrega?",
      conteudo:
        "Entregamos em até 2 dias úteis para a capital e de 3 a 5 dias úteis para o interior. Você recebe o código de rastreio por e-mail assim que o pedido é despachado.",
    },
    {
      titulo: "Os grãos vêm moídos?",
      conteudo:
        "Você escolhe! Pode receber em grãos inteiros ou moído para o seu método (espresso, prensa francesa, coador). A moagem é feita na hora do pedido para preservar o frescor.",
    },
    {
      titulo: "Como funciona a assinatura mensal?",
      conteudo:
        "Você escolhe a quantidade e a frequência, e enviamos café fresco todo mês com desconto. Pode pausar ou cancelar quando quiser, sem multa.",
    },
    {
      titulo: "Quais formas de pagamento são aceitas?",
      conteudo:
        "Aceitamos cartão de crédito, Pix e boleto bancário. No cartão, parcelamos em até 3x sem juros.",
    },
    {
      titulo: "Posso trocar ou devolver um produto?",
      conteudo:
        "Sim. Você tem até 7 dias após o recebimento para solicitar a troca ou devolução, conforme o Código de Defesa do Consumidor.",
    },
  ];

  return (
    <>
      <header className="page-header">
        <h1>Perguntas Frequentes</h1>
        <p>Tire suas dúvidas sobre entrega, pagamento e os nossos cafés.</p>
      </header>

      <section className="pagina">
        <div className="container" style={{ maxWidth: 760 }}>
          <Accordion itens={perguntas} />
        </div>
      </section>
    </>
  );
}
