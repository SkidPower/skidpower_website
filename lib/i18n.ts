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

export type SlideId = "hero" | "funcao" | "linha" | "iso" | "vantagens" | "specs";

export type IsoCertificateId = "rina" | "iqnet";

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
  href?: string;
  target?: SlideId;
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

export interface IsoCertificateCopy {
  title: string;
  language: string;
  number: string;
}

export interface Dictionary {
  nav: {
    valvula: string;
    funcao: string;
    linha: string;
    iso: string;
    vantagens: string;
    specs: string;
  };
  social: { youtube: string; linkedin: string; whatsapp: string };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleBridge: string;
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
    titleLead: string;
    titleAccent: string;
    body: string;
    mapTitle: string;
    mapAction: string;
    facilityLabel: string;
    facilityMeta: string;
    locations: CompanyLocation[];
    salesLabel: string;
    phoneLabel: string;
    clientsTitle: string;
    clients: ClientLogo[];
  };
  iso: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    facts: SpecRow[];
    details: SpecRow[];
    certificates: Record<IsoCertificateId, IsoCertificateCopy>;
    viewCta: string;
    verifyCta: string;
    stageLabel: string;
    stageMeta: string;
    expand: string;
    openPdf: string;
    close: string;
    previous: string;
    next: string;
    badgeLabel: string;
  };
  vantagens: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    solutionRows: SolutionRow[];
    capabilitiesTab: string;
    updatesTab: string;
    cta: string;
    inproCta: string;
    linkedinCta: string;
    post: SocialPost;
  };
  specs: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    pillars: InproPillar[];
    rows: SpecRow[];
    cta: string;
  };
}

