/**
 * Todo o conteúdo do portfólio vive aqui. Edite este arquivo para atualizar textos,
 * links e experiências sem mexer nos componentes.
 */

export const profile = {
  name: "Deivison Oliveira Costa",
  shortName: "Deivison",
  displayName: "Deivison Costa",
  role: "Desenvolvedor Full Stack Sênior",
  headline: "Backend em TypeScript (Node.js, NestJS) e Java (Spring), frontend em React e Angular",
  location: "Ribeirão Preto, SP, Brasil",
  yearsOfExperience: 7,
  careerStart: 2019,
  email: "deivisonbambui@gmail.com",
  phone: "+55 (37) 99915-3816",
  whatsapp: "https://wa.me/5537999153816",
  linkedin: "https://linkedin.com/in/deivison-costa",
  linkedinHandle: "in/deivison-costa",
  github: "https://github.com/Deivison-Costa",
  githubHandle: "Deivison-Costa",
  cv: "/cv-deivison-oliveira-costa.pdf",
  summary:
    "Desenvolvedor Full Stack Sênior com cerca de 7 anos de experiência, com foco em backend com TypeScript (Node.js, NestJS) e Java (Spring) e frontend em React e Angular. Atuação em genômica e bioinformática, IoT, rastreamento veicular, pagamentos e e-commerce.",
  languages: [
    { name: "Português", level: "nativo" },
    { name: "Inglês", level: "avançado" },
  ],
} as const;

export type IconRef = { brand: string } | { ui: string } | { text: string };

export interface SkillGroup {
  id: string;
  label: string;
  items: { name: string; icon?: string }[];
}

