export type Locale = "en" | "pt-BR";

export const SITE = {
  name: "Raphael Borges",
  fullName: "Raphael do Nascimento Borges",
  domain: "r11s.com.br",
  url: "https://r11s.com.br",
  email: "raphael@r11s.com.br",
  github: "https://github.com/Rapha-Borges",
  linkedin: "https://www.linkedin.com/in/raphael-do-nascimento-borges/",
  devto: "https://dev.to/raphaborges",
} as const;

export const SECTIONS = [
  "work",
  "approach",
  "career",
  "education",
  "writing",
  "tools",
  "contact",
] as const;

export interface Copy {
  htmlLang: Locale;
  ogLocale: string;
  pageTitle: string;
  pageDesc: string;
  sidebarLabel: string;
  tocLabel: string;
  mtocLabel: string;
  controlsLabel: string;
  opensNewTab: string;
  starsLabel: string;
  verificationCol: string;
  toDark: string;
  toLight: string;
  darkLabel: string;
  lightLabel: string;
  themeChangedDark: string;
  themeChangedLight: string;
  copyAria: string;
  copyFallback: string;
  backTop: string;
  skip: string;
  sideRole: string;
  location: string;
  kicker: string;
  headline: string;
  lede: string;
  ctaWork: string;
  ctaMail: string;
  workTitle: string;
  workIntro: string;
  problem: string;
  decisions: string;
  evidence: string;
  open: string;
  diagramLabel: string;
  diagramDesc: string;
  diagramCaption: string;
  approachTitle: string;
  about1: string;
  about2: string;
  careerTitle: string;
  eduTitle: string;
  current: string;
  certsTitle: string;
  credsSummary: string;
  cert: string;
  issuer: string;
  date: string;
  verify: string;
  programsTitle: string;
  writingTitle: string;
  writingIntro: string;
  toolsTitle: string;
  contactTitle: string;
  contactText: string;
  copy: string;
  copied: string;
  footer: string;
  toc: string[];
  mtoc: string[];
  ledger: [string, string][];
}

