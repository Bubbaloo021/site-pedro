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
    estudoia: {
      cat: "app web · ia + login + pwa",
      titulo: "EstudoIA",
      texto: "App web que transforma o conteúdo de uma aula em resumo, flashcards ou quiz usando o Google Gemini. A chave da IA fica só no servidor, nunca no navegador.",
      itens: [
        "Quiz com nota, explicação de cada resposta e botão para refazer",
        "Login por e-mail com confirmação e \"esqueci minha senha\", e histórico salvo na nuvem (Supabase)",
        "Cada pessoa só vê os próprios estudos (regras de segurança no banco)",
        "Limite de uso por pessoa e fila de modelos reserva quando a IA está ocupada",
        "Cabeçalhos de segurança (CSP) e revisão de segurança sem nenhum erro no Supabase",
        "Instala no celular como app (PWA) e mostra uma página própria sem internet"
      ],
      stack: "next.js · typescript · gemini · supabase · vercel · pwa",
      obs: "No ar em estudoia.vercel.app. Código privado: mostro numa chamada."
    },
    comanda: {
      cat: "sistema web · pedidos + pix + tempo real",
      titulo: "Comanda",
      texto: "Sistema de pedidos para lanchonetes (demonstração com a lanchonete fictícia Brasa & Pão). O cliente abre o cardápio pelo celular, escolhe adicionais, paga no Pix e acompanha o pedido. A cozinha vê tudo chegar ao vivo num quadro, e o dono acompanha as vendas.",
      itens: [
        "Quadro da cozinha em tempo real (novos, em preparo, prontos), com aviso sonoro e comanda para impressora térmica",
        "Pix pelo Mercado Pago com confirmação segura do pagamento (assinatura conferida, aviso repetido não cobra duas vezes)",
        "O preço é sempre recalculado no servidor: mudar o valor pelo navegador não adianta",
        "Relatórios de faturamento, ticket médio, horários de pico e mais vendidos, com exportação para planilha",
        "Entrega por bairro com taxa, pedido mínimo, horário de funcionamento e API documentada",
        "Pronto para entregar: cor do site escolhida no painel e cartaz com QR Code do cardápio para imprimir",
        "108 testes automáticos rodando a cada envio de código, e dados do cliente apagados depois de 90 dias (LGPD)"
      ],
      stack: "python · django · django rest framework · postgresql · docker · github actions",
      obs: "No ar em comanda-q3fo.onrender.com (o painel tem o botão \"Entrar na demonstração\"). Hospedagem grátis: o primeiro acesso pode levar uns 50 segundos. Projeto de demonstração: a lanchonete é fictícia. Código privado: mostro numa chamada."
    },
    diario: {
      cat: "sistema web · saúde + gestão + pwa",
      titulo: "Diário de Cuidado",
      texto: "Sistema para casas de repouso (demonstração com uma casa fictícia). A equipe anota a rotina e os remédios de cada idoso pelo celular, e o dono tem um painel de gestão com tudo que precisa de atenção no dia, pensado a partir da norma da Anvisa para casas de repouso (RDC 502/2021).",
      itens: [
        "Ficha rápida para celular por turno, com \"Salvar e ir para o próximo\", e anotações que não podem ser alteradas nem apagadas",
        "Remédios do dia por horário, com temporizador que vai do verde ao vermelho e botão que pulsa na hora da dose",
        "Estoque de remédios por lote e validade, com baixa automática a cada dose dada",
        "Painel do dono com as pendências do dia: dose atrasada, queda sem notificação, documento vencendo, vacina faltando",
        "Ocorrências com evento sentinela, família avisada e os 6 indicadores da norma calculados sozinhos, prontos para imprimir",
        "Documentos da casa com validade e versões, ficha completa do residente com histórico de alterações",
        "Rotina de cada cuidador com as tarefas do dia, ditado por voz nas anotações e tutorial guiado na primeira vez",
        "Instala no celular como aplicativo (PWA), com perfis de gestor e cuidador e regras de segurança no banco"
      ],
      stack: "next.js · typescript · supabase (postgres) · pwa · vercel",
      obs: "No ar em diario-cuidado.vercel.app. Código privado: mostro numa chamada."
    },
    tempero: {
      cat: "landing page · editável + pixel",
      titulo: "Tempero Digital",
      texto: "Landing page de uma agência de marketing para restaurantes (marca, clientes e números fictícios). O dono troca textos, cases, depoimentos e perguntas num painel em /admin, sem programar, e o site se atualiza sozinho em cerca de um minuto.",
      itens: [
        "Painel de edição (Sveltia CMS): cada \"Salvar\" vira uma versão no GitHub e dá para desfazer qualquer mudança",
        "Se alguém salvar um dado errado (link estranho, WhatsApp com letras), o site antigo continua no ar em vez de quebrar",
        "Formulário de contato com filtro de spam, que guarda de qual anúncio ou rede o visitante veio (UTM)",
        "Meta Pixel e Google Analytics só carregam depois que o visitante aceita os cookies (LGPD)",
        "Lighthouse no celular: 100 em acessibilidade, boas práticas e SEO, e 92 em desempenho",
        "Cabeçalhos de segurança (CSP) e login do painel com acesso só ao repositório do site"
      ],
      stack: "astro · sveltia cms · netlify forms · meta pixel · ga4",
      obs: "No ar em tempero-digital.netlify.app. Projeto de demonstração: a agência é fictícia. Código privado: mostro numa chamada."
    },
    painel: {
      cat: "dashboard · vendas + metas + planilha",
      titulo: "Painel de Vendas",
      texto: "Dashboard de vendas para o dono e o gerente comercial de uma distribuidora (demonstração com a Distribuidora Serra Azul, fictícia). Lê a planilha do Google ou um arquivo do Excel e responde numa tela: quanto vendemos, quem está batendo a meta, como o mês vai fechar e para quais clientes ligar.",
      itens: [
        "Liga direto na planilha do Google (atualiza sozinho a cada 5 minutos) ou abre um CSV do Excel sem enviar nada para servidor",
        "Faturamento, ticket médio, margem e meta comparados com o mesmo período do ano anterior",
        "Projeção de fechamento do mês em andamento, com meta proporcional aos dias já trabalhados",
        "Vendido x meta de cada vendedor e ranking da equipe",
        "Lista de clientes parados há mais de 45 dias, ordenada por quanto compravam, para a equipe ligar",
        "Curva ABC de clientes e produtos, filtros que viram link para compartilhar, exportação para Excel e versão para imprimir",
        "Testes automáticos, proteção contra planilha maliciosa e cabeçalhos de segurança (CSP)"
      ],
      stack: "javascript · chart.js · google planilhas · vercel",
      obs: "No ar em painel-vendas-jet.vercel.app. Dados fictícios. Código privado: mostro numa chamada."
    },
    robo: {
      cat: "produto próprio · automação em python",
      titulo: "Robô (agente) de Vagas",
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
    links: {
      cat: "site de ilustrador · links e encomendas",
      titulo: "Limeira Ilustrador",
      texto: "O meu site de ilustrador, que também serve de página de links para a bio do Instagram. Segue o livro de marca do Osários RPG: papel bege, nanquim, o sol de três pontas e as cores da paleta. Mostra o que eu desenho, os preços com exemplos, os projetos em que trabalhei e as minhas redes.",
      itens: [
        "Cada pacote de preço abre o WhatsApp com a mensagem do pedido já escrita",
        "Projetos com a logo de cada um, levando à página oficial",
        "Mesma estrutura deste portfólio: topo com menu, preços em cards e passos numerados",
        "Ilustrações com o fundo transparente, para a tinta ficar direto no papel",
        "Feito para o celular primeiro, para usar na bio do Instagram"
      ],
      stack: "html · css · javascript · netlify",
      obs: "No ar em links-ilustrador.netlify.app."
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

  // Roleta de cassino: cada rolo gira e para numa letra, da esquerda para a direita.
  const slot = document.querySelector("[data-slot]");
  const alavanca = document.querySelector(".alavanca");
  const SIMBOLOS = ["7", "★", "♦", "♣", "♥", "♠", "$", "◆", "B", "U", "A", "D", "P"];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const letras = slot.dataset.slot.split("");
  let girando = false;

  function montarRolos() {
    slot.replaceChildren(...letras.map((letra) => {
      const rolo = document.createElement("div");
      rolo.className = "reel";
      const faixa = document.createElement("div");
      faixa.className = "faixa-rolo";
      // Antes de girar, o rolo já mostra a letra final (se algo falhar, "BUBBA" continua legível)
      faixa.append(Object.assign(document.createElement("span"), { textContent: letra }));
      rolo.append(faixa);
      rolo.dataset.final = letra;
      return rolo;
    }));
  }

  function girar() {
    if (girando) return;
    girando = true;
    alavanca.classList.add("puxada");
    setTimeout(() => alavanca.classList.remove("puxada"), 350);
    const rolos = [...slot.children];
    let parados = 0;
    rolos.forEach((rolo, i) => {
      const faixa = rolo.firstChild;
      rolo.classList.remove("parou");
      // Uma faixa com símbolos aleatórios terminando na letra certa
      const total = calmo ? 1 : 14 + i * 5;
      const itens = [];
      for (let k = 0; k < total; k++) {
        const s = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)];
        itens.push(Object.assign(document.createElement("span"), { textContent: s, className: /[A-Z0-9]/.test(s) ? "" : "simbolo" }));
      }
      itens.push(Object.assign(document.createElement("span"), { textContent: rolo.dataset.final }));
      faixa.replaceChildren(...itens);
      const altura = faixa.firstChild.getBoundingClientRect().height; // altura de uma casa do rolo
      const fim = () => {
        rolo.classList.add("parou");
        if (++parados === rolos.length) {
          girando = false;
          document.body.classList.add("bubba-ok"); // mostra os triângulos de Osários
        }
      };
      if (calmo || !faixa.animate) {
        faixa.style.transform = `translateY(${-altura * total}px)`;
        fim();
        return;
      }
      const anim = faixa.animate(
        [{ transform: "translateY(0)" }, { transform: `translateY(${-altura * total}px)` }],
        { duration: 1100 + i * 420, easing: "cubic-bezier(.2, .7, .25, 1.06)", fill: "forwards" }
      );
      anim.onfinish = fim;
    });
  }

  montarRolos();
  // Começa a girar logo que a página abre
  setTimeout(girar, 300);
  alavanca.addEventListener("click", girar);
  slot.addEventListener("click", girar); // a roleta também leva de volta ao início (é um link)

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
  document.querySelectorAll(".card, .mini").forEach((card) => {
    card.addEventListener("click", () => abrir(card.dataset.projeto));
  });

  // "Todos os projetos": mostra uma linha e abre o resto no "exibir mais"
  const todos = document.querySelector(".todos");
  const maisBtn = document.querySelector(".btn-mais");
  if (todos && maisBtn) {
    const total = todos.querySelectorAll(".mini").length;
    maisBtn.hidden = total <= 6;
    maisBtn.addEventListener("click", () => {
      const aberto = todos.classList.toggle("aberto");
      maisBtn.setAttribute("aria-expanded", String(aberto));
      maisBtn.textContent = aberto ? "exibir menos ▴" : `exibir mais (${total - 6}) ▾`;
    });
    if (total > 6) maisBtn.textContent = `exibir mais (${total - 6}) ▾`;
  }
  modal.querySelector(".fechar").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
})();