/** `icon` = slug do simple-icons (sem o prefixo "si"). */
export const skills: SkillGroup[] = [
  {
    id: "languages",
    label: "Linguagens",
    items: [
      { name: "TypeScript", icon: "typescript" },
      { name: "Java", icon: "openjdk" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "Kotlin", icon: "kotlin" },
      { name: "PHP", icon: "php" },
      { name: "SQL" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Django", icon: "django" },
      { name: "Laravel", icon: "laravel" },
      { name: "APIs REST" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend / Mobile",
    items: [
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
      { name: "React Native", icon: "react" },
      { name: "Android", icon: "android" },
      { name: "Shopify Liquid", icon: "shopify" },
    ],
  },
  {
    id: "databases",
    label: "Bancos de dados",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "InfluxDB", icon: "influxdb" },
      { name: "NoSQL", icon: "mongodb" },
    ],
  },
  {
    id: "messaging",
    label: "Mensageria / IoT",
    items: [
      { name: "RabbitMQ", icon: "rabbitmq" },
      { name: "MQTT", icon: "mqtt" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud e DevOps",
    items: [
      { name: "GCP", icon: "googlecloud" },
      { name: "AWS" },
      { name: "OCI" },
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Jenkins", icon: "jenkins" },
      { name: "Ansible", icon: "ansible" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
  {
    id: "observability",
    label: "Observabilidade",
    items: [
      { name: "Prometheus", icon: "prometheus" },
      { name: "Grafana", icon: "grafana" },
      { name: "ELK Stack", icon: "elasticstack" },
    ],
  },
  {
    id: "testing",
    label: "Testes",
    items: [
      { name: "Vitest", icon: "vitest" },
      { name: "Playwright" },
      { name: "JUnit", icon: "junit5" },
      { name: "Mockito" },
    ],
  },
  {
    id: "data",
    label: "Dados e IA",
    items: [
      { name: "Visão computacional" },
      { name: "OpenCV", icon: "opencv" },
      { name: "Nextflow", icon: "nextflow" },
      { name: "Google Analytics", icon: "googleanalytics" },
    ],
  },
  {
    id: "architecture",
    label: "Arquitetura",
    items: [{ name: "DDD" }, { name: "MVVM" }, { name: "MVC" }, { name: "CI/CD" }],
  },
];

export interface Experience {
  role: string;
  company: string;
  sector: string;
  location: string;
  mode: "Presencial" | "Híbrido" | "Remoto";
  start: string;
  end: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    role: "Desenvolvedor Full Stack Sênior",
    company: "ByMyCell – Genômica Simplificada",
    sector: "Genômica",
    location: "Ribeirão Preto, SP",
    mode: "Presencial",
    start: "07/2024",
    end: "Atual",
    current: true,
    bullets: [
      "Desenvolvo aplicações laboratoriais e de georreferenciamento para genômica, com backend em NestJS/Node.js e FastAPI e frontend em React.",
      "Implementei testes automatizados com Vitest, bancos de dados MySQL e PostgreSQL e mensageria com RabbitMQ.",
      "Mantenho a infraestrutura em nuvem (GCP, OCI) e automatizei os deploys com Docker e GitHub Actions.",
    ],
    stack: ["NestJS", "FastAPI", "React", "RabbitMQ", "PostgreSQL", "MySQL", "Vitest", "GCP", "OCI", "Docker"],
  },
  {
    role: "Desenvolvedor Full Stack Sênior",
    company: "Hub XP",
    sector: "E-commerce",
    location: "São Paulo, SP",
    mode: "Híbrido",
    start: "07/2026",
    end: "08/2026",
    bullets: [
      "Auditei a performance de 3 plataformas de e-commerce.",
      "Customizei temas Shopify em Liquid e JavaScript.",
      "Configurei scripts de automação no Google Tag Manager (GTM).",
      "Cruzei dados do Google Analytics com o Shopify Admin.",
    ],
    stack: ["Shopify Liquid", "JavaScript", "GTM", "Google Analytics"],
  },
  {
    role: "Desenvolvedor Full Stack Sênior",
    company: "Nova GPS Tecnologia",
    sector: "Rastreamento veicular",
    location: "São Paulo, SP",
    mode: "Híbrido",
    start: "03/2026",
    end: "07/2026",
    bullets: [
      "Desenvolvi e mantive aplicações web e mobile da 4ª maior plataforma de rastreamento veicular do Brasil (Laravel, Java, React Native).",
      "Planejei e desenhei a arquitetura de ingestão de dados em conjunto com o tech lead, em pair programming.",
      "Desenvolvi módulos de pagamento multi-gateway (Banco Inter, Asaas, PayPal, Stripe).",
      "Modelei bancos de séries temporais para dados georreferenciados com InfluxDB.",
      "Mantive sistemas legados em Laravel baseados em GPSWOX.",
      "Automatizei rotinas e mantive a infraestrutura em nuvem (Kubernetes, Vercel, GitHub Actions).",
    ],
    stack: ["Laravel", "Java", "React Native", "InfluxDB", "Stripe", "Kubernetes", "Vercel"],
  },
  {
    role: "Desenvolvedor Full Stack Pleno",
    company: "BlackGenn",
    sector: "Bioinformática",
    location: "Ribeirão Preto, SP",
    mode: "Remoto",
    start: "07/2025",
    end: "05/2026",
    bullets: [
      "Desenvolvi aplicações web de suporte à bioinformática (NestJS, React, RabbitMQ, Nextflow, Docker, GCP).",
      "Construí testes unitários, de integração e end-to-end (Vitest, Playwright).",
    ],
    stack: ["NestJS", "React", "RabbitMQ", "Nextflow", "Docker", "GCP", "Vitest", "Playwright"],
  },
  {
    role: "Cientista de Dados Líder",
    company: "Fundação Arthur Bernardes – FUNARBE",
    sector: "Visão computacional",
    location: "Viçosa, MG",
    mode: "Remoto",
    start: "08/2024",
    end: "08/2025",
    bullets: [
      "Coordenei o desenvolvimento do Pipe+, sistema independente de processamento e análise de dados para reconhecimento facial.",
      "Modelei e integrei modelos de visão computacional a sistemas web (Django, OpenCV, AWS, Docker).",
      "Conduzi testes, validação e documentação dos modelos.",
      "Implementei o pipeline de CI/CD e conduzi a implantação em staging e produção.",
    ],
    stack: ["Python", "Django", "OpenCV", "AWS", "Docker", "CI/CD"],
  },
  {
    role: "Desenvolvedor DevOps Pleno",
    company: "Agrisoft Solutions D&R",
    sector: "Infraestrutura",
    location: "Bambuí, MG",
    mode: "Presencial",
    start: "12/2023",
    end: "07/2024",
    bullets: [
      "Estruturei e melhorei processos internos de infraestrutura e automação.",
      "Reestruturei bancos de dados não relacionais (NoSQL) e automatizei a configuração de servidores com Ansible.",
      "Implantei monitoramento de logs e métricas com ELK Stack (Elasticsearch, Logstash, Kibana), Prometheus e Grafana.",
      "Implementei pipelines de CI/CD com Jenkins e ambientes de desenvolvimento com Docker e Kubernetes.",
    ],
    stack: ["Ansible", "ELK Stack", "Prometheus", "Grafana", "Jenkins", "Docker", "Kubernetes"],
  },
  {
    role: "Desenvolvedor Full Stack Pleno",
    company: "Agrisoft Solutions D&R",
    sector: "IoT",
    location: "Bambuí, MG",
    mode: "Presencial",
    start: "05/2023",
    end: "12/2023",
    bullets: [
      "Desenvolvi serviços para IoT com Java, NestJS, MQTT/MQTTS e RabbitMQ.",
      "Migrei sistemas legados de Spring Boot para NestJS e criei interfaces em React.",
    ],
    stack: ["Java", "NestJS", "MQTT", "RabbitMQ", "Spring Boot", "React"],
  },
  {
    role: "Desenvolvedor Full Stack Júnior",
    company: "IFMG – Campus Bambuí (AVA Moodle)",
    sector: "Educação",
    location: "Bambuí, MG",
    mode: "Remoto",
    start: "05/2021",
    end: "05/2023",
    bullets: [
      "Desenvolvi e aprimorei o AVA-IFMG-BI, ambiente virtual de aprendizagem do campus baseado em Moodle.",
      "Criei plugins Moodle em PHP e temas personalizados (Shadow DOM, CSS tokens), com melhorias de UX/UI e aplicação da identidade visual institucional.",
      "Integrei a plataforma a sistemas acadêmicos e SSO (OAuth, LDAP) por meio de serviços web e APIs REST.",
    ],
    stack: ["PHP", "Moodle", "OAuth", "LDAP", "APIs REST"],
  },
  {
    role: "Engenheiro de Software (Freelancer)",
    company: "Yodlee – FinApps",
    sector: "Fintech",
    location: "Sacramento, CA, EUA",
    mode: "Remoto",
    start: "02/2021",
    end: "05/2021",
    bullets: [
      "Desenvolvi e integrei formulários de relatórios para uma empresa fintech, como consultor.",
      "Criei componentes React para o sistema existente, integrados a serviços backend em Java (Spring Framework).",
    ],
    stack: ["React", "Java", "Spring"],
  },
  {
    role: "Desenvolvedor Java Júnior",
    company: "BHS",
    sector: "Mobile corporativo",
    location: "Belo Horizonte, MG",
    mode: "Híbrido",
    start: "02/2020",
    end: "02/2021",
    bullets: [
      "Desenvolvi e mantive aplicativos Android (Kotlin, Java) para os segmentos corporativo e financeiro.",
      "Apliquei os padrões MVVM, MVC e DDD orientados às regras de negócio.",
      "Escrevi testes unitários e de interface (JUnit, Mockito).",
      "Configurei CI/CD com Bitrise e monitoramento com Firebase e Fabric.",
    ],
    stack: ["Kotlin", "Java", "Android", "JUnit", "Mockito", "Bitrise", "Firebase"],
  },
  {
    role: "Estagiário em Desenvolvimento Java",
    company: "BHS",
    sector: "Mobile corporativo",
    location: "Belo Horizonte, MG",
    mode: "Presencial",
    start: "11/2019",
    end: "02/2020",
    bullets: [
      "Conduzi estudo de caso para cliente, traduzindo regras de negócio em documentação técnica e plano arquitetural; a proposta foi destaque na apresentação aos stakeholders.",
      "Desenvolvi pacotes Java para Android voltados ao MVP.",
    ],
    stack: ["Java", "Android"],
  },
];

export const education = [
  {
    course: "Bacharelado em Engenharia de Computação",
    school: "IFMG – Campus Bambuí",
    location: "Bambuí, MG",
    start: "01/2020",
    end: "01/2025",
  },
  {
    course: "Técnico em Informática Integrado ao Ensino Médio",
    school: "IFMG – Campus Bambuí",
    location: "Bambuí, MG",
    start: "02/2017",
    end: "12/2019",
  },
];

export interface Highlight {
  id: string;
  tag: string;
  title: string;
  company: string;
  description: string;
  color: "lilac" | "green" | "amber" | "blue";
  icon: "scan" | "dna" | "route" | "signal";
}

export const highlights: Highlight[] = [
  {
    id: "pipe",
    tag: "Visão computacional",
    title: "Pipe+",
    company: "FUNARBE",
    description:
      "Coordenei o sistema de reconhecimento facial da FUNARBE. Os modelos em OpenCV rodam dentro de aplicações Django, com CI/CD e deploy na AWS.",
    color: "lilac",
    icon: "scan",
  },
  {
    id: "genomics",
    tag: "Genômica",
    title: "Software para laboratórios",
    company: "ByMyCell · BlackGenn",
    description:
      "Aplicações web para laboratórios de genômica e bioinformática, feitas com NestJS, FastAPI e React. As análises rodam em pipelines Nextflow.",
    color: "green",
    icon: "dna",
  },
  {
    id: "tracking",
    tag: "Rastreamento veicular",
    title: "Plataforma de rastreamento",
    company: "Nova GPS",
    description:
      "Trabalhei na 4ª maior plataforma de rastreamento veicular do Brasil: ingestão de dados, séries temporais no InfluxDB e pagamentos com Banco Inter, Asaas, PayPal e Stripe.",
    color: "amber",
    icon: "route",
  },
  {
    id: "iot",
    tag: "IoT e DevOps",
    title: "IoT e monitoramento",
    company: "Agrisoft",
    description:
      "Escrevi serviços IoT com MQTT e RabbitMQ e migrei sistemas de Spring Boot para NestJS. Depois, como DevOps, montei o monitoramento com ELK, Prometheus e Grafana.",
    color: "blue",
    icon: "signal",
  },
];

export const faq = [
  {
    q: "Qual é a sua stack principal?",
    a: "No backend, principalmente TypeScript (Node.js e NestJS) e Java (Spring); no frontend, React e Angular. Também entrego em Python (FastAPI, Django), Kotlin (Android) e PHP (Laravel).",
  },
  {
    q: "Em quais setores você já trabalhou?",
    a: "Genômica e bioinformática, IoT, rastreamento veicular, pagamentos, e-commerce, educação, fintech e mobile corporativo.",
  },
  {
    q: "Você cuida da infraestrutura também?",
    a: "Sim. Já mantive ambientes em GCP, AWS e OCI com Docker e Kubernetes, automatizei deploys com GitHub Actions e Jenkins, configurei servidores com Ansible e montei observabilidade com Prometheus, Grafana e ELK.",
  },
  {
    q: "Já liderou projetos?",
    a: "Sim. Na FUNARBE, coordenei o Pipe+, um sistema de reconhecimento facial. Fiquei responsável pelos modelos, pelos testes, pela documentação e pelo CI/CD, até a implantação em produção.",
  },
  {
    q: "Trabalha remoto?",
    a: "Já atuei nos modelos remoto, híbrido e presencial, inclusive como consultor remoto para uma fintech dos EUA. Estou baseado em Ribeirão Preto, SP.",
  },
  {
    q: "Qual é a sua formação?",
    a: "Bacharel em Engenharia de Computação e Técnico em Informática, ambos pelo IFMG – Campus Bambuí. Português nativo e inglês avançado.",
  },
];

export const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#stack", label: "Stack" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#contato", label: "Contato" },
];

/** Cores de marca por nome de tecnologia (para chips com logo). */
export const techIcon: Record<string, string> = Object.fromEntries(
  skills.flatMap((group) => group.items.filter((item) => item.icon).map((item) => [item.name, item.icon!])),
);
Object.assign(techIcon, {
  Java: "openjdk",
  Spring: "spring",
  Moodle: "moodle",
  Stripe: "stripe",
  Firebase: "firebase",
  Bitrise: "bitrise",
  GTM: "googletagmanager",
});