export const COPY: Record<Locale, Copy> = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    pageTitle: "Raphael Borges — DevOps, Observability & Cloud Infrastructure Engineer",
    pageDesc:
      "Raphael Borges — DevOps, Observability & Cloud Infrastructure Engineer in Porto Alegre, Brazil. Observability with Datadog, multi-cloud (AWS, Azure, GCP, OCI), Kubernetes, GitOps, and IaC.",
    sidebarLabel: "Profile summary",
    tocLabel: "Table of contents",
    mtocLabel: "Section navigation",
    controlsLabel: "Language and theme controls",
    opensNewTab: "opens in a new tab",
    starsLabel: "stars",
    verificationCol: "Verification",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    darkLabel: "dark",
    lightLabel: "light",
    themeChangedDark: "Dark theme enabled",
    themeChangedLight: "Light theme enabled",
    copyAria: "Copy email address raphael@r11s.com.br",
    copyFallback: "Copy email: raphael@r11s.com.br",
    backTop: "Top",
    skip: "Skip to content",
    sideRole: "DevOps, Observability & Cloud Infrastructure Engineer",
    location: "Porto Alegre, RS · Brazil",
    kicker: "DevOps, Observability & Cloud Infrastructure Engineer",
    headline: "Reliable systems start with understanding what they are trying to tell you.",
    lede: "I'm Raphael Borges. I've worked with Linux for more than 15 years and now put that foundation to work in observability — with Datadog at the center of my daily work — and in multi-cloud infrastructure across AWS, Azure, GCP, and OCI, built on Kubernetes, GitOps, and Infrastructure as Code. In the open-source community, I maintain oke-free, co-authored Descomplicando Kubernetes, and help organize DevOpsDays.",
    ctaWork: "See selected work",
    ctaMail: "Send an email",
    workTitle: "Selected work",
    workIntro: "Open projects born from real problems — that other people ended up using.",
    problem: "The problem",
    decisions: "What I built",
    evidence: "Outcome",
    open: "Repository",
    diagramLabel:
      "oke-free architecture: OpenTofu and oke-action provisioning a VCN, managed OKE control plane, and ARM64 nodes within OCI Always Free.",
    diagramDesc:
      "Flow diagram showing OpenTofu HCL and oke-action provisioning an Oracle Cloud Always Free VCN with subnets and route tables, connecting a managed OKE Kubernetes control plane to ARM64 Ampere A1 worker nodes with container-oke-free.",
    diagramCaption: "Fig. 01 — Declarative topology of oke-free inside Oracle Cloud Always Free.",
    approachTitle: "How I work",
    about1:
      "I always start from how the system actually behaves in production: kernel, DNS, network, all the way up to orchestration. Well-structured telemetry — in Datadog, Prometheus, Grafana — is what turns an incident from guesswork into investigation.",
    about2:
      "I prefer lean, declarative architectures that are easy to debug at 3 a.m. A postgraduate specialization in DevOps & Continuous Software Engineering (PUC Minas) and a degree in Systems Analysis and Development (UNINTER) gave that practice structure; the open-source community is where it gets tested.",
    careerTitle: "Career",
    eduTitle: "Education",
    current: "current",
    certsTitle: "Certifications",
    credsSummary: "CKA · 2× AWS · 6× OCI · 1× Azure · 1× Datadog · 1× GitHub · 1× Kyverno",
    cert: "Certification",
    issuer: "Issuer",
    date: "Issued / valid until",
    verify: "Verify",
    programsTitle: "Additional technical training",
    writingTitle: "Writing, books & community",
    writingIntro: "Documenting what I learn is part of the job, not an extra.",
    toolsTitle: "Everyday tools",
    contactTitle: "Let's talk",
    contactText:
      "I enjoy exchanging ideas on observability, cloud architecture, Kubernetes, and open projects. I'm also open to good opportunities in DevOps and SRE engineering.",
    copy: "copy",
    copied: "Email copied",
    footer: "Porto Alegre, RS · static site, open source, GitHub Pages",
    toc: [
      "Selected work",
      "How I work",
      "Career",
      "Education",
      "Writing & community",
      "Tools",
      "Contact",
    ],
    mtoc: [
      "01 Work",
      "02 Approach",
      "03 Career",
      "04 Education",
      "05 Writing",
      "06 Stack",
      "07 Contact",
    ],
    ledger: [
      ["15+", "years of Linux in production"],
      ["901★", "oke-free on GitHub, 357 forks"],
      ["12", "official certifications, including CKA"],
      ["2", "DevOpsDays editions co-organized"],
    ],
  },
  "pt-BR": {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    pageTitle: "Raphael Borges — DevOps, Observability & Cloud Infrastructure Engineer",
    pageDesc:
      "Raphael Borges: DevOps, Observability & Cloud Infrastructure Engineer em Porto Alegre. Observabilidade com Datadog, multi-cloud (AWS, Azure, GCP, OCI), Kubernetes, GitOps e IaC.",
    sidebarLabel: "Resumo do perfil",
    tocLabel: "Índice",
    mtocLabel: "Navegação por seções",
    controlsLabel: "Controles de idioma e tema",
    opensNewTab: "abre em nova aba",
    starsLabel: "estrelas",
    verificationCol: "Verificação",
    toDark: "Alternar para tema escuro",
    toLight: "Alternar para tema claro",
    darkLabel: "escuro",
    lightLabel: "claro",
    themeChangedDark: "Tema escuro ativado",
    themeChangedLight: "Tema claro ativado",
    copyAria: "Copiar endereço de e-mail raphael@r11s.com.br",
    copyFallback: "Copie o e-mail: raphael@r11s.com.br",
    backTop: "Topo",
    skip: "Pular para o conteúdo",
    sideRole: "DevOps, Observability & Cloud Infrastructure Engineer",
    location: "Porto Alegre, RS · Brasil",
    kicker: "DevOps, Observability & Cloud Infrastructure Engineer",
    headline: "Sistemas confiáveis começam por entender o que eles estão tentando dizer.",
    lede: "Sou Raphael Borges. Trabalho com Linux há mais de 15 anos e hoje coloco essa base a serviço da observabilidade, com Datadog no centro do meu dia a dia, e de arquiteturas de infraestrutura multi-cloud em AWS, Azure, GCP e OCI, sustentadas por Kubernetes, GitOps e Infraestrutura como Código. Na comunidade open source, mantenho o oke-free, sou coautor de Descomplicando Kubernetes e ajudo a organizar o DevOpsDays.",
    ctaWork: "Ver trabalho selecionado",
    ctaMail: "Escrever um e-mail",
    workTitle: "Trabalho selecionado",
    workIntro: "Projetos abertos que nasceram de problemas reais e que outras pessoas passaram a usar.",
    problem: "O problema",
    decisions: "O que foi feito",
    evidence: "Resultado",
    open: "Repositório",
    diagramLabel:
      "Arquitetura do oke-free: OpenTofu e oke-action provisionando VCN, control plane gerenciado OKE e nós ARM64 na cota Always Free da OCI.",
    diagramDesc:
      "Diagrama de fluxo mostrando OpenTofu HCL e oke-action provisionando uma VCN Always Free na Oracle Cloud com sub-redes e tabelas de rotas, conectando o control plane gerenciado OKE aos nós worker ARM64 Ampere A1 com container-oke-free.",
    diagramCaption: "Fig. 01: Topologia declarativa do oke-free na cota Always Free da Oracle Cloud.",
    approachTitle: "Como eu trabalho",
    about1:
      "Começo sempre pelo comportamento real do sistema em produção: kernel, DNS, rede, até chegar na orquestração. Telemetria bem estruturada, com Datadog, Prometheus e Grafana, é o que transforma um incidente de adivinhação em investigação.",
    about2:
      "Prefiro arquiteturas enxutas, declarativas e fáceis de depurar às três da manhã. A pós-graduação em DevOps & Engenharia de Software Contínua (PUC Minas) e a graduação em Análise e Desenvolvimento de Sistemas (UNINTER) organizaram essa prática; a comunidade open source é onde ela é colocada à prova.",
    careerTitle: "Carreira",
    eduTitle: "Formação",
    current: "atual",
    certsTitle: "Certificações",
    credsSummary: "CKA · 2× AWS · 6× OCI · 1× Azure · 1× Datadog · 1× GitHub · 1× Kyverno",
    cert: "Certificação",
    issuer: "Emissor",
    date: "Emissão / validade",
    verify: "Verificar",
    programsTitle: "Formação técnica complementar",
    writingTitle: "Escrita, livros e comunidade",
    writingIntro: "Documentar o que aprendi é parte do trabalho, não um extra.",
    toolsTitle: "Ferramentas de trabalho",
    contactTitle: "Vamos conversar",
    contactText:
      "Gosto de trocar ideias sobre observabilidade, arquitetura cloud, Kubernetes e projetos abertos. Também estou atento a boas oportunidades em engenharia DevOps e SRE.",
    copy: "copiar",
    copied: "E-mail copiado",
    footer: "Porto Alegre, RS · site estático, código aberto, GitHub Pages",
    toc: [
      "Trabalho selecionado",
      "Como eu trabalho",
      "Carreira",
      "Formação",
      "Escrita & comunidade",
      "Ferramentas",
      "Contato",
    ],
    mtoc: [
      "01 Trabalho",
      "02 Método",
      "03 Carreira",
      "04 Formação",
      "05 Escrita",
      "06 Stack",
      "07 Contato",
    ],
    ledger: [
      ["15+", "anos de Linux em produção"],
      ["901★", "oke-free no GitHub, 357 forks"],
      ["12", "certificações oficiais, incluindo CKA"],
      ["2", "edições do DevOpsDays na organização"],
    ],
  },
};

