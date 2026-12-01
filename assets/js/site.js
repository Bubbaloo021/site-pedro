/* site.js — menu do celular, ano do rodapé e janela de detalhes dos projetos. */
(function () {
  "use strict";

  // Detalhes que aparecem ao tocar num card. Para um projeto novo, copie um bloco.
  const PROJETOS = {
    captador: {
      cat: "captação · formulário + planilha + e-mail",
      titulo: "Captador de Contatos",
      texto: "Formulário para qualquer landing page: valida os dados, agradece o visitante, manda o contato para o e-mail do dono e salva cada um numa Planilha Google, sem servidor pago.",
      itens: [
        "Testado de ponta a ponta: o contato enviado pelo site virou linha na planilha e chegou no Gmail",
        "Guarda a página e a origem de cada visitante (anúncio, Instagram, Google…)",
        "Proteção contra robôs de spam e contra fórmulas maliciosas na planilha",
        "5 testes automáticos do código do Google Apps Script"
      ],
      stack: "javascript · google apps script · google sheets · html · css",
      obs: "Este próprio formulário de contato usa o Captador."
    },
    robo: {
      cat: "produto próprio · automação em python",
      titulo: "Robô de Vagas",
      texto: "Um sistema em Python e Django que lê os e-mails de vagas de freelance, filtra pelo meu nicho, deixa um rascunho de proposta pronto num painel e avisa no Discord com o link exato de cada vaga.",
      itens: [
        "Lê o Gmail só para leitura, sem apagar nem mover nada",
        "Separa os e-mails de resumo em uma vaga por linha, cada uma com o link limpo",
        "Painel com os rascunhos para revisar antes de enviar",
        "48 testes automáticos"
      ],
      stack: "python · django · sqlite · imap · discord",
      obs: "Código privado: mostro funcionando numa chamada."
    },
    aurora: {
      cat: "site institucional · vitrine",
      titulo: "Aurora Perfumaria",
      texto: "Site de uma loja de perfumes com apresentação da marca, vitrine de produtos, depoimentos e pedido pelo WhatsApp.",
      itens: [
        "Vitrine que vai de 1 a 4 colunas conforme a tela",
        "Ilustrações em SVG reaproveitáveis, com a cor de cada frasco numa variável",
        "Menu de celular sem nenhuma linha de JavaScript"
      ],
      stack: "html · css · svg",
      obs: "Projeto de demonstração: marca, produtos e preços são fictícios."
    },
    clara: {
      cat: "landing page · conversão",
      titulo: "Clara Menezes Psicologia",
      texto: "Landing page para atendimento psicológico online com uma única chamada para ação, repetida no topo, no meio e no fim da página.",
      itens: [
        "Um só objetivo: levar o visitante a chamar no WhatsApp",
        "Dúvidas frequentes com o elemento nativo do navegador, sem JavaScript",
        "Abordagem mobile first"
      ],
      stack: "html · css",
      obs: "Projeto de demonstração: a profissional e os dados são fictícios."
    }
  };

  // Menu do celular
  const botao = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  botao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
    }
  });

  // Ano do rodapé
  document.querySelector("[data-ano]").textContent = new Date().getFullYear();

  // Janela de detalhes
  const modal = document.querySelector(".modal");
  const campo = (nome) => modal.querySelector(`[data-m="${nome}"]`);
  function abrir(id) {
    const p = PROJETOS[id];
    if (!p) return;
    campo("cat").textContent = p.cat;
    campo("titulo").textContent = p.titulo;
    campo("texto").textContent = p.texto;
    campo("itens").replaceChildren(...p.itens.map((t) => Object.assign(document.createElement("li"), { textContent: t })));
    campo("stack").textContent = p.stack;
    campo("obs").textContent = p.obs || "";
    modal.showModal();
  }
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => abrir(card.dataset.projeto));
  });
  modal.querySelector(".fechar").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
})();
