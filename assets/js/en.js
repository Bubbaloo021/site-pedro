/* en.js: versão em inglês do site. O português fica no próprio index.html e no site.js;
   aqui só ficam as traduções. Cada chave de TEXTOS corresponde a um data-i18n do HTML.
   Os cards de projeto são preenchidos a partir de PROJETOS (titulo, cat, resumo e alt). */
window.SITE_EN = {
  titulo: "Pedro Duarte | Websites and automation that bring clients",
  descricao: "Pedro Duarte, web developer: landing pages, websites, lead capture, dashboards and Python automation. Remote, worldwide.",
  ogDescricao: "Landing pages, lead capture, dashboards and Python automation.",
  aria: {
    skip: "Skip to content",
    slot: "Bubba, back to top",
    alavanca: "Spin the reel again",
    alavancaTitle: "spin again",
    menuAbrir: "Open menu",
    menuFechar: "Close menu",
    nav: "Main",
    fechar: "Close",
    idioma: "Mudar o idioma para português"
  },
  js: {
    mais: (n) => `show more (${n}) ▾`,
    menos: "show less ▴",
    status: "live",
    ver: "view project ❯"
  },
  textos: {
    skip: "Skip to content",
    navServicos: "What I do",
    navProjetos: "Projects",
    navPrecos: "Pricing",
    navProcesso: "How I work",
    navContato: "Start a project",
    kicker: '<span class="seta">❯</span> web development and automation · remote, worldwide',
    h1: 'Websites that bring clients. <span class="destaque">Automation</span> that gives you your time back.<span class="cursor" aria-hidden="true"></span>',
    heroTexto: "Websites and systems for small businesses: fast landing pages, digital menus with online payment, management systems, sales dashboards and forms that send every lead to your spreadsheet. I also automate repetitive work in Python. <strong>Built by me, from the first draft to the live site.</strong>",
    heroOrcamento: "get a quote",
    heroProjetos: "see projects",
    faixa: "<span>tools</span> html · css · javascript · typescript · next.js · python · django · flask · postgresql · docker · supabase · wordpress · elementor · google sheets · apps script · git",
    projetosTitulo: "Projects",
    projetosTexto: "Each one at its real stage. Demos use fictional brands. Tap a card for the details.",
    destaque: "Featured projects",
    todos: "All projects",
    lab: '<span class="seta">❯</span> lab · where I test, on my own time, what later goes into a client\'s project',
    lab1: '<span class="mono">english portfolio</span> A portfolio site for clients abroad, built from a single data file.',
    lab2: '<span class="mono">pdf extraction</span> Python scripts that pull tables and text out of PDFs and build Excel spreadsheets.',
    servicosTitulo: "What I do",
    servicosTexto: "Three parts that work alone or together, like in Lead Capture.",
    s1cat: '<span class="seta">❯</span> presence',
    s1h: "A website that loads fast and explains what you sell.",
    s1p: "A landing page or business website built by hand, with no heavy platform, that works well on phones and leads the visitor to one clear next step.",
    s2cat: '<span class="seta">❯</span> lead capture',
    s2h: "No lead lost between your website and you.",
    s2p: "Everyone who fills in the form becomes a row in your spreadsheet and an alert in your inbox, with the page and the source they came from.",
    s3cat: '<span class="seta">❯</span> automation',
    s3h: "Repetitive work done by a robot.",
    s3p: "Python scripts that read emails, PDFs and spreadsheets, organize the data and let you know when something needs attention.",
    precosTitulo: "Pricing",
    precosTexto: "Priced by the result delivered, not by the hour. Everything starts with a no-commitment call.",
    p0nivel: "level 0 · call", p0de: "free", p0valor: "US$ 0",
    p0texto: "I learn what you need and tell you, in writing, what makes sense to build.",
    p1nivel: "level 1 · landing page", p1de: "starting at", p1valor: "US$ 40",
    p1texto: "One page live, fast and phone-ready, with a contact button.",
    p2nivel: "level 2 · website + lead capture", p2de: "starting at", p2valor: "US$ 100",
    p2texto: "The website with a form that saves every lead to a spreadsheet and emails you.",
    p3nivel: "level 3 · custom automation", p3de: "starting at", p3valor: "US$ 200",
    p3extra: "+ optional monthly support",
    p3texto: "A Python robot for the task that takes hours of your week today.",
    processoTitulo: "How I work",
    passo1: '<span class="mono num">01 · call</span>You tell me the problem. If it isn\'t a job for a website or automation, I\'ll say so right away.',
    passo2: '<span class="mono num">02 · proposal</span>What I\'ll deliver, the deadline and the price, all in writing before I start.',
    passo3: '<span class="mono num">03 · delivery in stages</span>You see a preview, ask for changes and only approve it when it\'s right.',
    passo4: '<span class="mono num">04 · live</span>I publish it, show you how to use it and stay available for fixes for 30 days.',
    contatoTitulo: "Start a project",
    contatoTexto: "Tell me what you need. I reply within 24 hours.",
    lNome: "name *",
    lEmail: "email *",
    lFone: "phone / whatsapp *",
    lTipo: "what you need",
    oTipo1: "Not sure yet", oTipo2: "Landing page", oTipo3: "Website with lead capture",
    oTipo4: "Automation / robot", oTipo5: "Fix an existing website",
    lMensagem: "tell me what is holding you back today *",
    lOrcamento: "budget range",
    oOrc1: "I'd rather not say yet", oOrc2: "Up to US$ 200", oOrc3: "US$ 200 to 600", oOrc4: "Over US$ 600",
    lPrazo: "timeline",
    oPrazo1: "No rush, just researching", oPrazo2: "This month", oPrazo3: "In the next 1 to 3 months",
    enviar: "send and get a reply ❯",
    recebida: '<span class="seta">❯</span> message received',
    obrigado: 'Thank you, <span data-lead-name></span>!',
    obrigadoTexto: "I've got your message. I'll reply within 24 hours by WhatsApp or email.",
    rodape: '© <span data-ano>2026</span> Pedro Duarte · handmade in html, css and javascript'
  },
  placeholders: { phone: "+1 555 123 4567" },
  projetos: {
    captador: {
      cat: "lead capture · form + spreadsheet + email",
      titulo: "Lead Capture",
      alt: "Landing page form showing the thank-you message",
      texto: "A contact form that drops into any website. Everyone who fills it in becomes a row in a Google Sheet and an email alert to the owner, with no monthly fee and no server to maintain.",
      itens: [
        "Checks the data before sending (valid email, phone with area code) and thanks the visitor right away",
        "Shows where each lead came from: an ad, Instagram, Google or another page",
        "Blocks spam bots and protects the spreadsheet against malicious content",
        "Tested end to end: a lead sent from the website reached the spreadsheet and the inbox"
      ],
      stack: "javascript · google apps script · google sheets · html · css",
      obs: "Live demo at lead-capture-demo-one.vercel.app. The contact form on this site uses it too."
    },
    agenda: {
      cat: "web app · booking + dashboard",
      titulo: "Agenda Online",
      resumo: "Phone booking for barbershops, salons and clinics: clients book on their own and the team sees the day's schedule on a dashboard.",
      alt: "Staff dashboard of the fictional Ipê Roxo barbershop with the day's schedule in columns per professional and a phone showing the free slots",
      texto: "A booking system for barbershops, salons and clinics. The client picks the service, the professional and a free slot on their phone, with no call and no waiting for a reply. The team follows everything on a dashboard. Demo with the fictional Ipê Roxo barbershop (in Portuguese).",
      itens: [
        "Only truly free slots appear: it respects each professional's hours, service length, lunch, days off and blocked times",
        "Two clients never get the same slot: the database itself refuses it, tested with 10 simultaneous bookings",
        "The client gets a link to view, reschedule or cancel without an account, and can add the booking to Google Calendar or their phone",
        "Dashboard with the day's schedule in columns per professional, check-in or no-show, walk-ins and blocked slots",
        "One-tap WhatsApp reminder with the message ready",
        "Business numbers: clients today, revenue this week, no-show rate and how much came from the website",
        "History for each client and export to a spreadsheet",
        "The owner changes services, prices, durations and each professional's hours without a developer",
        "Production-ready: password-protected dashboard, Postgres database, anti-bot limits and old data deleted automatically (privacy law); 52 automated tests"
      ],
      stack: "next.js · react · typescript · postgresql · vercel",
      obs: "Live at agenda-online-sage.vercel.app (you can book as a client and open the staff dashboard). Private code: I walk you through it on a call."
    },
    atendente: {
      cat: "chatbot · ai + whatsapp",
      titulo: "AI assistant for WhatsApp",
      resumo: "A virtual assistant that answers the store's customers right away, looks up orders and hands over to a person on the team when needed.",
      alt: "Chat simulator for the fictional Varanda Moda store: the assistant gives the order tracking and explains the free exchange",
      texto: "A virtual assistant that serves a store's customers on WhatsApp: it answers at any hour with the information the store itself wrote, looks up orders and passes the conversation to a person on the team when needed. Demo with the fictional Varanda Moda store (in Portuguese).",
      itens: [
        "Answers opening hours, shipping, exchanges, payment, sizes and prices without making things up: what it doesn't know goes to the team",
        "Looks up an order by number and returns its status, tracking code and delivery estimate",
        "Hands over to a person when the customer asks for one or complains, and after hours says when the team is back",
        "Store dashboard with the conversations, how much was solved without help and replies as a staff member (the AI stays quiet while the team is answering)",
        "The owner changes what the assistant knows in a text box, without a developer",
        "Built on the official WhatsApp API (Meta), no unofficial apps and no risk of the number being banned",
        "Customers who write in several messages get one reply, without repeats or out-of-order answers",
        "Store-ready: password-protected dashboard, conversations stored in Postgres, team replies sent through WhatsApp and old conversations deleted automatically",
        "If the AI is down, it keeps answering from the store's information"
      ],
      stack: "next.js · typescript · gemini · postgres · whatsapp cloud api · vercel",
      obs: "Live at atendente-whatsapp-tau.vercel.app (you can chat as a customer and open the store dashboard). Private code: I walk you through it on a call."
    },
    estudoia: {
      cat: "web app · ai + login + pwa",
      titulo: "EstudoIA",
      resumo: "A study app with AI: the student pastes the lesson and gets a summary, flashcards or a graded quiz.",
      alt: "EstudoIA app showing an AI-generated quiz, with a right answer in green and a wrong one in red",
      texto: "A study app with artificial intelligence. The student pastes a lesson and gets, in seconds, a summary, flashcards or a graded quiz, generated by Gemini, Google's AI.",
      itens: [
        "Graded quiz with an explanation for each answer and a retry option",
        "Account with login, password recovery and study history saved in the cloud",
        "Each person only sees their own studies",
        "Usage limit per person, to keep the AI cost under control",
        "The AI key stays on the server and is never exposed to the user",
        "Installable on the phone like an app"
      ],
      stack: "next.js · typescript · gemini · supabase · vercel · pwa",
      obs: "Live at estudoia.vercel.app. Private code: I walk you through it on a call."
    },
    comanda: {
      cat: "web app · orders + pix + real time",
      titulo: "Comanda",
      resumo: "A digital menu for snack bars: customers order on their phone and pay with Pix, the kitchen gets it instantly and the owner follows the sales.",
      alt: "Comanda kitchen board with orders in columns (new, preparing, ready) and a phone showing the Pix QR code",
      texto: "An ordering system for snack bars. The customer opens the menu on their phone, builds the order, pays with Pix (Brazil's instant payment) and follows the preparation. The kitchen gets everything instantly on a board, and the owner follows the sales on a dashboard. Demo with the fictional Brasa & Pão snack bar (in Portuguese).",
      itens: [
        "Live kitchen board (new, preparing, ready) with a sound alert and ticket printing",
        "Pix payment through Mercado Pago, with automatic confirmation and no double charges",
        "Prices are always checked by the server, so nobody can change the order total",
        "Reports on revenue, average order, peak hours and best sellers, with spreadsheet export",
        "Delivery fee by neighborhood, minimum order and opening hours",
        "Ready for each snack bar: site color picked in the dashboard and a printable poster with the menu QR code",
        "108 automated tests and customer data deleted after 90 days, as Brazil's privacy law (LGPD) requires"
      ],
      stack: "python · django · django rest framework · postgresql · docker · github actions",
      obs: "Live at comanda-q3fo.onrender.com (the dashboard has an \"Entrar na demonstração\" button). Free hosting, so the first visit can take about 50 seconds. Private code: I walk you through it on a call."
    },
    diario: {
      cat: "web app · health + management + pwa",
      titulo: "Diário de Cuidado",
      resumo: "A system for care homes: staff log routine, medication and vital signs on their phone, managers see the day's risks and families follow along through a link.",
      alt: "Diário de Cuidado dashboard with the shift progress, an incident highlighted in red and the residents' cards",
      texto: "A system for care homes in Brazil. Staff log each resident's routine, medication and vital signs on their phone, managers see on a dashboard everything that needs attention that day, and families follow along through a personal link. Designed around the Brazilian health agency's rule for care homes (RDC 502/2021). Demo with a fictional home. The English edition is Care Journal.",
      itens: [
        "Quick per-shift form, made for phones, and records that can't be edited or deleted",
        "Medication by time of day, with a visual alert when a dose is due or late",
        "Medication stock by batch and expiry date, deducted automatically with each dose",
        "Manager dashboard with the day's open items: late dose, unrecorded fall, expiring document, missing vaccine",
        "Fall and pressure-ulcer risk scales (Morse and Braden) and the Katz Index, scored by the database itself",
        "30-day vital sign charts (blood pressure, glucose, oxygen, weight) with an alert when something is out of range",
        "Automatic shift handover, recording who read it and took over the shift",
        "Personal link for families to follow daily life without a password, with an expiry date and a log of every visit",
        "Incidents with family notification and the rule's 6 indicators calculated automatically, ready to print",
        "The home's documents with expiry dates and a full record for each resident, with change history",
        "Daily tasks for each caregiver, voice dictation in notes and a guided tour on first access",
        "Installable on the phone like an app, with separate access for managers and caregivers"
      ],
      stack: "next.js · typescript · supabase (postgres) · pwa · vercel",
      obs: "Live at diario-cuidado.vercel.app. Private code: I walk you through it on a call."
    },
    tempero: {
      cat: "landing page · editable + pixel",
      titulo: "Tempero Digital",
      alt: "Landing page of the fictional Tempero Digital agency with a big headline, a red badge and a phone showing the menu and a new order alert",
      texto: "The website of a marketing agency for restaurants that the owner updates on their own. Texts, case studies, testimonials and FAQs are changed in a simple dashboard, with no coding, and the site updates in about a minute. Fictional brand, clients and numbers.",
      itens: [
        "Easy editing dashboard with history: any change can be undone",
        "If someone saves wrong information, the site stays live with the previous version",
        "Contact form with a spam filter that shows which ad or network each lead came from",
        "Meta Pixel and Google Analytics only start measuring after the visitor accepts cookies",
        "Top Google scores for accessibility, best practices and SEO, and 92 for mobile speed",
        "Dashboard access protected and limited to this site"
      ],
      stack: "astro · sveltia cms · netlify forms · meta pixel · ga4",
      obs: "Live at tempero-digital.netlify.app. Private code: I walk you through it on a call."
    },
    painel: {
      cat: "dashboard · sales + targets + spreadsheet",
      titulo: "Sales Dashboard",
      alt: "Sales Dashboard with the month-end forecast and revenue figures",
      texto: "A sales dashboard for the owner and the sales manager. It reads the company's spreadsheet (Google Sheets or Excel) and answers on one screen: how much we sold, who is hitting target, how the month should close and which customers to call. In English with the fictional Blue Ridge Supply Co., and in Portuguese with the fictional Serra Azul distributor.",
      itens: [
        "Connects straight to a Google Sheet and refreshes itself every 5 minutes, or opens an Excel file",
        "Revenue, average order, margin and target, compared with the same period last year",
        "Forecast of how the month will close, with the target prorated to the working days gone",
        "Each salesperson's sales against target and a team ranking",
        "List of customers who stopped buying over 45 days ago, biggest first, for the team to call",
        "Customers and products that weigh most in revenue (ABC analysis), filters that become a shareable link, Excel export and a print layout",
        "Files opened from your computer never leave the browser"
      ],
      stack: "javascript · chart.js · google sheets · vercel",
      obs: "Live at painel-vendas-jet.vercel.app (opens in English or Portuguese). Private code: I walk you through it on a call."
    },
    faisca: {
      cat: "wordpress · elementor + pre-enrollment",
      titulo: "Faísca Cursos",
      alt: "Website of the fictional Faísca Cursos school, the pre-enrollment dashboard and the form on a phone",
      texto: "A one-page website for a course school, built in WordPress with Elementor. Students pre-enroll in under a minute, the enrollment is stored in the WordPress dashboard and the school's WhatsApp opens with the message ready. Demo with the fictional Faísca Cursos school (in Portuguese).",
      itens: [
        "The whole page is editable in Elementor: courses, video, testimonials, FAQ, map and form",
        "Custom pre-enrollment plugin, no paid plugin: a private list in the dashboard with each student's status (new, contacted, enrolled, dropped out)",
        "Filters by course and status, Excel export and a print layout",
        "Shows which ad each enrollment came from (Instagram, Google, Facebook)",
        "Blocks spam bots without a CAPTCHA and doesn't lose enrollments when the host uses caching",
        "Privacy: consent with a link to the policy, data export and deletion, and a retention period",
        "45 automated tests running inside a real WordPress"
      ],
      stack: "wordpress · elementor · php · javascript · rest api",
      obs: "Live at faisca-cursos-demo.vercel.app: it opens a complete WordPress in the browser, with the dashboard, so you can make a test pre-enrollment. Private code: I walk you through it on a call."
    },
    gastos: {
      cat: "python · pdf parsing + charts",
      titulo: "Gastos em Ordem",
      resumo: "A program that reads bank and credit card PDFs, tags each transaction and shows where the money went, instantly.",
      alt: "A bank statement PDF next to Gastos em Ordem, with spending split by tag in colored bars on a computer and a phone",
      texto: "A personal finance tool: you drop in the PDFs of your bank statement and credit card bill, the program splits out each transaction, you choose the tag (groceries, rent, fun) and the chart shows where the money went, instantly. Demo with fictional Brazilian banks and amounts (in Portuguese).",
      itens: [
        "Reads statements and bills in PDF, several at once, including password-protected bills and installment purchases",
        "One parser per bank plus a general parser that understands the most common layouts",
        "Learns the tags: tag the bakery once and the next purchases arrive already tagged, even from another bank",
        "Charts by tag and by month that update instantly, with filters by tag, month and account",
        "Doesn't count the card payment twice and doesn't repeat transactions when the same PDF comes in again",
        "The data stays on the person's computer; exports to Excel",
        "39 automated tests"
      ],
      stack: "python · flask · pdfplumber · sqlite · javascript · chart.js",
      obs: "Live at gastos-em-ordem.onrender.com: click to view with the sample PDFs (the first visit can take about 40 seconds). Private code: I walk you through it on a call."
    },
    care: {
      cat: "web app · health + management · english",
      titulo: "Care Journal",
      alt: "Care Journal dashboard with the shift's residents, late doses and manager to-dos, and the family portal on a phone",
      texto: "A care home system in English, built for homes outside Brazil. It keeps the same rigor as Diário de Cuidado (records that can't be edited and rules enforced by the database itself) without depending on Brazilian law: staffing ratios per shift and what counts as a serious incident are settings. Demo with the fictional Maple Grove Care Home.",
      itens: [
        "US units (°F, pounds, ounces) or metric with one setting",
        "The home's time in a single time zone (New York in the demo), including daylight-saving changes",
        "Quick per-shift log on the phone, medication by time with stock by batch and expiry",
        "Fall and pressure-ulcer risk scales and the Katz Index, vital sign charts and a weight-loss alert",
        "Shift handover, each caregiver's routine, incidents and 8 monthly quality indicators",
        "Family portal through a personal link, no password, showing only daily life and logging each visit",
        "Monthly report ready to print and a QR code for each room door",
        "Installable on the phone like an app; 16 automated tests"
      ],
      stack: "next.js · typescript · supabase (postgres) · pwa · vercel",
      obs: "Live at care-journal-tawny.vercel.app (sign-in required; I show the inside on a call). Private code."
    },
    planilha: {
      cat: "python · spreadsheet automation + reports",
      titulo: "Planilha Pronta",
      alt: "Interactive dashboard made by Planilha Pronta from the sales of the fictional Trigo Fino bakery, with the upload page on a phone",
      texto: "Automation for people who get messy spreadsheets every week. You send the Excel file, the CSV or the Google Sheets link and get back, all at once, the clean spreadsheet, a management workbook with formulas, a PDF report, a PowerPoint deck and an interactive dashboard, all with the same numbers. Works in English and Portuguese. Demo with the fictional Copper Kettle and Trigo Fino bakeries.",
      itens: [
        "Reads multi-sheet Excel, CSV in US or Brazilian format and Google Sheets links",
        "Finds the header on its own, understands English or Portuguese columns, fixes dates, amounts and names and removes duplicate rows",
        "Management workbook with real formulas, targets and charts that update when new data comes in",
        "PDF report and a deck with editable charts, ready for the meeting",
        "A dashboard that opens in any browser, offline, with filters by period, store and product",
        "Each client gets a recipe with their own rules, which can also run on its own every day or week",
        "Uploaded files are deleted from the server within 1 hour; 62 automated tests"
      ],
      stack: "python · pandas · openpyxl · fpdf2 · python-pptx · matplotlib · flask · render",
      obs: "Live at planilha-pronta.onrender.com: click Use sample data and download the 5 files (the first visit can take about 1 minute). Private code: I walk you through it on a call."
    },
    robo: {
      cat: "my own product · python automation",
      titulo: "Job Robot",
      alt: "Diagram: job emails, filter, dashboard with the job list and a Discord alert",
      texto: "An automation I use every day in my own work. It reads the freelance job emails, picks the ones that match my profile, organizes them in a list on a dashboard and alerts me on Discord with the link to each job.",
      itens: [
        "Read-only access to the inbox: it never deletes or moves anything",
        "Turns digest emails into a list with one job per row",
        "Dashboard with all of the day's jobs in one list",
        "48 automated tests"
      ],
      stack: "python · django · sqlite · imap · discord",
      obs: "Private code: I show it running on a call."
    },
    aurora: {
      cat: "business website · showcase",
      titulo: "Aurora Perfumaria",
      alt: "Aurora Perfumaria home page with a perfume bottle illustration",
      texto: "The website of a perfume store: it presents the brand, shows the products in a showcase and leads the customer to order through WhatsApp. Fictional brand, products and prices (in Portuguese).",
      itens: [
        "A showcase that adapts to any screen, from phone to computer",
        "Original bottle illustrations, light and easy to recolor",
        "A fast page, with no extra scripts to load",
        "Shows up with name, description and icon when the link is shared on WhatsApp"
      ],
      stack: "html · css · svg · vercel",
      obs: "Live at aurora-perfumaria.vercel.app."
    },
    links: {
      cat: "illustrator site · links and commissions",
      titulo: "Limeira Ilustrador",
      alt: "Illustrator link page with beige paper background, a red sun and an ink drawing",
      texto: "My illustrator website, which doubles as the link page in my Instagram bio. It follows the Osários RPG brand book: beige paper, ink, the three-pointed sun and the palette colors. It shows what I draw, prices with examples, the projects I worked on and my social links.",
      itens: [
        "Each price package opens WhatsApp with the order message already written",
        "Projects with each one's logo, linking to the official page",
        "Same structure as this portfolio: top menu, prices in cards and numbered steps",
        "Illustrations with a transparent background, so the ink sits right on the paper",
        "Mobile first, for the Instagram bio"
      ],
      stack: "html · css · javascript · netlify",
      obs: "Live at links-ilustrador.netlify.app."
    },
    clara: {
      cat: "landing page · conversion",
      titulo: "Clara Menezes Psicologia",
      alt: "Online therapy landing page with a plant illustration",
      texto: "A landing page for a psychologist who works online. It has a single goal: getting the visitor to book a call on WhatsApp. Fictional professional and details (in Portuguese).",
      itens: [
        "Booking button at the top, middle and end of the page",
        "Warm, welcoming copy with frequently asked questions",
        "Mobile first, where most visitors come from",
        "A light, fast page, with no extra scripts to load"
      ],
      stack: "html · css · vercel",
      obs: "Live at clara-menezes-psicologia.vercel.app."
    }
  }
};