export const FEATURE = {
  name: "oke-free",
  url: "https://github.com/Rapha-Borges/oke-free",
  side: { label: "oke-action", url: "https://github.com/Rapha-Borges/oke-action" },
  stats: ["901★", "357 forks", "GPL-3.0", "OpenTofu · OCI · OKE"],
  content: {
    en: {
      tagline: "A real, free, permanent Kubernetes cluster on Oracle Cloud.",
      problem:
        "Kind and Minikube don't reproduce cloud networking, load balancers, ingress, or ARM nodes. And paying for a managed cluster just to study or run community projects doesn't add up.",
      decisions: [
        "HCL modules compatible with OpenTofu and Terraform that provision VCN, subnets, routing, and an OKE cluster inside the Always Free quota.",
        "ARM nodes within the permanent free tier plus a helper image (container-oke-free) to standardize operator tooling.",
        "Lifecycle automated through a dedicated GitHub Action, oke-action.",
      ],
      evidence: [
        "901 stars and 357 forks, actively maintained into 2026.",
        "Launch live stream and API Key authentication guide on YouTube.",
        'Presented live during <a class="link focus" href="https://www.youtube.com/watch?v=i8C-k7D07K4" target="_blank" rel="noopener noreferrer">LINUXtips’ Mês do Kubernetes stream <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a> (9.4k+ views and 1.4k likes on YouTube).',
      ],
    },
    "pt-BR": {
      tagline: "Um cluster Kubernetes de verdade, gratuito e permanente, na Oracle Cloud.",
      problem:
        "Kind e Minikube não reproduzem rede cloud, load balancers, ingress e nós ARM. E manter um cluster gerenciado pago só para estudar ou rodar projetos comunitários não fecha a conta.",
      decisions: [
        "Módulos HCL compatíveis com OpenTofu e Terraform que provisionam VCN, sub-redes, rotas e um cluster OKE dentro da cota Always Free.",
        "Nós ARM dentro do limite gratuito permanente e uma imagem auxiliar (container-oke-free) para padronizar o ambiente de quem opera.",
        "Ciclo de vida automatizado por uma GitHub Action própria, o oke-action.",
      ],
      evidence: [
        "901 estrelas e 357 forks, com manutenção ativa até 2026.",
        "Live de lançamento e guia de autenticação por API Key no YouTube.",
        'Apresentado ao vivo na <a class="link focus" href="https://www.youtube.com/watch?v=i8C-k7D07K4" target="_blank" rel="noopener noreferrer">live do Mês do Kubernetes da LINUXtips <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a> (9,4 mil+ visualizações e 1,4 mil likes no YouTube).',
      ],
    },
  },
};