const productImages = {
  fittings: "/assets/s68-realistic.png",
  pipeFittings: "/assets/pipe-fittings/products/k110/black.png",
  valves: "/assets/valves.png",
  tubings: "/assets/tubings.png",
  solutions: "/assets/painel.png",
  skids: "/assets/skid-services/corte_tubo_icon.c012e896.png",
  manifolds: "/assets/manifolds/manifolds-cover.png",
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
    "https://wa.me/551145222237?text=Ol%C3%A1%2C%20quero%20solicitar%20um%20or%C3%A7amento%20com%20a%20Skid%20Power.",
  linkedin: "https://br.linkedin.com/company/skid-power",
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
      funcao: "Produtos",
      linha: "Empresa",
      iso: "ISO 9001",
      vantagens: "Soluções",
      specs: "Inpro/Seal",
    },
    social: { youtube: "YouTube", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    hero: {
      eyebrow: "Brazilian Engineering for Global Industry Since 2009",
      titleLead: "Engenharia que",
      titleBridge: "entrega",
      titleAccent: "excelência.",
      subtitle:
        "Conexões, válvulas e tubings desenvolvidos e fabricados no Brasil para instrumentação, controle de fluidos e confiabilidade industrial.",
      quote: "Solicitar orçamento",
      datasheet: "Conhecer produtos",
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
          href: "/valves",
        },
        {
          label: "Painéis",
          meta: "Instrumentação montada",
          image: productImages.solutions,
          target: "funcao",
          href: "/panels",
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
      title: "Escolha uma linha de produto.",
      body:
        "Acesse as famílias Skid Power para consultar produtos, dimensões e documentação técnica.",
      catalogLines: [
        {
          name: "Conexões Dupla Anilha",
          description: "Vedação superior e resistência à vibração para linhas de instrumentação.",
          note: "Explorar conexões",
          href: "/fittings",
          image: productImages.fittings,
          primary: true,
        },
        {
          name: "Conexões Roscadas",
          description: "Pipe fittings por geometria, dimensão nominal e padrão de rosca.",
          note: "Explorar conexões",
          href: "/pipe-fittings",
          image: productImages.pipeFittings,
        },
        {
          name: "Válvulas",
          description: "Bloqueio e controle para aplicações industriais e de instrumentação.",
          note: "Explorar válvulas",
          href: "/valves",
          image: productImages.valves,
        },
        {
          name: "Tubings",
          description: "Tubos para instrumentação, fornecidos conforme a aplicação e o material.",
          note: "Configurar TU1",
          href: "/tubings",
          image: productImages.tubings,
        },
        {
          name: "Flanges",
          description: "Interfaces flangeadas e componentes para integração de sistemas.",
          note: "Explorar flanges",
          href: "/flanges",
          image: productImages.flange,
        },
        {
          name: "Painéis",
          description: "Instrumentação montada e organizada sob as condições de cada aplicação.",
          note: "Construir um painel",
          href: "/panels",
          image: productImages.solutions,
        },
        {
          name: "Manifolds",
          description: "Soluções compactas para distribuição, bloqueio e instrumentação de fluidos.",
          note: "Consultar linha",
          href: "/manifolds",
          image: productImages.manifolds,
        },
        {
          name: "Serviços Skid Power",
          description: "Coengenharia, projetos especiais e serviços industriais desenvolvidos sob consulta.",
          note: "Explorar serviços",
          href: "/skid-services",
          image: productImages.skids,
        },
      ],
      quote: "Solicitar orçamento",
      catalog: "Catálogos / Datasheets",
    },
    linha: {
      eyebrow: "Empresa",
      titleLead: "Presença",
      titleAccent: "Skid Power.",
      body:
        "Sede, fábrica e distribuição internacional conectadas para atender projetos industriais com agilidade.",
      mapTitle: "Abrir no mapa",
      mapAction: "Abrir no Google Maps",
      facilityLabel: "Fábrica Skid Power",
      facilityMeta: "Jundiaí · São Paulo",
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
      salesLabel: "E-mail de vendas",
      phoneLabel: "Telefone e WhatsApp · Brasil",
      clientsTitle: "Empresas que operam com tecnologia Skid Power",
      clients: [
        { name: "Petrobras", image: productImages.clients.petrobras },
        { name: "UFRJ", image: productImages.clients.ufrj },
        { name: "Siemens", image: productImages.clients.siemens },
        { name: "Suzano", image: productImages.clients.suzano },
        { name: "Nitrotec", image: productImages.clients.nitrotec },
        { name: "Outros clientes", text: "+421 outros clientes" },
      ],
    },
    iso: {
      eyebrow: "Certificação ISO 9001:2015",
      titleLead: "Qualidade",
      titleAccent: "certificada.",
      body:
        "Desde 2019, o Sistema de Gestão da Qualidade da Skid Power é certificado pela RINA conforme a ISO 9001:2015, com reconhecimento internacional IQNet. Processos documentados, auditados periodicamente e orientados à melhoria contínua.",
      facts: [
        { label: "Norma", value: "ISO 9001:2015" },
        { label: "Certificado RINA", value: "39037/19/I" },
        { label: "Registro IQNet", value: "IT-124001" },
        { label: "Válido até", value: "08/12/2028" },
      ],
      details: [
        {
          label: "Escopo certificado",
          value:
            "Comercialização de conexões dupla anilha, válvulas, tubos, mangueiras, protetores de mancais, peças e acessórios.",
        },
        {
          label: "Unidade certificada",
          value: "Av. Prefeito Luis Latorre, 4001 · Vila das Hortências · Jundiaí (SP)",
        },
        {
          label: "Ciclo de certificação",
          value: "Primeira emissão em 09/12/2019 · Recertificação em 01/04/2026",
        },
        {
          label: "Organismo certificador",
          value: "RINA Brasil Serviços Técnicos · Acreditação CGCRE OCS 0052",
        },
      ],
      certificates: {
        rina: {
          title: "Certificado ISO 9001:2015",
          language: "Português · English",
          number: "Nº 39037/19/I",
        },
        iqnet: {
          title: "Certificado IQNet",
          language: "Internacional · English",
          number: "IT-124001",
        },
      },
      viewCta: "Ver certificados",
      verifyCta: "Verificar validade",
      stageLabel: "Certificados vigentes",
      stageMeta: "Válidos até 08/12/2028",
      expand: "Ampliar",
      openPdf: "PDF",
      close: "Fechar",
      previous: "Certificado anterior",
      next: "Próximo certificado",
      badgeLabel: "Conheça a certificação ISO 9001 da Skid Power",
    },
    vantagens: {
      eyebrow: "Soluções",
      titleLead: "Do componente ao",
      titleAccent: "sistema.",
      body:
        "A Skid Power integra engenharia, fabricação e montagem para transformar uma especificação em uma solução pronta para o processo.",
      solutionRows: [
        {
          label: "Engenharia de aplicação",
          text: "Seleção de materiais, medidas, roscas e componentes a partir das condições reais de operação.",
        },
        {
          label: "Painéis e SKIDs",
          text: "Conexões, válvulas e tubings integrados em conjuntos montados e organizados para instalação.",
        },
        {
          label: "Projetos customizados",
          text: "Componentes e configurações desenvolvidos para OEMs, integradores e necessidades especiais.",
        },
        {
          label: "Confiabilidade e selagem",
          text: "Proteção de rolamentos e vedação de eixos com suporte local para tecnologias Inpro/Seal.",
        },
      ],
      capabilitiesTab: "Capacidades",
      updatesTab: "Atualizações",
      cta: "Falar com engenharia",
      inproCta: "Conhecer Inpro/Seal",
      linkedinCta: "Ver LinkedIn",
      post: {
        href: links.linkedin,
        meta: "Último post público",
      },
    },
    specs: {
      eyebrow: "Tecnologia de selagem",
      titleLead: "Proteção permanente.",
      titleAccent: "Vedação completa.",
      body:
        "Com suporte da Skid Power no Brasil, as tecnologias Inpro/Seal protegem equipamentos rotativos contra entrada de contaminantes, perda de lubrificação e vazamentos de processo.",
      pillars: [
        {
          label: "Bearing Isolators",
          text: "Projeto labiríntico sem contato e sem peças de desgaste, desenvolvido para reter lubrificante e bloquear contaminantes.",
        },
        {
          label: "Air Mizer Shaft Seals",
          text: "Vedação sem desgaste para pós, líquidos, polpas e sólidos, capaz de acomodar movimento e desalinhamento do eixo.",
        },
      ],
      rows: [
        { label: "Outras tecnologias", value: "Smart Shaft Grounding · Sentinel FBS" },
        { label: "Aplicações", value: "Bombas, motores, redutores, misturadores, transportadores e turbinas" },
        { label: "Engenharia local", value: "Seleção, aplicação e suporte com a Skid Power" },
      ],
      cta: "Falar com engenharia",
    },
  },

  en: {
    nav: {
      valvula: "Home",
      funcao: "Products",
      linha: "Company",
      iso: "ISO 9001",
      vantagens: "Solutions",
      specs: "Inpro/Seal",
    },
    social: { youtube: "YouTube", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    hero: {
      eyebrow: "Brazilian Engineering for Global Industry Since 2009",
      titleLead: "Engineering built",
      titleBridge: "for",
      titleAccent: "excellence.",
      subtitle:
        "Fittings, valves and tubings developed and manufactured in Brazil for instrumentation, fluid control and industrial reliability.",
      quote: "Request a quote",
      datasheet: "Discover products",
      productLinks: [
        { label: "Double Ferrule Fittings", meta: "Superior sealing", image: productImages.fittings, target: "funcao", href: "/fittings" },
        { label: "Valves", meta: "Shut-off and control", image: productImages.valves, target: "funcao", href: "/valves" },
        { label: "Panels", meta: "Assembled instrumentation", image: productImages.solutions, target: "funcao", href: "/panels" },
        { label: "Inpro/Seal Sealing", meta: "Bearing protection", image: productImages.seal, logo: productImages.inproLogo, target: "specs" },
      ],
    },
    funcao: {
      eyebrow: "Technical catalogs",
      title: "Choose a product line.",
      body:
        "Access Skid Power families to review products, dimensions and technical documentation.",
      catalogLines: [
        { name: "Double Ferrule Fittings", description: "Superior sealing and vibration resistance for instrumentation lines.", note: "Explore fittings", href: "/fittings", image: productImages.fittings, primary: true },
        { name: "Pipe Fittings", description: "Threaded fittings by geometry, nominal size and thread standard.", note: "Explore fittings", href: "/pipe-fittings", image: productImages.pipeFittings },
        { name: "Valves", description: "Shut-off and control for industrial and instrumentation applications.", note: "Explore valves", href: "/valves", image: productImages.valves },
        { name: "Tubings", description: "Instrumentation tubing selected by outside diameter and wall thickness.", note: "Configure TU1", href: "/tubings", image: productImages.tubings },
        { name: "Flanges", description: "Flanged interfaces and components for system integration.", note: "Browse flanges", href: "/flanges", image: productImages.flange },
        { name: "Panels", description: "Assembled instrumentation organized around each application.", note: "Build a panel", href: "/panels", image: productImages.solutions },
        { name: "Manifolds", description: "Compact solutions for fluid distribution, isolation and instrumentation.", note: "View product line", href: "/manifolds", image: productImages.manifolds },
        { name: "Skid Power Services", description: "Co-engineering, special projects and industrial services developed on request.", note: "Explore services", href: "/skid-services", image: productImages.skids },
      ],
      quote: "Request a quote",
      catalog: "Catalogs / Datasheets",
    },
    linha: {
      eyebrow: "Company",
      titleLead: "Skid Power",
      titleAccent: "presence.",
      body:
        "Head office, factory and international distribution connected to serve industrial projects with agility.",
      mapTitle: "Open map",
      mapAction: "Open in Google Maps",
      facilityLabel: "Skid Power Factory",
      facilityMeta: "Jundiaí · São Paulo",
      locations: [
        { region: "São Paulo, Brazil", address: "R. Casemiro Martho, 157 - Vila Maria Luiza, Jundiaí - SP", role: "Head Office", map: maps.headOffice },
        { region: "São Paulo, Brazil", address: "Av. Pref. Luis Latorre, 4001 - Retiro, Jundiaí - SP", role: "Factory", map: maps.factory },
        { region: "New Jersey, USA", address: "66 Elmwood Av. Edison, New Jersey", role: "Distribution Hub", map: maps.newJersey },
      ],
      salesLabel: "Sales email",
      phoneLabel: "Phone and WhatsApp · Brazil",
      clientsTitle: "Companies operating with Skid Power technology",
      clients: [
        { name: "Petrobras", image: productImages.clients.petrobras },
        { name: "UFRJ", image: productImages.clients.ufrj },
        { name: "Siemens", image: productImages.clients.siemens },
        { name: "Suzano", image: productImages.clients.suzano },
        { name: "Nitrotec", image: productImages.clients.nitrotec },
        { name: "Other clients", text: "+421 other clients" },
      ],
    },
    iso: {
      eyebrow: "ISO 9001:2015 certification",
      titleLead: "Certified",
      titleAccent: "quality.",
      body:
        "Since 2019, the Skid Power Quality Management System has been certified by RINA to ISO 9001:2015, with international IQNet recognition. Documented processes, periodically audited and driven by continual improvement.",
      facts: [
        { label: "Standard", value: "ISO 9001:2015" },
        { label: "RINA certificate", value: "39037/19/I" },
        { label: "IQNet number", value: "IT-124001" },
        { label: "Valid until", value: "Dec 8, 2028" },
      ],
      details: [
        {
          label: "Certified scope",
          value:
            "Trade of double ring connections, valves, tubes, hoses, bearing protectors, parts and accessories.",
        },
        {
          label: "Certified site",
          value: "Av. Prefeito Luis Latorre, 4001 · Vila das Hortências · Jundiaí (SP), Brazil",
        },
        {
          label: "Certification cycle",
          value: "First issued on Dec 9, 2019 · Renewed on Apr 1, 2026",
        },
        {
          label: "Certification body",
          value: "RINA Brasil Serviços Técnicos · CGCRE accreditation OCS 0052",
        },
      ],
      certificates: {
        rina: {
          title: "ISO 9001:2015 Certificate",
          language: "Português · English",
          number: "No. 39037/19/I",
        },
        iqnet: {
          title: "IQNet Certificate",
          language: "International · English",
          number: "IT-124001",
        },
      },
      viewCta: "View certificates",
      verifyCta: "Verify validity",
      stageLabel: "Current certificates",
      stageMeta: "Valid until Dec 8, 2028",
      expand: "Enlarge",
      openPdf: "PDF",
      close: "Close",
      previous: "Previous certificate",
      next: "Next certificate",
      badgeLabel: "Explore Skid Power's ISO 9001 certification",
    },
    vantagens: {
      eyebrow: "Solutions",
      titleLead: "From component to",
      titleAccent: "system.",
      body:
        "Skid Power integrates engineering, manufacturing and assembly to turn a specification into a process-ready solution.",
      solutionRows: [
        { label: "Application engineering", text: "Materials, sizes, threads and components selected from actual operating conditions." },
        { label: "Panels & SKIDs", text: "Fittings, valves and tubings integrated into assembled systems organized for installation." },
        { label: "Custom projects", text: "Components and configurations developed for OEMs, integrators and special requirements." },
        { label: "Reliability and sealing", text: "Bearing protection and shaft sealing with local support for Inpro/Seal technologies." },
      ],
      capabilitiesTab: "Capabilities",
      updatesTab: "Updates",
      cta: "Talk to engineering",
      inproCta: "Discover Inpro/Seal",
      linkedinCta: "View LinkedIn",
      post: {
        href: links.linkedin,
        meta: "Latest public post",
      },
    },
    specs: {
      eyebrow: "Sealing technology",
      titleLead: "Permanent protection.",
      titleAccent: "Complete sealing.",
      body:
        "With Skid Power support in Brazil, Inpro/Seal technologies protect rotating equipment against contamination ingress, lubrication loss and process leakage.",
      pillars: [
        { label: "Bearing Isolators", text: "A non-contacting compound labyrinth with no wearing parts, designed to retain lubricant and block contaminants." },
        { label: "Air Mizer Shaft Seals", text: "A non-wearing seal for powders, liquids, slurries and bulk solids that accommodates shaft movement and misalignment." },
      ],
      rows: [
        { label: "Other technologies", value: "Smart Shaft Grounding · Sentinel FBS" },
        { label: "Applications", value: "Pumps, motors, gearboxes, mixers, conveyors and turbines" },
        { label: "Local engineering", value: "Selection, application and support with Skid Power" },
      ],
      cta: "Talk to engineering",
    },
  },

  es: {
    nav: {
      valvula: "Inicio",
      funcao: "Productos",
      linha: "Empresa",
      iso: "ISO 9001",
      vantagens: "Soluciones",
      specs: "Inpro/Seal",
    },
    social: { youtube: "YouTube", linkedin: "LinkedIn", whatsapp: "WhatsApp" },
    hero: {
      eyebrow: "Brazilian Engineering for Global Industry Since 2009",
      titleLead: "Ingeniería que",
      titleBridge: "entrega",
      titleAccent: "excelencia.",
      subtitle:
        "Conexiones, válvulas y tubings desarrollados y fabricados en Brasil para instrumentación, control de fluidos y confiabilidad industrial.",
      quote: "Solicitar cotización",
      datasheet: "Conocer productos",
      productLinks: [
        { label: "Conexiones Doble Férula", meta: "Superior sealing", image: productImages.fittings, target: "funcao", href: "/fittings" },
        { label: "Válvulas", meta: "Bloqueo y control", image: productImages.valves, target: "funcao", href: "/valves" },
        { label: "Paneles", meta: "Instrumentación montada", image: productImages.solutions, target: "funcao", href: "/panels" },
        { label: "Sellado Inpro/Seal", meta: "Bearing protection", image: productImages.seal, logo: productImages.inproLogo, target: "specs" },
      ],
    },
    funcao: {
      eyebrow: "Catálogos técnicos",
      title: "Elija una línea de producto.",
      body:
        "Acceda a las familias Skid Power para consultar productos, dimensiones y documentación técnica.",
      catalogLines: [
        { name: "Conexiones Doble Férula", description: "Sellado superior y resistencia a la vibración para líneas de instrumentación.", note: "Explorar conexiones", href: "/fittings", image: productImages.fittings, primary: true },
        { name: "Conexiones Roscadas", description: "Pipe fittings por geometría, medida nominal y estándar de rosca.", note: "Explorar conexiones", href: "/pipe-fittings", image: productImages.pipeFittings },
        { name: "Válvulas", description: "Bloqueo y control para aplicaciones industriales y de instrumentación.", note: "Explorar válvulas", href: "/valves", image: productImages.valves },
        { name: "Tubings", description: "Tubos de instrumentación seleccionados por diámetro exterior y espesor.", note: "Configurar TU1", href: "/tubings", image: productImages.tubings },
        { name: "Bridas", description: "Interfaces bridadas y componentes para integración de sistemas.", note: "Explorar bridas", href: "/flanges", image: productImages.flange },
        { name: "Paneles", description: "Instrumentación montada y organizada según cada aplicación.", note: "Construir un panel", href: "/panels", image: productImages.solutions },
        { name: "Manifolds", description: "Soluciones compactas para distribución, bloqueo e instrumentación de fluidos.", note: "Consultar línea", href: "/manifolds", image: productImages.manifolds },
        { name: "Servicios Skid Power", description: "Coingeniería, proyectos especiales y servicios industriales desarrollados bajo consulta.", note: "Explorar servicios", href: "/skid-services", image: productImages.skids },
      ],
      quote: "Solicitar cotización",
      catalog: "Catálogos / Datasheets",
    },
    linha: {
      eyebrow: "Empresa",
      titleLead: "Presencia",
      titleAccent: "Skid Power.",
      body:
        "Sede, fábrica y distribución internacional conectadas para atender proyectos industriales con agilidad.",
      mapTitle: "Abrir mapa",
      mapAction: "Abrir en Google Maps",
      facilityLabel: "Fábrica Skid Power",
      facilityMeta: "Jundiaí · São Paulo",
      locations: [
        { region: "São Paulo, Brazil", address: "R. Casemiro Martho, 157 - Vila Maria Luiza, Jundiaí - SP", role: "Head Office", map: maps.headOffice },
        { region: "São Paulo, Brazil", address: "Av. Pref. Luis Latorre, 4001 - Retiro, Jundiaí - SP", role: "Factory", map: maps.factory },
        { region: "New Jersey, USA", address: "66 Elmwood Av. Edison, New Jersey", role: "Distribution Hub", map: maps.newJersey },
      ],
      salesLabel: "Correo de ventas",
      phoneLabel: "Teléfono y WhatsApp · Brasil",
      clientsTitle: "Empresas que operan con tecnología Skid Power",
      clients: [
        { name: "Petrobras", image: productImages.clients.petrobras },
        { name: "UFRJ", image: productImages.clients.ufrj },
        { name: "Siemens", image: productImages.clients.siemens },
        { name: "Suzano", image: productImages.clients.suzano },
        { name: "Nitrotec", image: productImages.clients.nitrotec },
        { name: "Otros clientes", text: "+421 otros clientes" },
      ],
    },
    iso: {
      eyebrow: "Certificación ISO 9001:2015",
      titleLead: "Calidad",
      titleAccent: "certificada.",
      body:
        "Desde 2019, el Sistema de Gestión de la Calidad de Skid Power está certificado por RINA según ISO 9001:2015, con reconocimiento internacional IQNet. Procesos documentados, auditados periódicamente y orientados a la mejora continua.",
      facts: [
        { label: "Norma", value: "ISO 9001:2015" },
        { label: "Certificado RINA", value: "39037/19/I" },
        { label: "Registro IQNet", value: "IT-124001" },
        { label: "Válido hasta", value: "08/12/2028" },
      ],
      details: [
        {
          label: "Alcance certificado",
          value:
            "Comercialización de conexiones de doble férula, válvulas, tubos, mangueras, protectores de rodamientos, piezas y accesorios.",
        },
        {
          label: "Unidad certificada",
          value: "Av. Prefeito Luis Latorre, 4001 · Vila das Hortências · Jundiaí (SP), Brasil",
        },
        {
          label: "Ciclo de certificación",
          value: "Primera emisión el 09/12/2019 · Recertificación el 01/04/2026",
        },
        {
          label: "Organismo certificador",
          value: "RINA Brasil Serviços Técnicos · Acreditación CGCRE OCS 0052",
        },
      ],
      certificates: {
        rina: {
          title: "Certificado ISO 9001:2015",
          language: "Português · English",
          number: "N.º 39037/19/I",
        },
        iqnet: {
          title: "Certificado IQNet",
          language: "Internacional · English",
          number: "IT-124001",
        },
      },
      viewCta: "Ver certificados",
      verifyCta: "Verificar vigencia",
      stageLabel: "Certificados vigentes",
      stageMeta: "Válidos hasta 08/12/2028",
      expand: "Ampliar",
      openPdf: "PDF",
      close: "Cerrar",
      previous: "Certificado anterior",
      next: "Certificado siguiente",
      badgeLabel: "Conozca la certificación ISO 9001 de Skid Power",
    },
    vantagens: {
      eyebrow: "Soluciones",
      titleLead: "Del componente al",
      titleAccent: "sistema.",
      body:
        "Skid Power integra ingeniería, fabricación y montaje para convertir una especificación en una solución lista para el proceso.",
      solutionRows: [
        { label: "Ingeniería de aplicación", text: "Selección de materiales, medidas, roscas y componentes según las condiciones reales de operación." },
        { label: "Paneles y SKIDs", text: "Conexiones, válvulas y tubings integrados en conjuntos montados y organizados para instalación." },
        { label: "Proyectos personalizados", text: "Componentes y configuraciones desarrollados para OEMs, integradores y necesidades especiales." },
        { label: "Confiabilidad y sellado", text: "Protección de rodamientos y sellado de ejes con soporte local para tecnologías Inpro/Seal." },
      ],
      capabilitiesTab: "Capacidades",
      updatesTab: "Actualizaciones",
      cta: "Hablar con ingeniería",
      inproCta: "Conocer Inpro/Seal",
      linkedinCta: "Ver LinkedIn",
      post: {
        href: links.linkedin,
        meta: "Último post público",
      },
    },
    specs: {
      eyebrow: "Tecnología de sellado",
      titleLead: "Protección permanente.",
      titleAccent: "Sellado completo.",
      body:
        "Con soporte de Skid Power en Brasil, las tecnologías Inpro/Seal protegen equipos rotativos contra contaminación, pérdida de lubricación y fugas de proceso.",
      pillars: [
        { label: "Bearing Isolators", text: "Laberinto compuesto sin contacto ni piezas de desgaste, diseñado para retener lubricante y bloquear contaminantes." },
        { label: "Air Mizer Shaft Seals", text: "Sellado sin desgaste para polvos, líquidos, lodos y sólidos que admite movimiento y desalineación del eje." },
      ],
      rows: [
        { label: "Otras tecnologías", value: "Smart Shaft Grounding · Sentinel FBS" },
        { label: "Aplicaciones", value: "Bombas, motores, reductores, mezcladores, transportadores y turbinas" },
        { label: "Ingeniería local", value: "Selección, aplicación y soporte con Skid Power" },
      ],
      cta: "Hablar con ingeniería",
    },
  },
};
