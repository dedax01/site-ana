(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById("site-header");
  var onScroll = function () {
    if (window.scrollY > 24) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  navToggle.addEventListener("click", function () {
    var open = mobileNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileNav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mobileNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  revealEls.forEach(function (el) {
    var delay = el.getAttribute("data-reveal-delay");
    if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Animated stat counters ---------- */
  var statEls = document.querySelectorAll(".stat-num");
  var animateCount = function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1800;
    var start = null;

    var step = function (ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = target * eased;
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    var statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach(function (el) { statObserver.observe(el); });
  }

  /* ---------- Language toggle (EN / PT) ---------- */
  var translations = {
    pt: {
      "nav.about": "Sobre",
      "nav.services": "Serviços",
      "nav.properties": "Imóveis",
      "nav.process": "Processo",
      "nav.contact": "Contato",
      "nav.cta": "Agendar Consultoria",

      "hero.eyebrow": "Dubai · Corretora Principal",
      "hero.title1": "Os Melhores Imóveis de Dubai,",
      "hero.title2": "Curados para os Exigentes.",
      "hero.text": "A ANA CAROLINA conecta investidores globais aos endereços mais cobiçados de Dubai — torres off-plan, residências à beira-mar e coberturas assinadas — com a discrição de um escritório privado.",
      "hero.cta1": "Explorar Imóveis",
      "hero.cta2": "Agendar Consultoria",
      "hero.mini1n": "AED 2B+",
      "hero.mini1l": "Negociados",
      "hero.mini2n": "2.500+",
      "hero.mini2l": "Investidores",
      "hero.mini3n": "30+",
      "hero.mini3l": "Nacionalidades",
      "hero.badge": "Anos de Experiência<br>no Mercado de Dubai",
      "hero.float": "Imóveis Vendidos",

      "stats.l1": "Anos de Mercado",
      "stats.l2": "Imóveis Vendidos",
      "stats.l3": "Investidores Satisfeitos",
      "stats.l4": "Satisfação dos Clientes",
      "stats.l5": "Nacionalidades Atendidas",

      "about.eyebrow": "Sobre Nós",
      "about.title": "Mais de uma década conectando investidores globais aos melhores imóveis de Dubai.",
      "about.text1": "Fundada por Ana Carolina sobre relações de confiança com incorporadoras, family offices e bancos privados em três continentes, a ANA CAROLINA Real Estate tornou-se referência discreta no mercado ultra-premium de Dubai — atendendo clientes que valorizam discrição tanto quanto retorno.",
      "about.text2": "Atendemos investidores de mais de 30 nacionalidades, acompanhando cada aquisição desde a primeira consultoria até a escritura — e depois dela.",
      "about.cred1": "Corretora Certificada pela RERA",
      "about.cred2": "Registrada no Dubai Land Department",
      "about.cred3": "Membro do Dubai Real Estate Institute",

      "services.eyebrow": "O Que Fazemos",
      "services.title": "Um Escritório Privado para Imóveis",
      "services.text": "Todos os serviços sob o mesmo teto discreto — da primeira consultoria à gestão do patrimônio.",
      "services.c1t": "Consultoria de Investimentos",
      "services.c1d": "Orientação baseada em dados sobre rentabilidade, valorização e timing de mercado nas melhores regiões de Dubai.",
      "services.c2t": "Assistência para Golden Visa",
      "services.c2d": "Suporte completo para obtenção do visto de residência dos Emirados via investimento imobiliário.",
      "services.c3t": "Consultoria de Financiamento",
      "services.c3d": "Condições preferenciais junto à nossa rede de bancos privados e internacionais nos Emirados.",
      "services.c4t": "Seleção de Imóveis de Luxo",
      "services.c4d": "Shortlists curadas conforme estilo de vida, privacidade e objetivos de valorização a longo prazo.",
      "services.c5t": "Especialistas em Off-Plan",
      "services.c5d": "Acesso antecipado a lançamentos da Emaar, DAMAC e Sobha com as melhores condições de pagamento.",
      "services.c6t": "Gestão de Portfólio",
      "services.c6d": "Gestão contínua de carteiras multi-imóveis, locação e estratégia de revenda.",
      "services.c7t": "Experiência VIP",
      "services.c7d": "Visitas privadas, concierge dedicado e suporte multilíngue em cada etapa.",
      "services.c8t": "Coordenação Jurídica e de Garantia",
      "services.c8d": "Revisão jurídica independente, gestão de garantia (escrow) e transferência de título, do início ao fim.",

      "properties.eyebrow": "Portfólio",
      "properties.title": "Grandes Negócios",
      "properties.text": "Uma pequena seleção do nosso portfólio atual de imóveis premium em Dubai.",
      "properties.tag.villa": "Villa Assinada",
      "properties.tag.penthouse": "Residência Sky",
      "properties.tag.penthouse2": "Cobertura",
      "properties.tag.estate": "Propriedade Privada",
      "properties.tag.waterfront": "Beira-Mar",
      "properties.tag.island": "Villa na Ilha",
      "properties.beds": "Quartos",
      "properties.baths": "Banheiros",
      "properties.sqft": "pés²",
      "properties.cta": "Ver Detalhes",
      "properties.more": "Solicitar Portfólio Completo",

      "process.eyebrow": "Como Trabalhamos",
      "process.title": "Uma Jornada Cuidadosa em Seis Etapas",
      "process.s1t": "Consultoria",
      "process.s1d": "Uma conversa privada para entender seus objetivos, orçamento e prazos.",
      "process.s2t": "Seleção de Imóveis",
      "process.s2d": "Uma shortlist curada com precisão conforme seu briefing.",
      "process.s3t": "Visita",
      "process.s3d": "Visitas privadas e sem pressa — presenciais ou por tour virtual ao vivo.",
      "process.s4t": "Negociação",
      "process.s4d": "Negociação discreta e baseada em dados para garantir as melhores condições.",
      "process.s5t": "Fechamento",
      "process.s5d": "Coordenação completa jurídica, de garantia e transferência de título.",
      "process.s6t": "Pós-Venda",
      "process.s6d": "Suporte contínuo — locação, gestão e futuras aquisições.",

      "testi.eyebrow": "Histórias de Clientes",
      "testi.title": "A Confiança de Investidores no Mundo Todo",

      "partners.label": "Incorporadoras Parceiras",

      "cta.eyebrow": "Inicie a Conversa",
      "cta.title": "Vamos Encontrar Seu Próximo Investimento",
      "cta.text": "Uma consultoria privada, sem compromisso, com a Ana Carolina — em inglês, português ou espanhol.",
      "cta.button": "Agende Sua Consultoria Privada",

      "footer.blurb": "Um escritório privado para os endereços mais excepcionais de Dubai.",
      "footer.linksTitle": "Links Rápidos",
      "footer.contactTitle": "Contato",
      "footer.legalTitle": "Licenciamento",
      "footer.rera": "RERA ORN: 00000",
      "footer.dld": "Licença DLD: 000000",
      "footer.rights": "Todos os direitos reservados.",
      "footer.address": "Escritório 4102, Marina Plaza, Dubai Marina, EAU"
    }
  };

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.dataset.i18nOriginal = el.innerHTML;
  });

  var langToggle = document.getElementById("lang-toggle");
  var currentLang = "en";

  var setLang = function (lang) {
    currentLang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (lang === "en") {
        el.innerHTML = el.dataset.i18nOriginal;
      } else if (translations.pt[key]) {
        el.innerHTML = translations.pt[key];
      }
    });

    langToggle.querySelector(".lang-en").classList.toggle("is-active", lang === "en");
    langToggle.querySelector(".lang-pt").classList.toggle("is-active", lang === "pt");
  };

  langToggle.addEventListener("click", function () {
    setLang(currentLang === "en" ? "pt" : "en");
  });
})();