export interface ProjectItem {
  name: string;
  meta: string;
  url: string;
  side: { label: string; url: string };
  content: Record<Locale, { line: string; body: string[] }>;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "Descomplicando Kubernetes & Prometheus",
    meta: "LINUXtips · open books",
    url: "https://github.com/Rapha-Borges/DescomplicandoKubernetes",
    side: {
      label: "giropops-senhas (52★)",
      url: "https://github.com/Rapha-Borges/LINUXtips-giropops-senhas",
    },
    content: {
      en: {
        line: "Co-author and technical reviewer of the leading open Kubernetes book in Portuguese.",
        body: [
          "Co-author of Descomplicando Kubernetes (badtuxx/DescomplicandoKubernetes).",
          "Structural updates, link fixes, and technical review on Descomplicando Prometheus.",
          "Open PICK study repositories (14★) and the LINUXtips-giropops-senhas lab (52★).",
        ],
      },
      "pt-BR": {
        line: "Coautoria e revisão técnica do principal livro aberto sobre Kubernetes em português.",
        body: [
          "Coautor de Descomplicando Kubernetes (badtuxx/DescomplicandoKubernetes).",
          "Atualizações estruturais, correções de links e revisão técnica em Descomplicando Prometheus.",
          "Repositórios abertos de estudo do PICK (14★) e o lab LINUXtips-giropops-senhas (52★).",
        ],
      },
    },
  },
  {
    name: "mdBook-action & mdBookCLI",
    meta: "CI/CD · GitHub Actions",
    url: "https://github.com/Rapha-Borges/mdBook-action",
    side: {
      label: "mdBookCLI (6★)",
      url: "https://github.com/Rapha-Borges/mdbookcli",
    },
    content: {
      en: {
        line: "Publish an mdBook technical book with a single workflow.",
        body: [
          "Docker-based Action using git worktree to deploy to gh-pages without touching main — submitted to the Dev.to CI/CD Hackathon 2023.",
          "mdBookCLI (6★) and modelo-mdbook (4★) standardize multilingual projects.",
          "Used in containers-docs (24★) and in the py2rs ebook by Bruno Rocha.",
        ],
      },
      "pt-BR": {
        line: "Publicar um livro técnico em mdBook com um único workflow.",
        body: [
          "Action em Docker que usa git worktree para publicar na branch gh-pages sem sujar a main, submetida ao Dev.to CI/CD Hackathon 2023.",
          "mdBookCLI (6★) e modelo-mdbook (4★) padronizam projetos multilíngues.",
          "Usado em containers-docs (24★) e na estrutura do ebook py2rs, de Bruno Rocha.",
        ],
      },
    },
  },
  {
    name: "deploy-vaultwarden & digestabot",
    meta: "Supply chain · self-hosting",
    url: "https://github.com/Rapha-Borges/deploy-vaultwarden",
    side: {
      label: "digestabot",
      url: "https://github.com/Rapha-Borges/digestabot",
    },
    content: {
      en: {
        line: "Immutable images and self-hosted services, documented end to end.",
        body: [
          "Upstream contribution (PR #9) to Chainguard Digestabot, pinning images by SHA-256 digest through automated PRs.",
          "Self-hosted Vaultwarden deployment guide (31★).",
        ],
      },
      "pt-BR": {
        line: "Imagens imutáveis e serviços auto-hospedados documentados de ponta a ponta.",
        body: [
          "Contribuição upstream (PR #9) ao Chainguard Digestabot, que fixa imagens por digest SHA-256 via PRs automáticos.",
          "Guia de implantação self-hosted do Vaultwarden (31★).",
        ],
      },
    },
  },
];

