/* site.js: idioma (português ou inglês), menu do celular, ano do rodapé e janela de detalhes dos projetos. */
(function () {
  "use strict";

  // Detalhes que aparecem ao tocar num card. Para um projeto novo, copie um bloco.
  const PROJETOS = {
    captador: {
      cat: "captação · formulário + planilha + e-mail",
      titulo: "Captador de Contatos",
      texto: "Formulário de contato que pode ser colocado em qualquer site. Cada pessoa que preenche vira uma linha numa planilha do Google e um aviso no e-mail do dono, sem mensalidade e sem servidor para manter.",
      itens: [
        "Confere os dados antes de enviar (e-mail válido, telefone com DDD) e agradece o visitante na hora",
        "Mostra de onde veio cada contato: anúncio, Instagram, Google ou outra página",
        "Bloqueia robôs de spam e protege a planilha contra conteúdo malicioso",
        "Testado de ponta a ponta: o contato enviado pelo site chegou na planilha e no e-mail"
      ],
      stack: "javascript · google apps script · google sheets · html · css",
      obs: "Demonstração no ar em lead-capture-demo-one.vercel.app. O formulário de contato deste site também usa o Captador."
    },
    agenda: {
      cat: "sistema web · agendamento + painel",
      titulo: "Agenda Online",
      texto: "Sistema de agendamento para barbearias, salões e consultórios. O cliente escolhe o serviço, o profissional e um horário livre pelo celular, sem ligar nem esperar resposta. A equipe acompanha tudo num painel. Demonstração com a barbearia fictícia Ipê Roxo.",
      itens: [
        "Só aparecem horários realmente livres: respeita o expediente de cada profissional, a duração do serviço, o almoço, as folgas e os bloqueios",
        "Dois clientes nunca ficam com o mesmo horário: o próprio banco de dados recusa, testado com 10 pedidos ao mesmo tempo",
        "O cliente recebe um link para ver, remarcar ou cancelar sem criar conta, e salva o horário no Google Agenda ou no celular",
        "Painel com a agenda do dia em colunas por profissional, marcação de atendido ou falta, encaixe e bloqueio de horário",
        "Lembrete pelo WhatsApp com a mensagem pronta, em um toque",
        "Números do negócio: clientes do dia, faturamento da semana, taxa de faltas e quanto veio pelo site",
        "Histórico de cada cliente e exportação para planilha",
        "O dono muda serviços, preços, duração e o horário de cada profissional sem programador",
        "Pronto para uso de verdade: painel com senha, banco Postgres, limites contra robôs e dados antigos apagados sozinhos (LGPD); 52 testes automáticos"
      ],
      stack: "next.js · react · typescript · postgresql · vercel",
      obs: "No ar em agenda-online-sage.vercel.app (dá para agendar como cliente e abrir o painel da equipe). Código privado: apresento numa chamada."
    },
    atendente: {
      cat: "chatbot · ia + whatsapp",
      titulo: "Atendente com IA para WhatsApp",
      texto: "Assistente virtual que atende os clientes de uma loja pelo WhatsApp: responde na hora, a qualquer horário, com as informações que a própria loja escreveu, consulta pedidos e passa a conversa para uma pessoa da equipe quando precisa. Demonstração com a loja fictícia Varanda Moda.",
      itens: [
        "Responde horário, frete, trocas, pagamento, tamanhos e preços, sem inventar: o que não sabe vai para a equipe",
        "Consulta o pedido pelo número e devolve a situação, o código de rastreio e a previsão de entrega",
        "Passa para uma pessoa quando o cliente pede atendente ou reclama, e fora do expediente avisa quando a equipe volta",
        "Painel da loja com as conversas, quanto foi resolvido sem ajuda e resposta como atendente (a IA fica quieta enquanto a equipe atende)",
        "O dono muda o que a assistente sabe num campo de texto, sem programador",
        "Ligação pronta com a API oficial do WhatsApp (Meta), sem aplicativo pirata e sem risco de bloqueio do número",
        "Quem escreve em partes recebe uma resposta só, sem repetição nem fora de ordem",
        "Pronto para loja de verdade: painel com senha, conversas guardadas em banco Postgres, resposta da equipe saindo pelo WhatsApp e conversas antigas apagadas sozinhas (LGPD)",
        "Se a IA ficar fora do ar, continua respondendo pelas informações da loja"
      ],
      stack: "next.js · typescript · gemini · postgres · whatsapp cloud api · vercel",
      obs: "No ar em atendente-whatsapp-tau.vercel.app (dá para conversar como cliente e abrir o painel da loja). Código privado: apresento numa chamada."
    },
    estudoia: {
      cat: "app web · ia + login + pwa",
      titulo: "EstudoIA",
      texto: "Aplicativo de estudos com inteligência artificial. O aluno cola o conteúdo de uma aula e recebe, em segundos, um resumo, cartões de revisão ou um quiz com nota, gerados pelo Gemini, a IA do Google.",
      itens: [
        "Quiz com nota, explicação de cada resposta e opção de refazer",
        "Conta com login, recuperação de senha e histórico de estudos guardado na nuvem",
        "Cada pessoa vê apenas os próprios estudos",
        "Limite de uso por pessoa, para controlar o custo da IA",
        "A chave da IA fica protegida no servidor e nunca aparece para o usuário",
        "Pode ser instalado no celular como um aplicativo"
      ],
      stack: "next.js · typescript · gemini · supabase · vercel · pwa",
      obs: "No ar em estudoia.vercel.app. Código privado: apresento numa chamada."
    },
    comanda: {
      cat: "sistema web · pedidos + pix + tempo real",
      titulo: "Comanda",
      texto: "Sistema de pedidos para lanchonetes. O cliente abre o cardápio pelo celular, monta o pedido, paga no Pix e acompanha o preparo. A cozinha recebe tudo na hora num quadro, e o dono acompanha as vendas num painel. Demonstração com a lanchonete fictícia Brasa & Pão.",
      itens: [
        "Quadro da cozinha atualizado ao vivo (novos, em preparo, prontos), com aviso sonoro e impressão da comanda",
        "Pagamento por Pix pelo Mercado Pago, com confirmação automática e sem cobrança em dobro",
        "O preço é sempre conferido pelo sistema, então ninguém consegue alterar o valor do pedido",
        "Relatórios de faturamento, ticket médio, horários de pico e produtos mais vendidos, com exportação para planilha",
        "Taxa de entrega por bairro, pedido mínimo e horário de funcionamento",
        "Pronto para cada lanchonete: cor do site escolhida no painel e cartaz com QR Code do cardápio para imprimir",
        "108 testes automáticos e dados dos clientes apagados após 90 dias, como pede a LGPD"
      ],
      stack: "python · django · django rest framework · postgresql · docker · github actions",
      obs: "No ar em comanda-q3fo.onrender.com (o painel tem o botão \"Entrar na demonstração\"). Por ser hospedagem gratuita, o primeiro acesso pode levar cerca de 50 segundos. Código privado: apresento numa chamada."
    },
    diario: {
      cat: "sistema web · saúde + gestão + pwa",
      titulo: "Diário de Cuidado",
      texto: "Sistema para casas de repouso. A equipe registra pelo celular a rotina, os remédios e os sinais vitais de cada idoso, a gestão vê num painel tudo que precisa de atenção no dia e a família acompanha por um link pessoal. Pensado a partir da norma da Anvisa para casas de repouso (RDC 502/2021). Demonstração com uma casa fictícia.",
      itens: [
        "Ficha rápida por turno, feita para o celular, e registros que não podem ser alterados nem apagados",
        "Remédios do dia por horário, com alerta visual quando a dose está chegando ou atrasada",
        "Estoque de remédios por lote e validade, com baixa automática a cada dose",
        "Painel da gestão com as pendências do dia: dose atrasada, queda sem registro, documento vencendo, vacina faltando",
        "Escalas de risco de queda e de escara (Morse e Braden) e o Índice de Katz, com a pontuação calculada pelo próprio banco",
        "Sinais vitais em gráficos de 30 dias (pressão, glicemia, saturação, peso) com alerta quando algo sai da faixa",
        "Passagem de plantão montada sozinha, com registro de quem leu e assumiu o turno",
        "Link pessoal para a família acompanhar o dia a dia sem senha, com validade e registro de cada acesso (LGPD)",
        "Ocorrências com aviso à família e os 6 indicadores da norma calculados automaticamente, prontos para imprimir",
        "Documentos da casa com validade e ficha completa de cada residente, com histórico de alterações",
        "Tarefas do dia para cada cuidador, ditado por voz nas anotações e tutorial guiado no primeiro acesso",
        "Pode ser instalado no celular como um aplicativo, com acesso separado para gestão e cuidadores"
      ],
      stack: "next.js · typescript · supabase (postgres) · pwa · vercel",
      obs: "No ar em diario-cuidado.vercel.app. Código privado: apresento numa chamada."
    },
    tempero: {
      cat: "landing page · editável + pixel",
      titulo: "Tempero Digital",
      texto: "Site de uma agência de marketing para restaurantes que o próprio dono atualiza sozinho. Textos, cases, depoimentos e perguntas frequentes são trocados num painel simples, sem programar, e o site se atualiza em cerca de um minuto. Marca, clientes e números fictícios.",
      itens: [
        "Painel de edição fácil, com histórico: qualquer mudança pode ser desfeita",
        "Se alguém salvar uma informação errada, o site continua no ar com a versão anterior",
        "Formulário de contato com filtro de spam, que mostra de qual anúncio ou rede veio cada contato",
        "Meta Pixel e Google Analytics só começam a medir depois que o visitante aceita os cookies (LGPD)",
        "Nota máxima no Google em acessibilidade, boas práticas e SEO, e 92 em velocidade no celular",
        "Acesso ao painel protegido e limitado ao próprio site"
      ],
      stack: "astro · sveltia cms · netlify forms · meta pixel · ga4",
      obs: "No ar em tempero-digital.netlify.app. Código privado: apresento numa chamada."
    },
    painel: {
      cat: "dashboard · vendas + metas + planilha",
      titulo: "Painel de Vendas",
      texto: "Painel de vendas para o dono e o gerente comercial. Lê a planilha da empresa (Google Planilhas ou Excel) e responde numa só tela: quanto vendemos, quem está batendo a meta, como o mês deve fechar e para quais clientes ligar. Demonstração com a distribuidora fictícia Serra Azul.",
      itens: [
        "Conecta direto na planilha do Google e se atualiza sozinho a cada 5 minutos, ou abre um arquivo do Excel",
        "Faturamento, ticket médio, margem e meta, comparados com o mesmo período do ano anterior",
        "Previsão de como o mês vai fechar, com a meta proporcional aos dias já trabalhados",
        "Vendas de cada vendedor contra a meta e ranking da equipe",
        "Lista de clientes que pararam de comprar há mais de 45 dias, dos maiores para os menores, para a equipe ligar",
        "Clientes e produtos que mais pesam no faturamento (curva ABC), filtros que viram link para compartilhar, exportação para Excel e versão para imprimir",
        "Os arquivos abertos no computador não saem do navegador"
      ],
      stack: "javascript · chart.js · google planilhas · vercel",
      obs: "No ar em painel-vendas-jet.vercel.app. Código privado: apresento numa chamada."
    },
    faisca: {
      cat: "wordpress · elementor + pré-matrícula",
      titulo: "Faísca Cursos",
      texto: "Site de uma página para escola de cursos, feito em WordPress com Elementor. O aluno faz a pré-matrícula em menos de um minuto, a inscrição fica guardada no painel do WordPress e o WhatsApp da secretaria abre com a mensagem pronta. Demonstração com a escola fictícia Faísca Cursos.",
      itens: [
        "Página inteira editável no Elementor: cursos, vídeo, depoimentos, dúvidas frequentes, mapa e formulário",
        "Plugin próprio de pré-matrícula, sem plugin pago: lista privada no painel com situação de cada aluno (nova, em contato, matriculado, desistiu)",
        "Filtros por curso e situação, exportação para Excel e versão para imprimir",
        "Mostra de qual anúncio veio cada inscrição (Instagram, Google, Facebook)",
        "Bloqueia robôs de spam sem CAPTCHA e não perde inscrição quando a hospedagem usa cache",
        "LGPD: autorização com link para a política, exportação e exclusão de dados e prazo de guarda",
        "45 testes automáticos rodando dentro de um WordPress de verdade"
      ],
      stack: "wordpress · elementor · php · javascript · rest api",
      obs: "No ar em faisca-cursos-demo.vercel.app: abre um WordPress completo no navegador, com o painel, para fazer uma pré-matrícula de teste. Código privado: apresento numa chamada."
    },
    gastos: {
      cat: "python · leitura de pdf + gráficos",
      titulo: "Gastos em Ordem",
      texto: "Programa para organizar as finanças: a pessoa coloca os PDFs do extrato do banco e da fatura do cartão, o programa separa cada lançamento, ela escolhe a etiqueta (mercado, aluguel, lazer) e o gráfico mostra na hora para onde foi o dinheiro. Demonstração com bancos e valores fictícios.",
      itens: [
        "Lê extrato e fatura em PDF, vários de uma vez, inclusive fatura com senha e compras parceladas",
        "Um leitor para cada banco e um leitor geral que entende os formatos mais comuns",
        "Aprende as etiquetas: etiquetou a padaria uma vez, as próximas compras já chegam etiquetadas, até de outro banco",
        "Gráficos por etiqueta e por mês que mudam na hora, com filtro por etiqueta, mês e conta",
        "Não conta o pagamento da fatura duas vezes e não repete lançamento quando o mesmo PDF entra de novo",
        "Os dados ficam só no computador da pessoa; exporta para Excel",
        "39 testes automáticos"
      ],
      stack: "python · flask · pdfplumber · sqlite · javascript · chart.js",
      obs: "No ar em gastos-em-ordem.onrender.com: clique em ver com os PDFs de exemplo (a primeira abertura pode levar uns 40 segundos). Código privado: apresento numa chamada."
    },
    care: {
      cat: "sistema web · saúde + gestão · em inglês",
      titulo: "Care Journal",
      texto: "Versão em inglês do Diário de Cuidado, feita para casas de repouso de fora do Brasil. Mantém o mesmo rigor (registros que não podem ser alterados e regras guardadas no próprio banco de dados), mas sem depender da lei brasileira: a quantidade de cuidadores por turno e o que conta como ocorrência grave viram configurações. Demonstração com a casa fictícia Maple Grove Care Home.",
      itens: [
        "Tudo em inglês, com medidas americanas (°F, libras, onças) ou métricas trocando uma configuração",
        "Horário da casa num fuso só (Nova York na demonstração), inclusive na troca de horário de verão",
        "Ficha rápida por turno no celular, remédios por horário com estoque por lote e validade",
        "Escalas de risco de queda, de escara e Índice de Katz, sinais vitais em gráficos e alerta de perda de peso",
        "Passagem de plantão, rotina de cada cuidador, ocorrências e 8 indicadores de qualidade por mês",
        "Portal da família por link pessoal, sem senha, que mostra só o dia a dia e registra cada visita",
        "Relatório do mês pronto para imprimir e QR Code na porta do quarto",
        "Pode ser instalado no celular como um aplicativo; 16 testes automáticos"
      ],
      stack: "next.js · typescript · supabase (postgres) · pwa · vercel",
      obs: "No ar em care-journal-tawny.vercel.app (entrada com login; mostro o sistema por dentro numa chamada). Código privado."
    },
    planilha: {
      cat: "python · automação de planilhas + relatórios",
      titulo: "Planilha Pronta",
      texto: "Automação para quem recebe planilhas bagunçadas toda semana. A pessoa envia o Excel, o CSV ou o link do Google Sheets e recebe, de uma vez, a planilha limpa, uma planilha gerencial com fórmulas, um relatório em PDF, uma apresentação em PowerPoint e um painel interativo, todos com os mesmos números. Funciona em português e em inglês. Demonstração com as padarias fictícias Trigo Fino e Copper Kettle.",
      itens: [
        "Lê Excel com várias abas, CSV no padrão brasileiro ou americano e links do Google Sheets",
        "Acha o cabeçalho sozinho, entende colunas em português ou inglês, corrige datas, valores e nomes e tira linhas repetidas",
        "Planilha gerencial com fórmulas de verdade, metas e gráficos que se atualizam quando entram dados novos",
        "Relatório em PDF e apresentação com gráficos editáveis, prontos para a reunião",
        "Painel que abre em qualquer navegador, sem internet, com filtros por período, loja e produto",
        "Cada cliente ganha uma receita com as regras dele, que também pode rodar sozinha todo dia ou toda semana",
        "Os arquivos enviados são apagados do servidor em até 1 hora; 62 testes automáticos"
      ],
      stack: "python · pandas · openpyxl · fpdf2 · python-pptx · matplotlib · flask · render",
      obs: "No ar em planilha-pronta.onrender.com: clique em Usar dados de exemplo e baixe os 5 arquivos (a primeira abertura pode levar cerca de 1 minuto). Código privado: apresento numa chamada."
    },
    robo: {
      cat: "produto próprio · automação em python",
      titulo: "Robô de Vagas",
      texto: "Automação que uso todos os dias no meu trabalho. Lê os e-mails com vagas de freelance, separa as que combinam com o meu perfil, organiza tudo numa lista num painel e me avisa no Discord com o link de cada vaga.",
      itens: [
        "Acesso ao e-mail somente para leitura: não apaga nem move nada",
        "Transforma os e-mails de resumo em uma lista com uma vaga por linha",
        "Painel com todas as vagas do dia organizadas numa lista",
        "48 testes automáticos"
      ],
      stack: "python · django · sqlite · imap · discord",
      obs: "Código privado: apresento funcionando numa chamada."
    },
    aurora: {
      cat: "site institucional · vitrine",
      titulo: "Aurora Perfumaria",
      texto: "Site de uma loja de perfumes: apresenta a marca, mostra os produtos numa vitrine e leva o cliente a fazer o pedido pelo WhatsApp. Marca, produtos e preços fictícios.",
      itens: [
        "Vitrine que se ajusta ao tamanho da tela, do celular ao computador",
        "Ilustrações próprias dos frascos, leves e fáceis de trocar de cor",
        "Página rápida, sem programas extras para carregar",
        "Aparece com nome, descrição e ícone quando o link é enviado no WhatsApp"
      ],
      stack: "html · css · svg · vercel",
      obs: "No ar em aurora-perfumaria.vercel.app."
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
      texto: "Página de apresentação para uma psicóloga que atende online. Tem um único objetivo: fazer o visitante agendar uma conversa pelo WhatsApp. Profissional e dados fictícios.",
      itens: [
        "Botão de agendamento no início, no meio e no fim da página",
        "Textos em linguagem acolhedora, com perguntas frequentes",
        "Feita primeiro para o celular, de onde vem a maioria dos visitantes",
        "Página leve e rápida, sem programas extras para carregar"
      ],
      stack: "html · css · vercel",
      obs: "No ar em clara-menezes-psicologia.vercel.app."
    }
  };

  // ---------- Idioma ----------
  // Ordem: ?lang=en|pt no endereço, a escolha salva neste navegador e, por fim, o idioma do navegador
  // (português abre em português; qualquer outro, em inglês). Os textos em inglês ficam no en.js.
  const CHAVE_IDIOMA = "site-pedro-idioma";
  const EN = window.SITE_EN;
  function detectarIdioma() {
    const pedido = new URLSearchParams(location.search).get("lang");
    if (pedido === "pt" || pedido === "en") return pedido;
    try {
      const salvo = localStorage.getItem(CHAVE_IDIOMA);
      if (salvo === "pt" || salvo === "en") return salvo;
    } catch (e) { /* sem localStorage: segue para o idioma do navegador */ }
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    return langs.some((l) => /^pt/i.test(l)) ? "pt" : "en";
  }
  const LANG = EN ? detectarIdioma() : "pt";
  const ingles = LANG === "en";
  const PROJ = ingles ? EN.projetos : PROJETOS;

  function aplicarIngles() {
    document.documentElement.lang = "en";
    document.title = EN.titulo;
    const meta = (sel, valor) => { const m = document.querySelector(sel); if (m) m.setAttribute("content", valor); };
    meta('meta[name="description"]', EN.descricao);
    meta('meta[property="og:title"]', EN.titulo);
    meta('meta[property="og:description"]', EN.ogDescricao);
    // Os textos com HTML (data-i18n-html) vêm só do en.js, escrito por mim; nunca de quem visita.
    document.querySelectorAll("[data-i18n]").forEach((e) => { const t = EN.textos[e.dataset.i18n]; if (t) e.textContent = t; });
    document.querySelectorAll("[data-i18n-html]").forEach((e) => { const t = EN.textos[e.dataset.i18nHtml]; if (t) e.innerHTML = t; });
    document.querySelector(".skip").textContent = EN.aria.skip;
    document.querySelector("[data-slot]").setAttribute("aria-label", EN.aria.slot);
    const alav = document.querySelector(".alavanca");
    alav.setAttribute("aria-label", EN.aria.alavanca);
    alav.title = EN.aria.alavancaTitle;
    document.querySelector(".menu-btn").setAttribute("aria-label", EN.aria.menuAbrir);
    document.getElementById("menu").setAttribute("aria-label", EN.aria.nav);
    document.querySelector(".modal .fechar").setAttribute("aria-label", EN.aria.fechar);
    document.getElementById("phone").placeholder = EN.placeholders.phone;
    // Cards: título, categoria, resumo e descrição da imagem vêm dos dados do projeto
    document.querySelectorAll(".card").forEach((card) => {
      const p = PROJ[card.dataset.projeto];
      if (!p) return;
      card.querySelector(".cat").textContent = p.cat;
      card.querySelector("h3").textContent = p.titulo;
      if (p.resumo) card.querySelector(".card-corpo > p:not(.cat)").textContent = p.resumo;
      if (p.alt) card.querySelector("img").alt = p.alt;
      card.querySelectorAll(".status-uso").forEach((s) => { s.textContent = EN.js.status; });
      card.querySelector(".mais").textContent = EN.js.ver;
    });
    document.querySelectorAll(".mini").forEach((mini) => {
      const p = PROJ[mini.dataset.projeto];
      if (!p) return;
      mini.querySelector(".mini-titulo").textContent = p.titulo;
      mini.querySelector(".mini-cat").textContent = p.cat;
      if (p.alt) mini.querySelector("img").alt = p.alt;
    });
  }
  if (ingles) aplicarIngles();

  // Botão EN/PT: guarda a escolha e recarrega a página no outro idioma, no mesmo ponto (#).
  const botaoIdioma = document.querySelector(".idioma");
  if (botaoIdioma) {
    if (!EN) botaoIdioma.hidden = true;
    if (ingles) {
      botaoIdioma.textContent = "PT";
      botaoIdioma.lang = "pt";
      botaoIdioma.title = "Português";
      botaoIdioma.setAttribute("aria-label", EN.aria.idioma);
    }
    botaoIdioma.addEventListener("click", () => {
      try { localStorage.setItem(CHAVE_IDIOMA, ingles ? "pt" : "en"); } catch (e) { /* vale só nesta visita */ }
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      location.replace(url.href);
    });
  }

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
    const rotulo = ingles ? [EN.aria.menuFechar, EN.aria.menuAbrir] : ["Fechar menu", "Abrir menu"];
    botao.setAttribute("aria-label", aberto ? rotulo[0] : rotulo[1]);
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
    const p = PROJ[id];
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
    const textoMais = ingles ? EN.js.mais : (n) => `exibir mais (${n}) ▾`;
    const textoMenos = ingles ? EN.js.menos : "exibir menos ▴";
    maisBtn.hidden = total <= 6;
    maisBtn.addEventListener("click", () => {
      const aberto = todos.classList.toggle("aberto");
      maisBtn.setAttribute("aria-expanded", String(aberto));
      maisBtn.textContent = aberto ? textoMenos : textoMais(total - 6);
    });
    if (total > 6) maisBtn.textContent = textoMais(total - 6);
  }
  modal.querySelector(".fechar").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
})();
