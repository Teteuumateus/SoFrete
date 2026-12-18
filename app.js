const h = React.createElement;
const contact = "mailto:contato@sofrete.com.br";

// Vídeo da seção "Conheça a plataforma".
// Preencha src com um arquivo local (ex.: "assets/sofrete-video.mp4") ou com um link de incorporação
// (ex.: "https://www.youtube.com/embed/ID_DO_VIDEO"). Vazio = mostra "Vídeo em breve".
const VIDEO = { src: "assets/sofrete-video.mp4", poster: "", title: "Conheça a plataforma SÓ FRETE" };

const paths = {
  arrow: "M5 12h14M12 5l7 7-7 7",
  box: "m21 8-9 5-9-5m18 8-9 5-9-5V8l9-5 9 5v8ZM12 13v8",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4",
  calculator: "M4 2h16v20H4z M8 6h8 M8 11h.01 M12 11h.01 M16 11h.01 M8 15h.01 M12 15h.01 M16 15h.01 M8 19h.01 M12 19h.01 M16 19h.01",
  chart: "M3 3v18h18M18 17V9M13 17V5M8 17v-3",
  check: "m5 12 4 4L19 6",
  close: "M18 6 6 18M6 6l12 12",
  cloud: "M20 17.5A3.5 3.5 0 0 0 17 12h-1a6 6 0 1 0-11 3.5A3.5 3.5 0 0 0 6 22h11a3 3 0 0 0 3-4.5Z",
  document: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6M8 13h8M8 17h8",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  flag: "M4 22V4M4 4h13l-2 4 2 4H4",
  headset: "M3 14v-3a9 9 0 0 1 18 0v3M3 14h4v6H6a3 3 0 0 1-3-3v-3Zm18 0h-4v6h1a3 3 0 0 0 3-3v-3ZM17 20c-1 1-2 1-5 1",
  location: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  menu: "M4 6h16M4 12h16M4 18h16",
  message: "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M9 12l2 2 4-4",
  target: "M12 2a10 10 0 1 0 10 10M12 6a6 6 0 1 0 6 6M12 10a2 2 0 1 0 2 2m1-3 7-7m0 0v5m0-5h-5",
  truck: "M10 17h4V5H2v12h3m9 0h3m0-12h5l4 7v5h-3m-9 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm9 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  zap: "m13 2-3 8h7l-6 12 1-9H6l7-11Z",
};

const shortcuts = [
  { icon: "box", label: "Rastrear pedidos", href: "#como-funciona" },
  { icon: "calculator", label: "Calcular frete", href: "#pagina-recursos" },
  { icon: "shield", label: "Gerenciar entregas", href: "#pagina-recursos" },
  { icon: "chart", label: "Analisar resultados", href: "#solucoes" },
  { icon: "user", label: "Meu perfil", href: "#contato" },
];

const steps = [
  { number: "1", icon: "document", title: "Cadastre sua carga", text: "Informe os dados da sua remessa." },
  { number: "2", icon: "truck", title: "Acompanhe o transporte", text: "Veja o status em tempo real." },
  { number: "3", icon: "check", title: "Receba com segurança", text: "Sua entrega no destino, com confiança." },
];