export const PRINCIPLES: Record<Locale, [string, string][]> = {
  en: [
    [
      "Declarative over manual",
      "OpenTofu, Terraform, and versioned pipelines — no drift, no knowledge locked in someone's head.",
    ],
    [
      "Easy to debug",
      "Solid Linux, networking, and telemetry fix more incidents than extra layers of complexity.",
    ],
    [
      "Secure by default",
      "Digest-pinned images, Kyverno policies, DNSSEC-validated DNS.",
    ],
    [
      "Open by habit",
      "Books, tools, and guides written from real operational problems.",
    ],
  ],
  "pt-BR": [
    [
      "Declarativo antes de manual",
      "OpenTofu, Terraform e pipelines versionados, sem drift e sem conhecimento que só existe na cabeça de alguém.",
    ],
    [
      "Simples de depurar",
      "Linux, rede e telemetria bem feitos resolvem mais incidentes do que camadas extras de complexidade.",
    ],
    [
      "Seguro por padrão",
      "Imagens fixadas por digest, políticas com Kyverno, DNS validado por DNSSEC.",
    ],
    [
      "Aberto por hábito",
      "Livros, ferramentas e guias escritos a partir de problemas reais de operação.",
    ],
  ],
};

export interface JobItem {
  period: string;
  role: string;
  org: string;
  current?: boolean;
  bullets: string[];
  chips: string[];
}

export const JOBS: Record<Locale, JobItem[]> = {
  en: [
    {
      period: "07/2025 — now",
      role: "Observability Engineer",
      org: "Appoena · São Paulo, Brazil",
      current: true,
      bullets: [
        "Architecting and evolving the observability platform with Datadog across metrics, logs, APM traces, and operational dashboards.",
        "Standardizing instrumentation, actionable monitors, and alert hygiene to reduce noise and speed up incident diagnosis.",
        "Partnering with engineering and infrastructure teams on end-to-end visibility across cloud and Kubernetes workloads, with a gradual expansion into SRE and reliability practices.",
      ],
      chips: ["Datadog", "Observability", "APM & Logs", "SLOs & Alerts", "Kubernetes", "SRE"],
    },
    {
      period: "05/2024 — 06/2025",
      role: "DevOps Engineer",
      org: "Dedalus · São Paulo, Brazil",
      bullets: [
        "Multi-cloud architecture and operations across AWS, Azure, and OCI.",
        "Infrastructure as Code and pipelines with Terraform and CloudFormation.",
        "Running, scaling, and tuning Kubernetes clusters of different sizes.",
        "Azure DevOps paired with GitOps continuous delivery via ArgoCD and Flux.",
      ],
      chips: ["AWS", "Azure", "OCI", "Kubernetes", "Terraform", "CloudFormation", "Azure DevOps", "ArgoCD", "Flux"],
    },
    {
      period: "02/2022 — 05/2024",
      role: "IT Consultant",
      org: "Independent consulting · São Bernardo do Campo, Brazil",
      bullets: [
        "Deployment, configuration, and maintenance of web servers and Linux infrastructure.",
      ],
      chips: ["Linux", "Web servers"],
    },
    {
      period: "07/2013 — 04/2015",
      role: "Technical Support",
      org: "Contax · Porto Alegre, Brazil",
      bullets: [
        "Resolution of escalated critical incidents alongside managers and technical leads.",
      ],
      chips: ["Troubleshooting"],
    },
  ],
  "pt-BR": [
    {
      period: "07/2025 — hoje",
      role: "Observability Engineer",
      org: "Appoena · São Paulo, SP",
      current: true,
      bullets: [
        "Arquitetura e evolução da plataforma de observabilidade com Datadog, cobrindo métricas, logs, traces (APM) e dashboards operacionais.",
        "Padronização de instrumentação, monitores e higiene de alertas para reduzir ruído e acelerar o diagnóstico de incidentes.",
        "Apoio a times de engenharia e infraestrutura na visibilidade ponta a ponta em ambientes cloud e Kubernetes, com aprofundamento gradual em práticas de SRE e confiabilidade.",
      ],
      chips: ["Datadog", "Observability", "APM & Logs", "SLOs & Alerts", "Kubernetes", "SRE"],
    },
    {
      period: "05/2024 — 06/2025",
      role: "DevOps Engineer",
      org: "Dedalus · São Paulo, SP",
      bullets: [
        "Arquitetura e operação multi-cloud em AWS, Azure e OCI.",
        "Infraestrutura como Código e pipelines com Terraform e CloudFormation.",
        "Operação, escala e performance de clusters Kubernetes de diferentes portes.",
        "Azure DevOps integrado a entrega contínua GitOps com ArgoCD e Flux.",
      ],
      chips: ["AWS", "Azure", "OCI", "Kubernetes", "Terraform", "CloudFormation", "Azure DevOps", "ArgoCD", "Flux"],
    },
    {
      period: "02/2022 — 05/2024",
      role: "IT Consultant",
      org: "Consultoria independente · São Bernardo do Campo, SP",
      bullets: [
        "Implantação, configuração e manutenção de servidores web e infraestrutura Linux.",
      ],
      chips: ["Linux", "Web servers"],
    },
    {
      period: "07/2013 — 04/2015",
      role: "Technical Support",
      org: "Contax · Porto Alegre, RS",
      bullets: [
        "Resolução de incidentes críticos escalados, junto a gestores e lideranças técnicas.",
      ],
      chips: ["Troubleshooting"],
    },
  ],
};

