export type Locale = "pt" | "en" | "es";

export const LOCALES: { code: Locale; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

const fittingsCatalogFiles: Record<Locale, string> = {
  pt: "Skid Power Dupla Anilha.pdf",
  en: "Skid Power Double Ferrule.pdf",
  es: "Skid Power Doble Ferula.pdf",
};

export const fittingsCatalogPdf = (locale: Locale) =>
  `/assets/catalogs/${fittingsCatalogFiles[locale]}`;

export type SlideId = "hero" | "funcao" | "linha" | "vantagens" | "specs";

export interface ProductLine {
  label: string;
  meta: string;
  image: string;
  target: SlideId;
  href?: string;
  logo?: string;
}

export interface CatalogLine {
  name: string;
  description: string;
  note: string;
  href: string;
  image: string;
  primary?: boolean;
}

export interface CompanyLocation {
  region: string;
  address: string;
  role: string;
  map: string;
}

export interface ClientLogo {
  name: string;
  image?: string;
  text?: string;
}

export interface SolutionRow {
  label: string;
  text: string;
}

export interface SocialPost {
  href: string;
  meta: string;
}

export interface InproPillar {
  label: string;
  text: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Dictionary {
  nav: {
    valvula: string;
    funcao: string;
    linha: string;
    vantagens: string;
    specs: string;
  };
  social: { youtube: string; linkedin: string; whatsapp: string };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    quote: string;
    datasheet: string;
    productLinks: ProductLine[];
  };
  funcao: {
    eyebrow: string;
    title: string;
    body: string;
    catalogLines: CatalogLine[];
    quote: string;
    catalog: string;
  };
  linha: {
    eyebrow: string;
    title: string;
    body: string;
    mapTitle: string;
    mapAction: string;
    locations: CompanyLocation[];
    clientsTitle: string;
    clients: ClientLogo[];
  };
  vantagens: {
    eyebrow: string;
    title: string;
    body: string;
    solutionsTitle: string;
    solutionRows: SolutionRow[];
    linkedinCta: string;
    post: SocialPost;
  };
  specs: {
    eyebrow: string;
    title: string;
    body: string;
    pillars: InproPillar[];
    rows: SpecRow[];
    cta: string;
    secondary: string;
  };
}

const productImages = {
  fittings: "/assets/s68-realistic.png",
  valves: "/assets/valves.png",
  tubings: "/assets/tubings.png",
  solutions: "/assets/solutions.png",
  seal: "/assets/selagem.webp",
  inproLogo: "/assets/inpro_png.png",
  flange: "/assets/flange.png",
  clients: {
    petrobras: "/marcas/petrobras.png",
    ufrj: "/marcas/ufrj.png",
    siemens: "/marcas/siemens.png",
    suzano: "/marcas/suzano.png",
    nitrotec: "/marcas/nitrotec.png",
  },
};

const links = {
  whatsapp:
    "https://wa.me/?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20Skid%20Power.",
  linkedin: "https://br.linkedin.com/company/skid-power",
  inpro: "https://www.inpro-seal.com/en.html",
  doubleFerruleCatalog: "/assets/catalogs/Skid Power Dupla Anilha.pdf",
  valveCatalog: "/assets/catalogo_valvula_esfera.pdf",
};

const maps = {
  headOffice:
    "https://www.google.com/maps?q=R.%20Casemiro%20Martho%2C%20157%20Vila%20Maria%20Luiza%2C%20Jundiai%20SP&output=embed",
  factory:
    "https://www.google.com/maps?q=Av.%20Pref.%20Luis%20Latorre%2C%204001%20Retiro%2C%20Jundiai%20SP&output=embed",
  newJersey:
    "https://www.google.com/maps?q=66%20Elmwood%20Av.%20Edison%2C%20New%20Jersey&output=embed",
};

export const dictionary: Record<Locale, Dictionary> = {
  pt: {
    nav: {
      valvula: "Início",
      funcao: "Catálogos",
      linha: "Empresa",
      vantagens: "Soluções",
      specs: "Inpro/Seal",
    },
    social: { youtube: "YouTube", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    hero: {
      eyebrow: "Brazilian Engineering for Global Industry Since 2009",
      titleLead: "Excelência e",
      titleAccent: "qualidade",
      subtitle:
        "A Skid Power desenvolve e fabrica Conexões, Válvulas e Tubings no Brasil. Em conjunto com a Inpro-Seal, difundimos novas tecnologias de selagem para elevar a confiabilidade industrial.",
      quote: "Solicitar orçamento",
      datasheet: "Catálogos / Datasheets",
      productLinks: [
        {
          label: "Conexões Dupla Anilha",
          meta: "Superior sealing",
          image: productImages.fittings,
          target: "funcao",
          href: "/fittings",
        },
        {
          label: "Válvulas",
          meta: "Bloqueio e controle",
          image: productImages.valves,
          target: "funcao",
        },
        {
          label: "Instrumentação",
          meta: "Montagens e skids",
          image: productImages.solutions,
          target: "vantagens",
        },
        {
          label: "Selagem Inpro/Seal",
          meta: "Bearing protection",
          image: productImages.seal,
          logo: productImages.inproLogo,
          target: "specs",
        },
      ],
    },
    funcao: {
      eyebrow: "Catálogos técnicos",
      title: "Documentação técnica por família.",
      body:
        "Escolha uma família para abrir a documentação técnica, validar medidas e encaminhar uma cotação com contexto para a engenharia comercial.",
      catalogLines: [
        {
          name: "Conexões Dupla Anilha",
          description: "Família principal para instrumentação, vedação superior e resistência à vibração.",
          note: "Ver catálogo",
          href: "/fittings",
          image: productImages.fittings,
          primary: true,
        },
        {
          name: "Válvulas",
          description: "Bloqueio, controle e aplicações industriais com caminho direto para orçamento.",
          note: "Ver catálogo",
          href: links.valveCatalog,
          image: productImages.valves,
        },
        {
          name: "Tubings e acessórios",
          description: "Tubos, adaptadores, conexões roscadas e componentes complementares.",
          note: "Ver catálogo",
          href: links.whatsapp,
          image: productImages.tubings,
        },
        {
          name: "Flanges e montagens",
          description: "Componentes para sistemas de instrumentação, painéis e skids sob demanda.",
          note: "Ver catálogo",
          href: links.whatsapp,
          image: productImages.flange,
        },
      ],
      quote: "Solicitar orçamento",
      catalog: "Abrir catálogo principal",
    },
    linha: {
      eyebrow: "Empresa",
      title: "Onde a Skid Power atende.",
      body:
        "Escritório, fábrica e hub de distribuição organizados para responder com agilidade a projetos industriais no Brasil e no exterior.",
      mapTitle: "Abrir no mapa",
      mapAction: "Abrir no Google Maps",
      locations: [
        {
          region: "São Paulo, Brazil",
          address: "R. Casemiro Martho, 157 - Vila Maria Luiza, Jundiaí - SP",
          role: "Head Office",
          map: maps.headOffice,
        },
        {
          region: "São Paulo, Brazil",
          address: "Av. Pref. Luis Latorre, 4001 - Retiro, Jundiaí - SP",
          role: "Factory",
          map: maps.factory,
        },
        {
          region: "New Jersey, USA",
          address: "66 Elmwood Av. Edison, New Jersey",
          role: "Distribution Hub",
          map: maps.newJersey,
        },
      ],
      clientsTitle: "Alguns clientes que operam com tecnologia Skid Power",
      clients: [
        { name: "Petrobras", image: productImages.clients.petrobras },
        { name: "UFRJ", image: productImages.clients.ufrj },
        { name: "Siemens", image: productImages.clients.siemens },
        { name: "Suzano", image: productImages.clients.suzano },
        { name: "Nitrotec", image: productImages.clients.nitrotec },
        { name: "Outros clientes", text: "+73 outros clientes" },
      ],
    },
    vantagens: {
      eyebrow: "Soluções",
      title: "Engenharia aplicada em campo.",
      body:
        "Soluções Skid Power unem produto, montagem e suporte técnico para transformar especificação em sistema pronto para operar.",
      solutionsTitle: "Frentes de atuação",
      solutionRows: [
        {
          label: "Instrumentação",
          text: "Painéis, skids e linhas montadas com conexões, válvulas e tubings.",
        },
        {
          label: "Aplicação técnica",
          text: "Seleção de família, material, medida, documentação e configuração correta.",
        },
        {
          label: "Confiabilidade",
          text: "Integração com Inpro/Seal para selagem e suporte a equipamentos rotativos.",
        },
      ],
      linkedinCta: "Ver LinkedIn",
      post: {
        href: links.linkedin,
        meta: "Último post público",
      },
    },
    specs: {
      eyebrow: "Tecnologia de selagem",
      title: "Confiabilidade Inpro/Seal para equipamentos rotativos.",
      body:
        "A Skid Power trabalha em conjunto com a Inpro/Seal para difundir tecnologias de proteção de rolamentos e selagem de eixos em equipamentos rotativos.",
      pillars: [
        {
          label: "Extend Bearing Life",
          text: "Proteção permanente para ampliar a vida útil de rolamentos.",
        },
        {
          label: "Eliminate Leakage",
          text: "Soluções de selagem para reduzir vazamentos e custo operacional.",
        },
        {
          label: "Application Support",
          text: "Seleção técnica para bombas, motores, mixers, turbinas e sistemas industriais.",
        },
        {
          label: "Documentation",
          text: "Recursos técnicos e orientação para especificação segura.",
        },
      ],
      rows: [
        { label: "Proteção", value: "Bearing isolators" },
        { label: "Selagem", value: "Complete shaft seals" },
        { label: "Aplicações", value: "Bombas, motores, misturadores e turbinas" },
      ],
      cta: "Falar com engenharia",
      secondary: "Site Inpro/Seal",
    },
  },

  en: {
    nav: {
      valvula: "Home",
      funcao: "Catalogs",
      linha: "Company",
      vantagens: "Solutions",
      specs: "Inpro/Seal",
    },
    social: { youtube: "YouTube", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    hero: {
      eyebrow: "Brazilian Engineering for Global Industry Since 2009",
      titleLead: "Excellence and",
      titleAccent: "quality",
      subtitle:
        "Skid Power develops and manufactures fittings, valves and tubings in Brazil. Together with Inpro-Seal, we bring new sealing technologies to industrial reliability.",
      quote: "Request a quote",
      datasheet: "Catalogs / Datasheets",
      productLinks: [
        { label: "Double Ferrule Fittings", meta: "Superior sealing", image: productImages.fittings, target: "funcao", href: "/fittings" },
        { label: "Valves", meta: "Shut-off and control", image: productImages.valves, target: "funcao" },
        { label: "Instrumentation", meta: "Assemblies and skids", image: productImages.solutions, target: "vantagens" },
        { label: "Inpro/Seal Sealing", meta: "Bearing protection", image: productImages.seal, logo: productImages.inproLogo, target: "specs" },
      ],
    },
    funcao: {
      eyebrow: "Technical catalogs",
      title: "Technical documentation by family.",
      body:
        "Choose a family to open technical documentation, validate dimensions and send a quote request with the right context for the commercial engineering team.",
      catalogLines: [
        { name: "Double Ferrule Fittings", description: "Main family for instrumentation, superior sealing and vibration resistance.", note: "View catalog", href: "/fittings", image: productImages.fittings, primary: true },
        { name: "Valves", description: "Shut-off, control and industrial applications with a direct path to quote.", note: "View datasheet", href: links.valveCatalog, image: productImages.valves },
        { name: "Tubings and accessories", description: "Tubings, adapters, threaded fittings and complementary components.", note: "View datasheet", href: links.whatsapp, image: productImages.tubings },
        { name: "Flanges and assemblies", description: "Components for instrumentation systems, panels and custom skids.", note: "View datasheet", href: links.whatsapp, image: productImages.flange },
      ],
      quote: "Request a quote",
      catalog: "Open main catalog",
    },
    linha: {
      eyebrow: "Company",
      title: "Where Skid Power operates.",
      body:
        "Office, factory and distribution hub organized to respond quickly to industrial projects in Brazil and abroad.",
      mapTitle: "Open map",
      mapAction: "Open in Google Maps",
      locations: [
        { region: "São Paulo, Brazil", address: "R. Casemiro Martho, 157 - Vila Maria Luiza, Jundiaí - SP", role: "Head Office", map: maps.headOffice },
        { region: "São Paulo, Brazil", address: "Av. Pref. Luis Latorre, 4001 - Retiro, Jundiaí - SP", role: "Factory", map: maps.factory },
        { region: "New Jersey, USA", address: "66 Elmwood Av. Edison, New Jersey", role: "Distribution Hub", map: maps.newJersey },
      ],
      clientsTitle: "Selected clients operating with Skid Power technology",
      clients: [
        { name: "Petrobras", image: productImages.clients.petrobras },
        { name: "UFRJ", image: productImages.clients.ufrj },
        { name: "Siemens", image: productImages.clients.siemens },
        { name: "Suzano", image: productImages.clients.suzano },
        { name: "Nitrotec", image: productImages.clients.nitrotec },
        { name: "Other clients", text: "+73 other clients" },
      ],
    },
    vantagens: {
      eyebrow: "Solutions",
      title: "Applied engineering in the field.",
      body:
        "Skid Power solutions combine product, assembly and technical support to turn specification into an operating-ready system.",
      solutionsTitle: "Fields of work",
      solutionRows: [
        { label: "Instrumentation", text: "Panels, skids and assembled lines integrating fittings, valves and tubings." },
        { label: "Application support", text: "Selection of family, material, size, documentation and configuration." },
        { label: "Reliability", text: "Integration with Inpro/Seal for sealing and rotating equipment support." },
      ],
      linkedinCta: "View LinkedIn",
      post: {
        href: links.linkedin,
        meta: "Latest public post",
      },
    },
    specs: {
      eyebrow: "Sealing technology",
      title: "Inpro/Seal reliability for rotating equipment.",
      body:
        "Skid Power works together with Inpro/Seal to bring bearing protection and shaft sealing technologies to rotating equipment.",
      pillars: [
        { label: "Extend Bearing Life", text: "Permanent protection to extend bearing service life." },
        { label: "Eliminate Leakage", text: "Sealing solutions to reduce leaks and operating cost." },
        { label: "Application Support", text: "Technical selection for pumps, motors, mixers, turbines and industrial systems." },
        { label: "Documentation", text: "Technical resources and guidance for safe specification." },
      ],
      rows: [
        { label: "Protection", value: "Bearing isolators" },
        { label: "Sealing", value: "Complete shaft seals" },
        { label: "Applications", value: "Pumps, motors, mixers and turbines" },
      ],
      cta: "Talk to engineering",
      secondary: "Inpro/Seal website",
    },
  },

  es: {
    nav: {
      valvula: "Inicio",
      funcao: "Catálogos",
      linha: "Empresa",
      vantagens: "Soluciones",
      specs: "Inpro/Seal",
    },
    social: { youtube: "YouTube", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    hero: {
      eyebrow: "Brazilian Engineering for Global Industry Since 2009",
      titleLead: "Excelencia y",
      titleAccent: "calidad",
      subtitle:
        "Skid Power desarrolla y fabrica conexiones, válvulas y tubings en Brasil. Junto con Inpro-Seal, difundimos nuevas tecnologías de sellado para la confiabilidad industrial.",
      quote: "Solicitar cotización",
      datasheet: "Catálogos / Datasheets",
      productLinks: [
        { label: "Conexiones Doble Férula", meta: "Superior sealing", image: productImages.fittings, target: "funcao", href: "/fittings" },
        { label: "Válvulas", meta: "Bloqueo y control", image: productImages.valves, target: "funcao" },
        { label: "Instrumentación", meta: "Montajes y skids", image: productImages.solutions, target: "vantagens" },
        { label: "Sellado Inpro/Seal", meta: "Bearing protection", image: productImages.seal, logo: productImages.inproLogo, target: "specs" },
      ],
    },
    funcao: {
      eyebrow: "Catálogos técnicos",
      title: "Documentación técnica por familia.",
      body:
        "Elija una familia para abrir la documentación técnica, validar medidas y enviar una cotización con contexto al equipo de ingeniería comercial.",
      catalogLines: [
        { name: "Conexiones Doble Férula", description: "Familia principal para instrumentación, sellado superior y resistencia a la vibración.", note: "Ver catálogo", href: "/fittings", image: productImages.fittings, primary: true },
        { name: "Válvulas", description: "Bloqueo, control y aplicaciones industriales con camino directo a cotización.", note: "Ver catálogo", href: links.valveCatalog, image: productImages.valves },
        { name: "Tubings y accesorios", description: "Tubos, adaptadores, conexiones roscadas y componentes complementarios.", note: "Ver catálogo", href: links.whatsapp, image: productImages.tubings },
        { name: "Bridas y montajes", description: "Componentes para instrumentación, paneles y skids personalizados.", note: "Ver catálogo", href: links.whatsapp, image: productImages.flange },
      ],
      quote: "Solicitar cotización",
      catalog: "Abrir catálogo principal",
    },
    linha: {
      eyebrow: "Empresa",
      title: "Dónde atiende Skid Power.",
      body:
        "Oficina, fábrica y hub de distribución organizados para responder con agilidad a proyectos industriales en Brasil y en el exterior.",
      mapTitle: "Abrir mapa",
      mapAction: "Abrir en Google Maps",
      locations: [
        { region: "São Paulo, Brazil", address: "R. Casemiro Martho, 157 - Vila Maria Luiza, Jundiaí - SP", role: "Head Office", map: maps.headOffice },
        { region: "São Paulo, Brazil", address: "Av. Pref. Luis Latorre, 4001 - Retiro, Jundiaí - SP", role: "Factory", map: maps.factory },
        { region: "New Jersey, USA", address: "66 Elmwood Av. Edison, New Jersey", role: "Distribution Hub", map: maps.newJersey },
      ],
      clientsTitle: "Algunos clientes que operan con tecnología Skid Power",
      clients: [
        { name: "Petrobras", image: productImages.clients.petrobras },
        { name: "UFRJ", image: productImages.clients.ufrj },
        { name: "Siemens", image: productImages.clients.siemens },
        { name: "Suzano", image: productImages.clients.suzano },
        { name: "Nitrotec", image: productImages.clients.nitrotec },
        { name: "Otros clientes", text: "+73 otros clientes" },
      ],
    },
    vantagens: {
      eyebrow: "Soluciones",
      title: "Ingeniería aplicada en campo.",
      body:
        "Las soluciones Skid Power combinan producto, montaje y soporte técnico para convertir especificación en un sistema listo para operar.",
      solutionsTitle: "Frentes de actuación",
      solutionRows: [
        { label: "Instrumentación", text: "Paneles, skids y líneas montadas integrando conexiones, válvulas y tubings." },
        { label: "Aplicación técnica", text: "Selección de familia, material, medida, documentación y configuración." },
        { label: "Confiabilidad", text: "Integración con Inpro/Seal para sellado y equipos rotativos." },
      ],
      linkedinCta: "Ver LinkedIn",
      post: {
        href: links.linkedin,
        meta: "Último post público",
      },
    },
    specs: {
      eyebrow: "Tecnología de sellado",
      title: "Confiabilidad Inpro/Seal para equipos rotativos.",
      body:
        "Skid Power trabaja junto con Inpro/Seal para difundir tecnologías de protección de rodamientos y sellado de ejes en equipos rotativos.",
      pillars: [
        { label: "Extend Bearing Life", text: "Protección permanente para ampliar la vida útil de rodamientos." },
        { label: "Eliminate Leakage", text: "Soluciones de sellado para reducir fugas y costo operativo." },
        { label: "Application Support", text: "Selección técnica para bombas, motores, mezcladores, turbinas y sistemas industriales." },
        { label: "Documentation", text: "Recursos técnicos y orientación para especificación segura." },
      ],
      rows: [
        { label: "Protección", value: "Bearing isolators" },
        { label: "Sellado", value: "Complete shaft seals" },
        { label: "Aplicaciones", value: "Bombas, motores, mezcladores y turbinas" },
      ],
      cta: "Hablar con ingeniería",
      secondary: "Sitio Inpro/Seal",
    },
  },
};