function Icon({ name, className = "" }) {
  return h(
    "svg",
    {
      className: `icon ${className}`,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    h("path", { d: paths[name] })
  );
}

function Brand() {
  return h(
    "a",
    { className: "brand", href: "#inicio", "aria-label": "Sofrete, início" },
    h("img", { className: "brand-logo", src: "assets/sofrete-logo.png", alt: "SÓ FRETE" })
  );
}

function Header({ currentPage }) {
  const [open, setOpen] = React.useState(false);
  const nav = [
    ["Início", "#inicio", "home"],
    ["Soluções", "#pagina-solucoes", "solucoes"],
    ["Recursos", "#pagina-recursos", "recursos"],
    ["Sobre", "#pagina-sobre", "sobre"],
    ["Contato", "#pagina-contato", "contato"],
  ];

  return h(
    "header",
    { className: `site-header${currentPage === "home" ? " home-header" : currentPage === "solucoes" || currentPage === "recursos" || currentPage === "sobre" || currentPage === "contato" ? " home-header page-header" : ""}` },
    h(
      "div",
      { className: "container header-inner" },
      h(Brand, null),
      h(
        "nav",
        { className: `main-nav${open ? " is-open" : ""}`, id: "main-nav", "aria-label": "Navegação principal" },
        nav.map(([label, href, page]) =>
          h(
            "a",
            {
              key: label,
              href,
              className: currentPage === page ? "active" : "",
              "aria-current": currentPage === page ? "page" : undefined,
              onClick: () => setOpen(false),
            },
            label
          )
        )
      ),
      h(
        "div",
        { className: "header-actions" },
        h("a", { className: "button button-outline header-contact", href: contact }, h(Icon, { name: "message" }), "Fale conosco"),
        h(
          "button",
          {
            className: "menu-toggle",
            type: "button",
            "aria-label": open ? "Fechar menu" : "Abrir menu",
            "aria-expanded": open,
            "aria-controls": "main-nav",
            onClick: () => setOpen(!open),
          },
          h(Icon, { name: open ? "close" : "menu" })
        )
      )
    )
  );
}

function SolutionsPage() {
  const solutions = [
    { icon: "chart", title: "Relatórios Detalhados", text: "Acompanhe seu desempenho com dados em tempo real." },
    { icon: "bell", title: "Alertas Inteligentes", text: "Receba notificações sobre fretes e oportunidades." },
    { icon: "cloud", title: "Acesso em Nuvem", text: "Use de onde estiver, em qualquer dispositivo." },
    { icon: "shield", title: "Segurança Garantida", text: "Seus dados protegidos com a mais alta tecnologia." },
    { icon: "headset", title: "Suporte Especializado", text: "Conte com um time preparado para te atender." },
    { icon: "zap", title: "Atualizações Constantes", text: "Sempre evoluindo para atender você melhor." },
  ];

  return h(
    "section",
    { className: "solutions-page", "aria-labelledby": "solutions-title" },
    h(
      "div",
      { className: "container solutions-layout" },
      h(
        "header",
        { className: "solutions-hero" },
        h(
          "div",
          { className: "solutions-hero-copy" },
          h("span", { className: "solutions-label" }, "RECURSOS"),
          h("h1", { id: "solutions-title" }, "Recursos que fazem", h("br", null), "a diferença ", h("span", null, "na sua", h("br", null), "rotina.")),
          h("p", null, "Tecnologia, praticidade e informações estratégicas para você tomar decisões mais seguras e lucrativas."),
          h("a", { className: "button button-yellow", href: "#pagina-recursos" }, "Conheça todos os recursos", h(Icon, { name: "arrow" }))
        ),
        h(
          "div",
          { className: "solutions-hero-art", "aria-hidden": "true" },
          h("div", { className: "solutions-chart-card solutions-chart-bars" }, h("span", null, h("i"), h("i"), h("i"), h("i"))),
          h("div", { className: "solutions-chart-card solutions-chart-line" }, h(Icon, { name: "chart" })),
          h(
            "div",
            { className: "solutions-phone" },
            h("div", { className: "solutions-phone-screen" },
              h("div", { className: "solutions-phone-brand" }, h("span", null, "S"), " Sofrete"),
              h("div", { className: "solutions-phone-check" }, h(Icon, { name: "check" })),
              h("strong", { className: "solutions-phone-approved" }, "Frete aprovado!"),
              h(
                "div",
                { className: "solutions-phone-value" },
                h("span", null, "Lucro estimado"),
                h("strong", null, "R$ 2.450,00 ", h("i", null, "↗"))
              )
            )
          )
        )
      ),
      h(
        "div",
        { className: "solutions-grid" },
        solutions.map((solution) =>
          h(
            "article",
            { className: "solution-card", key: solution.title },
            h("span", { className: "solution-icon" }, h(Icon, { name: solution.icon })),
            h("h2", null, solution.title),
            h("p", null, solution.text)
          )
        )
      ),
      h(
        "aside",
        { className: "solutions-cta" },
        h("img", { className: "solutions-cta-photo", src: "assets/sofrete-truck-sunset.png", alt: "", "aria-hidden": "true" }),
        h("span", { className: "solutions-cta-icon", "aria-hidden": "true" }, h(Icon, { name: "target" })),
        h("div", { className: "solutions-cta-copy" }, h("strong", null, "Tecnologia a favor", h("br", null), "do seu lucro."), h("p", null, "A SÓ FRETE está sempre um passo à frente.")),
        h("a", { className: "button button-yellow", href: contact }, "Fale com a Sofrete", h(Icon, { name: "arrow" }))
      )
    )
  );
}

function AboutPage() {
  const values = [
    { icon: "target", label: "Simplicidade" },
    { icon: "shield", label: "Segurança" },
    { icon: "chart", label: "Inteligência" },
    { icon: "eye", label: "Transparência" },
    { icon: "calculator", label: "Controle financeiro" },
  ];

  return h(
    "section",
    { className: "about-page", "aria-labelledby": "about-title" },
    h(
      "div",
      { className: "container about-layout" },
      h("div", { className: "contact-breadcrumb" }, h("a", { href: "#inicio" }, "SOFRETE"), h("span", null, "›"), h("span", null, "Sobre")),
      h(
        "header",
        { className: "about-intro" },
        h("span", { className: "eyebrow" }, "Sobre a SÓ FRETE"),
        h("h1", { id: "about-title" }, "A estrada é sua. ", h("span", null, "O controle do lucro também.")),
        h(
          "p",
          null,
          "A SÓ FRETE nasceu para transformar a maneira como o caminhoneiro autônomo avalia suas oportunidades de trabalho. Nossa missão é proporcionar mais clareza, segurança e inteligência na hora de decidir se um frete realmente compensa."
        )
      ),
      h(
        "div",
        { className: "about-cards" },
        h(
          "article",
          { className: "about-card" },
          h("span", { className: "resource-icon" }, h(Icon, { name: "flag" })),
          h("h2", null, "Nossa missão"),
          h("p", null, "Dar ao caminhoneiro autônomo clareza sobre o lucro real de cada frete, antes de ele aceitar.")
        ),
        h(
          "article",
          { className: "about-card" },
          h("span", { className: "resource-icon" }, h(Icon, { name: "eye" })),
          h("h2", null, "Nossa visão"),
          h("p", null, "Ser o copiloto de confiança de cada autônomo do Brasil, no WhatsApp onde ele já está.")
        )
      ),
      h(
        "section",
        { className: "about-values", "aria-labelledby": "values-title" },
        h("h2", { id: "values-title" }, "Nossos valores"),
        h(
          "div",
          { className: "about-values-grid" },
          values.map((value) => h("div", { className: "about-value", key: value.label }, h(Icon, { name: value.icon }), h("span", null, value.label)))
        )
      ),
      h(
        "div",
        { className: "about-closing" },
        h("p", null, "Frete bom é o que dá lucro."),
        h("a", { className: "button button-yellow", href: "#pagina-contato" }, "Fale com a Sofrete", h(Icon, { name: "arrow" }))
      )
    )
  );
}

const resourceGroups = [
  {
    icon: "box",
    title: "Garagem",
    description: "A tela inicial reúne um resumo da rotina e das informações do motorista.",
    items: [
      "Perfil, cidade ou base cadastrada e status de vínculo do WhatsApp.",
      "Histórico das análises mais recentes.",
      "Acesso direto ao atendimento Sofrete.",
    ],
  },
  {
    icon: "chart",
    title: "Calculadora de Frete",
    description: "Planeje os custos e informe as condições desejadas para a viagem.",
    items: [
      "Informe origem e destino e consulte a distância em quilômetros.",
      "Adicione o pedágio de ida e indique quem paga: embarcador ou motorista.",
      "Informe o valor do frete e marque se ele é negociável.",
    ],
  },
  {
    icon: "location",
    title: "Busca de Fretes",
    description: "Encontre oportunidades considerando sua localização e disponibilidade.",
    items: [
      "Informe sua localização atual, selecione o estado de destino e ordene por relevância ou distância.",
      "Sinalize quando o caminhão estiver vazio para que empresas cadastradas encontrem sua disponibilidade.",
      "Facilite o contato direto entre empresas e motoristas pelo WhatsApp.",
    ],
  },
  {
    icon: "truck",
    title: "Perfil do Caminhão",
    description: "Cadastre e organize seus veículos e a documentação correspondente.",
    items: [
      "Registre apelido, marca, modelo e os demais dados disponíveis do veículo.",
      "Envie o CRLV como foto ou PDF para facilitar o preenchimento das informações.",
      "Organize cavalo mecânico e carreta, com os documentos de cada um separados.",
    ],
  },
  {
    icon: "user",
    title: "Meu Perfil",
    description: "Reúna seus dados profissionais e apresente-se para novas oportunidades.",
    items: [
      "Cadastre informações pessoais e profissionais e envie CNH, RNTRC e CRLV.",
      "Cadastre sua chave PIX e disponibilize um cartão de apresentação para empresas.",
      "Acompanhe medalhas e níveis, como Bronze, conforme completa o cadastro e libera funcionalidades.",
    ],
  },
  {
    icon: "chart",
    title: "Painel Financeiro",
    description: "Acompanhe os resultados financeiros das suas viagens.",
    items: [
      "Receita por frete.",
      "Custos operacionais.",
      "Lucro líquido.",
    ],
  },
];

function ResourcesPage() {
  return h(
    "section",
    { className: "resources-page", "aria-labelledby": "resources-title" },
    h(
      "div",
      { className: "container resources-layout" },
      h(
        "div",
        { className: "contact-breadcrumb" },
        h("a", { href: "#inicio" }, "SOFRETE"),
        h("span", null, "›"),
        h("span", null, "Recursos")
      ),
      h(
        "header",
        { className: "resources-intro" },
        h("span", { className: "eyebrow" }, "Recursos da plataforma"),
        h("h1", { id: "resources-title" }, "Sua operação logística, ", h("span", null, "mais conectada.")),
        h(
          "p",
          null,
          "A Sofrete conecta empresas e motoristas para facilitar a busca por fretes, o cálculo de custos, a organização de veículos e documentos e a comunicação entre profissionais da logística."
        ),
        h(
          "div",
          { className: "resources-highlights" },
          h("span", null, h(Icon, { name: "truck" }), "Para motoristas"),
          h("span", null, h(Icon, { name: "box" }), "Para empresas"),
          h("span", null, h(Icon, { name: "message" }), "Conexões pelo WhatsApp")
        )
      ),
      h(
        "div",
        { className: "resources-section-heading" },
        h("h2", null, "Conheça os recursos"),
        h("p", null, "Ferramentas para organizar o dia a dia e abrir novas possibilidades de conexão.")
      ),
      h(
        "div",
        { className: "resource-cards" },
        resourceGroups.map((group, index) =>
          h(
            "article",
            { className: "resource-card", key: group.title },
            h(
              "div",
              { className: "resource-card-heading" },
              h("span", { className: "resource-icon" }, h(Icon, { name: group.icon })),
              h("span", { className: "resource-index" }, `0${index + 1}`)
            ),
            h("h3", null, group.title),
            h("p", null, group.description),
            h(
              "ul",
              null,
              group.items.map((item) => h("li", { key: item }, item))
            )
          )
        )
      ),
      h(
        "section",
        { className: "resources-connection", "aria-labelledby": "connection-title" },
        h(
          "div",
          { className: "connection-copy" },
          h("span", { className: "eyebrow" }, "Empresas + motoristas"),
          h("h2", { id: "connection-title" }, "Mais conexão para cada etapa do transporte."),
          h(
            "p",
            null,
            "Empresas podem localizar motoristas disponíveis, consultar perfis e cartões de apresentação, encontrar oportunidades de transporte e iniciar uma conversa. Motoristas podem buscar fretes, calcular custos e apresentar seus veículos e documentos."
          )
        ),
        h(
          "div",
          { className: "connection-points" },
          h("span", null, h(Icon, { name: "message" }), "Comunicação pelo WhatsApp"),
          h("span", null, h(Icon, { name: "document" }), "Documentos e veículos organizados"),
          h("span", null, h(Icon, { name: "chart" }), "Histórico de análises")
        )
      ),
      h(
        "div",
        { className: "resources-outro" },
        h(
          "p",
          null,
          "A Sofrete centraliza essas funcionalidades em um só ambiente digital para tornar a busca por fretes mais prática e contribuir para uma operação logística mais organizada, acessível e eficiente."
        ),
        h("a", { className: "button button-yellow", href: "#pagina-contato" }, "Fale com a Sofrete", h(Icon, { name: "arrow" }))
      )
    )
  );
}

function ContactPage() {
  const [preparedHref, setPreparedHref] = React.useState("");
  const contactOptions = [
    { icon: "chart", title: "Comercial", text: "Dúvidas sobre soluções e oportunidades.", subject: "Contato comercial" },
    { icon: "shield", title: "Suporte", text: "Ajuda com dúvidas e suporte da plataforma.", subject: "Solicitação de suporte" },
    { icon: "document", title: "Financeiro", text: "Dúvidas sobre pagamentos e faturamento.", subject: "Contato financeiro" },
  ];

  function prepareEmail(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = [
      `Nome: ${formData.get("name")}`,
      `Empresa: ${formData.get("company") || "Não informada"}`,
      `E-mail: ${formData.get("email")}`,
      `Telefone: ${formData.get("phone") || "Não informado"}`,
      "",
      "Mensagem:",
      formData.get("message"),
    ].join("\n");
    setPreparedHref(`${contact}?subject=${encodeURIComponent("Contato pelo site Sofrete")}&body=${encodeURIComponent(body)}`);
  }

  return h(
    "section",
    { className: "contact-page", "aria-labelledby": "contact-title" },
    h(
      "div",
      { className: "container contact-layout" },
      h(
        "div",
        { className: "contact-info" },
        h("div", { className: "contact-breadcrumb" }, h("a", { href: "#inicio" }, "SOFRETE"), h("span", null, "›"), h("span", null, "Contato")),
        h("span", { className: "eyebrow" }, "Contato Sofrete"),
        h("h1", { id: "contact-title" }, "Vamos conversar sobre a sua ", h("span", null, "operação.")),
        h("p", { className: "contact-intro" }, "Envie sua mensagem pelo formulário ou fale com nosso time. Vamos ajudar você a encontrar o melhor caminho."),
        h("h2", { className: "contact-options-title" }, "Como podemos ajudar?"),
        h(
          "div",
          { className: "contact-options" },
          contactOptions.map((option) =>
            h(
              "a",
              {
                className: "contact-option",
                href: `${contact}?subject=${encodeURIComponent(option.subject)}`,
                key: option.title,
              },
              h("span", { className: "contact-option-icon" }, h(Icon, { name: option.icon })),
              h("span", { className: "contact-option-copy" }, h("strong", null, option.title), h("small", null, option.text)),
              h("span", { className: "contact-option-arrow" }, h(Icon, { name: "arrow" }))
            )
          )
        ),
        h(
          "a",
          { className: "contact-email", href: contact },
          h(Icon, { name: "message" }),
          h("span", null, h("small", null, "Prefere escrever diretamente?"), h("strong", null, "contato@sofrete.com.br"))
        )
      ),
      h(
        "div",
        { className: "contact-form-card" },
        h("h2", null, "Envie sua mensagem"),
        h("p", { className: "form-subtitle" }, "Preencha os campos e escolha seu aplicativo de e-mail para enviar."),
        h(
          "form",
          { className: "contact-form", onSubmit: prepareEmail, onChange: () => setPreparedHref("") },
          h(
            "div",
            { className: "form-grid" },
            h(
              "label",
              { className: "form-field" },
              h("span", null, "Nome"),
              h("input", { type: "text", name: "name", placeholder: "Informe seu nome", autoComplete: "name", required: true })
            ),
            h(
              "label",
              { className: "form-field" },
              h("span", null, "Empresa"),
              h("input", { type: "text", name: "company", placeholder: "Informe sua empresa", autoComplete: "organization" })
            ),
            h(
              "label",
              { className: "form-field" },
              h("span", null, "E-mail"),
              h("input", { type: "email", name: "email", placeholder: "seuemail@exemplo.com", autoComplete: "email", required: true })
            ),
            h(
              "label",
              { className: "form-field" },
              h("span", null, "Telefone com DDD"),
              h("input", { type: "tel", name: "phone", placeholder: "(00) 00000-0000", autoComplete: "tel" })
            ),
            h(
              "label",
              { className: "form-field form-field-wide" },
              h("span", null, "Mensagem"),
              h("textarea", { name: "message", placeholder: "Conte como podemos ajudar", rows: 5, required: true })
            )
          ),
          h("p", { className: "privacy-note" }, "Ao continuar, seu aplicativo de e-mail será aberto com os dados preenchidos. A mensagem só será enviada após sua confirmação."),
          preparedHref
            ? h("a", { className: "button button-yellow form-submit", href: preparedHref }, "Abrir seu aplicativo de e-mail", h(Icon, { name: "arrow" }))
            : h("button", { className: "button button-yellow form-submit", type: "submit" }, "Preparar mensagem", h(Icon, { name: "arrow" }))
        )
      )
    )
  );
}

function scrollToVideo(event) {
  const target = document.getElementById("video");
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", "#video");
}

function Hero() {
  return h(
    "section",
    { className: "hero", id: "inicio" },
    h(
      "div",
      { className: "hero-photo-wrap", "aria-hidden": "true" },
      h("img", {
        className: "hero-photo",
        src: "assets/sofrete-truck-hero.png",
        alt: "",
        fetchPriority: "high",
      })
    ),
    h("div", { className: "hero-shade", "aria-hidden": "true" }),
    h(
      "div",
      { className: "container hero-content" },
      h(
        "div",
        { className: "hero-copy" },
        h("span", { className: "eyebrow" }, "Logística inteligente"),
        h("h1", null, "Sua operação sempre", h("br", null), "em ", h("span", null, "movimento.")),
        h("p", null, "A SÓ FRETE conecta o caminhoneiro à logística, do pedido à entrega, com tecnologia e eficiência."),
        h(
          "div",
          { className: "hero-actions" },
          h("a", { className: "button button-yellow", href: "#pagina-recursos" }, h(Icon, { name: "calculator" }), "Calcule meu frete", h(Icon, { name: "arrow" })),
          h("a", { className: "button button-outline", href: "#video", onClick: scrollToVideo }, h("span", { className: "play-symbol" }, "▶"), "Conheça a plataforma")
        )
      )
    )
  );
}

function ShortcutBar() {
  return h(
    "nav",
    { className: "container shortcut-bar", "aria-label": "Acesso rápido" },
    shortcuts.map((item) =>
      h(
        "a",
        { className: "shortcut", href: item.href, key: item.label },
        h(Icon, { name: item.icon }),
        h("span", null, item.label)
      )
    )
  );
}

function HowItWorks() {
  return h(
    "section",
    { className: "how-section", id: "como-funciona" },
    h(
      "div",
      { className: "container how-layout" },
      h(
        "div",
        { className: "how-copy" },
        h("span", { className: "eyebrow" }, "Como funciona"),
        h("h2", null, "Tudo o que você precisa, em poucos cliques."),
        h("p", null, "Nossa plataforma foi criada para simplificar sua rotina e oferecer mais controle sobre a sua logística."),
        h("a", { className: "text-link", href: "#solucoes" }, "Saiba mais", h(Icon, { name: "arrow" }))
      ),
      h(
        "div",
        { className: "steps" },
        steps.map((step) =>
          h(
            "article",
            { className: "step-card", key: step.number },
            h("span", { className: "step-number" }, step.number),
            h(Icon, { name: step.icon, className: "step-icon" }),
            h("h3", null, step.title),
            h("p", null, step.text)
          )
        )
      )
    )
  );
}

function FeatureSection() {
  return h(
    "section",
    { className: "feature-section", id: "solucoes" },
    h(
      "div",
      { className: "container feature-layout" },
      h(
        "div",
        { className: "feature-photo-wrap" },
        h("img", {
          className: "feature-photo",
          src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85",
          alt: "Centro de distribuição com produtos organizados para transporte",
          loading: "lazy",
        }),
        h("span", { className: "photo-corner", "aria-hidden": "true" })
      ),
      h(
        "div",
        { className: "feature-copy", id: "sobre" },
        h("span", { className: "eyebrow" }, "Por que escolher a Sofrete?"),
        h("h2", null, "Mais controle, ", h("span", null, "mais resultados.")),
        h(
          "div",
          { className: "benefits" },
          h("div", { className: "benefit" }, h("span", { className: "benefit-icon" }, "↯"), h("span", null, h("strong", null, "Agilidade"), h("small", null, "em todo o processo"))),
          h("div", { className: "benefit" }, h("span", { className: "benefit-icon" }, h(Icon, { name: "shield" })), h("span", null, h("strong", null, "Segurança"), h("small", null, "em cada entrega"))),
          h("div", { className: "benefit" }, h("span", { className: "benefit-icon" }, h(Icon, { name: "chart" })), h("span", null, h("strong", null, "Tecnologia"), h("small", null, "para crescer")))
        )
      ),
      h(
        "aside",
        { className: "feature-cta" },
        h(Icon, { name: "message", className: "cta-icon" }),
        h("div", null, h("h3", null, "Pronto para transformar sua logística?"), h("a", { className: "button button-yellow", href: contact }, "Fale com nosso time", h(Icon, { name: "arrow" })))
      )
    )
  );
}

function VideoSection() {
  const isFile = /\.(mp4|webm|ogg)(\?.*)?$/i.test(VIDEO.src);
  let player;
  if (!VIDEO.src) {
    player = h("div", { className: "video-placeholder" }, h("span", { className: "video-play", "aria-hidden": "true" }, "▶"), h("strong", null, "Vídeo em breve"));
  } else if (isFile) {
    player = h("video", { className: "video-player", src: VIDEO.src, poster: VIDEO.poster || undefined, controls: true, preload: "metadata", playsInline: true });
  } else {
    player = h("iframe", { className: "video-player", src: VIDEO.src, title: VIDEO.title, loading: "lazy", allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: true });
  }
  return h(
    "section",
    { className: "video-section", id: "video", "aria-labelledby": "video-title" },
    h(
      "div",
      { className: "container video-layout" },
      h("span", { className: "eyebrow" }, "Conheça a plataforma"),
      h("h2", { id: "video-title" }, "Veja a SÓ FRETE em ", h("span", null, "ação.")),
      h("div", { className: "video-frame" }, player)
    )
  );
}

function Footer({ currentPage }) {
  return h(
    "footer",
    { className: "site-footer", id: "contato" },
    h(
      "div",
      { className: "container footer-inner" },
      h(Brand, null),
      h("p", null, "Conectando sua operação ao futuro da logística."),
      h("a", { className: "footer-email", href: contact }, "Fale com a Sofrete")
    )
  );
}

function App() {
  const getCurrentPage = () => {
    const match = window.location.hash.match(/^#pagina-(solucoes|recursos|sobre|contato)$/);
    return match ? match[1] : "home";
  };
  const [currentPage, setCurrentPage] = React.useState(getCurrentPage);

  React.useEffect(() => {
    const handleHashChange = () => setCurrentPage(getCurrentPage());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return h(
    React.Fragment,
    null,
    h(Header, { currentPage }),
    h(
      "main",
      { id: "conteudo" },
      currentPage === "home"
        ? h(React.Fragment, null, h(Hero, null), h(ShortcutBar, null), h(HowItWorks, null), h(FeatureSection, null), h(VideoSection, null))
        : currentPage === "solucoes"
          ? h(SolutionsPage, null)
          : currentPage === "contato"
            ? h(ContactPage, null)
            : currentPage === "recursos"
              ? h(ResourcesPage, null)
              : h(AboutPage, null)
    ),
    currentPage === "home" || currentPage === "solucoes" ? h(Footer, { currentPage }) : null
  );
}

if (window.React && window.ReactDOM) {
  ReactDOM.createRoot(document.getElementById("root")).render(h(App, null));
} else {
  document.getElementById("root").textContent = "Não foi possível carregar o site. Verifique sua conexão com a internet e atualize a página.";
}