export const EDUCATION: Record<Locale, [string, string, string][]> = {
  en: [
    [
      "05/2026",
      "Postgraduate Specialization in DevOps & Continuous Software Engineering",
      "Pontifical Catholic University of Minas Gerais (PUC Minas) · 384 hours · completed May 4, 2026",
    ],
    [
      "05/2022 — 09/2024",
      "Associate Degree in Systems Analysis and Development",
      "UNINTER",
    ],
  ],
  "pt-BR": [
    [
      "05/2026",
      "Pós-graduação em DevOps & Continuous Software Engineering",
      "Pontifícia Universidade Católica de Minas Gerais (PUC Minas) · 384h · concluído em 04/05/2026",
    ],
    [
      "05/2022 — 09/2024",
      "Tecnologia em Análise e Desenvolvimento de Sistemas",
      "UNINTER",
    ],
  ],
};

export interface CertItem {
  name: string;
  issuer: string;
  dates: Record<Locale, string>;
  url: string;
  id?: string;
}

export const CERTS: CertItem[] = [
  {
    name: "CKA: Certified Kubernetes Administrator",
    issuer: "The Linux Foundation",
    dates: { en: "Dec 2025 → Dec 2027", "pt-BR": "Dez 2025 → Dez 2027" },
    url: "https://www.credly.com/badges/3af86b45-3c24-43e1-85fc-8fc4dc7345e7/linked_in_profile",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "AWS",
    dates: { en: "Oct 2025 → Oct 2028", "pt-BR": "Out 2025 → Out 2028" },
    url: "https://www.credly.com/badges/4dbe8f76-a58e-4841-be9b-1375c9752282/linked_in_profile",
  },
  {
    name: "Oracle Cloud Infrastructure 2024 Certified DevOps Professional",
    issuer: "Oracle",
    dates: { en: "Feb 2025 → Feb 2027", "pt-BR": "Fev 2025 → Fev 2027" },
    url: "https://brm-certview.oracle.com/ords/certview/ecertificate?ssn=OC4824802&trackId=OCI2024DOPOCP&key=6d7fe93c9dd5262399f8c16777c62b0143ed4050",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Architect Associate",
    issuer: "Oracle",
    dates: { en: "Aug 2025 → Aug 2027", "pt-BR": "Ago 2025 → Ago 2027" },
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=779FF1B786E87CB3E7E8410359BF80423ABD3DDD7885429E36DD539439CEFD8E",
  },
  {
    name: "Datadog Certified: Datadog Fundamentals",
    issuer: "Datadog",
    dates: { en: "Jul 2025 → Jul 2028", "pt-BR": "Jul 2025 → Jul 2028" },
    url: "https://www.credly.com/badges/9068d9be-9ce8-4d50-b808-1cb4585891e9/linked_in_profile",
  },
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    dates: { en: "Jun 2025", "pt-BR": "Jun 2025" },
    url: "https://learn.microsoft.com/api/credentials/share/en-gb/RAPHAELDONASCIMENTOBORGES-5576/51114D523AD5DD81?sharingId=BDCBE450E57FB18C",
    id: "ID 51114D523AD5DD81",
  },
  {
    name: "GitHub Foundations",
    issuer: "GitHub",
    dates: { en: "Jan 2025 → Jan 2028", "pt-BR": "Jan 2025 → Jan 2028" },
    url: "https://www.credly.com/badges/245d7d98-2355-4b6b-8f2d-133232905c80/linked_in_profile",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle",
    dates: { en: "Aug 2025 → Aug 2027", "pt-BR": "Ago 2025 → Ago 2027" },
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=C38FF7862F0D3D5CB2B767F8D641A5B5C1C1B21D694F405C7F7BC5B233F0FC3C",
  },
  {
    name: "Fundamentals for Kyverno",
    issuer: "Nirmata",
    dates: { en: "Feb 2024", "pt-BR": "Fev 2024" },
    url: "https://www.credly.com/badges/3b5eb173-494c-44a3-b671-ce2433246f9e/linked_in_profile",
  },
  {
    name: "Oracle Cloud Data Management 2023 Certified Foundations Associate",
    issuer: "Oracle",
    dates: { en: "Feb 2024", "pt-BR": "Fev 2024" },
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=9A4EB51F792AA329794FCC354CE78C9ABE3CB5825D81CBCFDD666D5CD650344E",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "AWS",
    dates: { en: "Sep 2023 → Oct 2028", "pt-BR": "Set 2023 → Out 2028" },
    url: "https://www.credly.com/badges/e5c06e8e-fd7c-44d4-9789-a2ae90cfe08a/linked_in_profile",
  },
  {
    name: "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional",
    issuer: "Oracle",
    dates: { en: "Jul 2024 → Jul 2026", "pt-BR": "Jul 2024 → Jul 2026" },
    url: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=9E28EB9C7FFF2379C8A4E58CA83E0F23831237297B84E45EFEA8BD66E2494C95",
  },
];

export interface ProgramItem {
  name: string;
  meta: Record<Locale, string>;
  url?: string;
  id?: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    name: "Uncomplicating Kubernetes 2024",
    meta: {
      en: "LINUXtips · Jun 2024 · ID 106209733",
      "pt-BR": "LINUXtips · Jun 2024 · ID 106209733",
    },
    url: "https://www.credential.net/106209733",
  },
  {
    name: "Uncomplicating Docker 2024",
    meta: {
      en: "LINUXtips · Jun 2024 · ID 106209395",
      "pt-BR": "LINUXtips · Jun 2024 · ID 106209395",
    },
    url: "https://www.credential.net/106209395",
  },
  {
    name: "AWS Expert",
    meta: {
      en: "LINUXtips · Aug 2022 · ID 57201215",
      "pt-BR": "LINUXtips · Ago 2022 · ID 57201215",
    },
    url: "https://www.credential.net/57201215",
  },
  {
    name: "PICK: Programa Intensivo em Containers e Kubernetes",
    meta: { en: "LINUXtips", "pt-BR": "LINUXtips" },
    url: "https://mesa.linuxtips.io/credenciais/9a334bae-8f38-4f2d-aad5-7e5187e469a7",
    id: "ID 9a334bae-8f38-4f2d-aad5-7e5187e469a7",
  },
  {
    name: "Microsoft Students to Business: Network and Systems Administration",
    meta: { en: "PUCRS · Jan 2010", "pt-BR": "PUCRS · Jan 2010" },
  },
];

export const COMMUNITY: Record<Locale, [string, string, string, string][]> = {
  en: [
    [
      "2025",
      "Article · DEV",
      "Recovering an OCI VM boot failure caused by fstab and a locked root user",
      "https://dev.to/raphaborges",
    ],
    [
      "2024–25",
      "Organizer",
      "DevOpsDays Porto Alegre — Tecnopuc edition",
      "https://devopsdays.org/events/2024-porto-alegre/",
    ],
    [
      "2023–24",
      "Organizer",
      "DevOpsDays Campinas",
      "https://www.linkedin.com/in/raphael-do-nascimento-borges/details/volunteering-experiences/",
    ],
    [
      "2023–24",
      "Books",
      "Descomplicando Kubernetes, Descomplicando Prometheus & py2rs",
      "https://github.com/Rapha-Borges/DescomplicandoKubernetes",
    ],
    [
      "2024",
      "Live · LINUXtips",
      "Presenting oke-free — Mês do Kubernetes Live #2 (9.4k+ views)",
      "https://www.youtube.com/watch?v=i8C-k7D07K4",
    ],
    [
      "2024",
      "Video",
      "oke-free launch live stream and API Key authentication",
      "https://github.com/Rapha-Borges/oke-free",
    ],
    [
      "2023",
      "Article · DEV",
      "Do you already know Digestabot?",
      "https://r11s.com.br/publications/2023-12-article-digestabot/",
    ],
    [
      "2023",
      "Article · DEV",
      "A custom action to deploy mdBook (#githubhack2023)",
      "https://r11s.com.br/publications/2023-05-article-action-mdbook/",
    ],
    [
      "2023",
      "Article · LinkedIn",
      "Unbound: a fast, secure, and scalable recursive DNS server",
      "https://www.linkedin.com/pulse/unbound-um-servidor-dns-recursivo-r%C3%A1pido-seguro-e-escal%C3%A1vel-borges/",
    ],
  ],
  "pt-BR": [
    [
      "2025",
      "Artigo · DEV",
      "Como resolver erro de boot em VM na OCI por fstab e root bloqueado",
      "https://dev.to/raphaborges",
    ],
    [
      "2024–25",
      "Organização",
      "DevOpsDays Porto Alegre (edição no Tecnopuc)",
      "https://devopsdays.org/events/2024-porto-alegre/",
    ],
    [
      "2023–24",
      "Organização",
      "DevOpsDays Campinas",
      "https://www.linkedin.com/in/raphael-do-nascimento-borges/details/volunteering-experiences/",
    ],
    [
      "2023–24",
      "Livros",
      "Descomplicando Kubernetes, Descomplicando Prometheus e py2rs",
      "https://github.com/Rapha-Borges/DescomplicandoKubernetes",
    ],
    [
      "2024",
      "Live · LINUXtips",
      "Apresentação do oke-free na Segunda Live do Mês do Kubernetes (9,4 mil+ views)",
      "https://www.youtube.com/watch?v=i8C-k7D07K4",
    ],
    [
      "2024",
      "Vídeo",
      "Live de lançamento do oke-free e autenticação por API Key",
      "https://github.com/Rapha-Borges/oke-free",
    ],
    [
      "2023",
      "Artigo · DEV",
      "Do you already know Digestabot?",
      "https://r11s.com.br/publications/2023-12-article-digestabot/",
    ],
    [
      "2023",
      "Artigo · DEV",
      "A custom action to deploy mdBook (#githubhack2023)",
      "https://r11s.com.br/publications/2023-05-article-action-mdbook/",
    ],
    [
      "2023",
      "Artigo · LinkedIn",
      "Unbound: um servidor DNS recursivo rápido, seguro e escalável",
      "https://www.linkedin.com/pulse/unbound-um-servidor-dns-recursivo-r%C3%A1pido-seguro-e-escal%C3%A1vel-borges/",
    ],
  ],
};

export const STACK: Record<Locale, [string, string][]> = {
  en: [
    ["Observability", "Datadog, Dynatrace, Prometheus, OpenMetrics, Grafana"],
    ["Cloud", "AWS, Microsoft Azure, Google Cloud, Oracle Cloud (OCI · OKE)"],
    ["Containers", "Kubernetes (CKA), Docker, Docker Swarm, Kyverno"],
    ["IaC & delivery", "OpenTofu, Terraform, CloudFormation, ArgoCD, Flux, GitHub Actions, Azure DevOps"],
    ["Linux & networking", "15+ years of Linux, troubleshooting, web servers, Unbound, DNSSEC, Vaultwarden"],
    ["Code & docs", "Python, Bash, HCL, Markdown, mdBook; supply chain with Digestabot and Wolfi"],
  ],
  "pt-BR": [
    ["Observabilidade", "Datadog, Dynatrace, Prometheus, OpenMetrics, Grafana"],
    ["Cloud", "AWS, Microsoft Azure, Google Cloud, Oracle Cloud (OCI · OKE)"],
    ["Containers", "Kubernetes (CKA), Docker, Docker Swarm, Kyverno"],
    ["IaC & entrega", "OpenTofu, Terraform, CloudFormation, ArgoCD, Flux, GitHub Actions, Azure DevOps"],
    ["Linux & rede", "15+ anos de Linux, troubleshooting, servidores web, Unbound, DNSSEC, Vaultwarden"],
    ["Código & docs", "Python, Bash, HCL, Markdown, mdBook; supply chain com Digestabot e Wolfi"],
  ],
};
