export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  note?: string;
}

export interface SocialLink {
  id: "github" | "huggingface" | "linkedin" | "email" | "cv";
  label: string;
  href: string;
  handle: string;
  isExternal: boolean;
  isPlaceholder?: boolean;
}

function resolveSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${productionHost.replace(/\/+$/, "")}`;
  const deploymentHost = process.env.VERCEL_URL?.trim();
  if (deploymentHost) return `https://${deploymentHost.replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Sankara Narayanan",
  wordmark: "SANKARA",
  location: "Silvassa, India",
  roleTag: "STUDENT RESEARCHER · BUILDER · INDIA",
  title: "Sankara Narayanan — AI, Computational Physics & Robotics",
  description:
    "Personal portfolio and research journal of Sankara Narayanan, a student researcher and builder working across artificial intelligence, computational physics, robotics, and practical engineering.",
  url: resolveSiteUrl(),
  navigation: [
    { label: "Work", href: "/work" },
    { label: "Research", href: "/research" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  cvLink: {
    label: "CV",
    href: "/cv",
  },
  hero: {
    eyebrow: "STUDENT RESEARCHER · BUILDER · INDIA",
    headlineLine1: "I build systems that have",
    headlineLine2: "to work beyond the screen.",
    supporting:
      "I'm Sankara Narayanan, a student researcher working across AI, computational physics and robotics. I like taking ideas out of equations and experiments and turning them into systems that solve actual problems.",
    primaryCta: {
      label: "Explore selected work",
      href: "/work",
    },
    secondaryCta: {
      label: "Get in touch",
      href: "/contact",
    },
    instrumentLabel: "COMPUTATIONAL FLOW FIELD · PARAMETRIC CHANNEL",
    instrumentMeta: "Re ≈ 1.4×10² · ∂u/∂t + (u·∇)u = −∇p + ν∇²u",
  },
  metrics: [
    {
      value: "15K+",
      label: "Total model downloads",
      context: "Across open-source models",
    },
    {
      value: "11K+",
      label: "GenZ Translator downloads",
      context: "Hugging Face Hub",
    },
    {
      value: "50+",
      label: "Farmers supported",
      context: "Through KrishiMitra",
    },
    {
      value: "10+",
      label: "Farms reached",
      context: "KrishiMitra rover deployments",
    },
    {
      value: "2",
      label: "Assistive eyewear prototypes",
      context: "Built for Divya Dristi",
    },
  ] as MetricItem[],
  workSection: {
    eyebrow: "01 / SELECTED WORK",
    heading: "Selected work.",
    intro:
      "Different problems. Different tools. One recurring question: how can an idea survive contact with the real world?",
  },
  researchSection: {
    eyebrow: "02 / RESEARCH & EXPERIENCE",
    heading: "Things I've worked on, learned from and contributed to.",
    experiences: [
      {
        id: "independent-researcher",
        role: "Independent Researcher — First Author",
        organization: "NSRI Archive (Peer-Reviewed)",
        period: "Research Publication",
        location: "Independent",
        summary:
          "Developed a physics-informed machine learning approach for arterial stenosis detection and quantification. Published a peer-reviewed paper in the NSRI archive.",
        highlights: [
          "Formulated fluid-dynamics constraints directly into the neural training objective.",
          "First-authored the manuscript, methodology, and experimental evaluation.",
        ],
      },
      {
        id: "iit-madras",
        role: "Research Intern",
        organization: "IIT Madras — Computational Physics Lab",
        period: "10-week internship",
        location: "Chennai, India",
        summary:
          "Worked with a PhD professor on implementing quantum machine-learning models using Python and Qiskit, and applying machine-learning methods to computational-physics workflows.",
        highlights: [
          "Implemented parameterized quantum circuits and hybrid QML training workflows in Python and Qiskit.",
          "Explored quantum machine learning and computational-physics workflows for scientific problems.",
        ],
        note: "Research is unpublished; technical details remain under academic confidentiality.",
      },
      {
        id: "thinknest-krishimitra",
        role: "Co-founder & CEO — AI & Software",
        organization: "ThinkNest / KrishiMitra",
        period: "Sep 2024 — Present",
        location: "Silvassa, India",
        summary:
          "Co-founded ThinkNest and lead AI/software for KrishiMitra, an agricultural rover system deployed across 10+ farms and supporting 50+ farmers, integrating OpenCV, YOLOv8 and crop/soil/environment sensing for field-level monitoring.",
        highlights: [
          "Architected the rover vision pipeline, mobile application, multilingual interface, and AI assistance system.",
          "Deployed across 10+ farms and supported more than 50 farmers.",
        ],
      },
      {
        id: "open-source-models",
        role: "Open-source Model Developer",
        organization: "Hugging Face Community",
        period: "Open Source",
        location: "Remote",
        summary:
          "Trained and released GenZ Translator and other open-source language models from scratch.",
        highlights: [
          "Trained a 29.7M-parameter translation model with 11K+ downloads on Hugging Face.",
          "Surpassed 15K+ cumulative downloads across released open-source models.",
        ],
      },
    ] as ExperienceItem[],
  },
  education: [
    {
      institution: "Mount Litera Zee School — CBSE",
      qualification:
        "Class XII · Science (Physics, Chemistry, Mathematics, Computer Science)",
      period: "Expected 2027",
    },
    {
      institution: "CBSE Class X Board",
      qualification:
        "92% overall · Social Science 100/100 · Mathematics 98/100",
      period: "Completed",
    },
  ],
  recognition: [
    {
      title: "Student Council President (2026–27)",
      detail:
        "Founded four student clubs, engaged 100+ students and coordinated 13+ student projects.",
    },
    {
      title: "ThinkNest / KrishiMitra recognition",
      detail:
        "VBYLD National — 2nd Place · RVBP 2025 — 1st Place · RVBP 2026 (DNH) — 2nd Place. Central Government recognition with commendation and funding support from IAS Priyank Kishore.",
    },
  ],
  skills: [
    {
      group: "LLMs & AI",
      items:
        "Transformer training · Tokenizer design · LLM integration · MoE routing · GGUF · ONNX · INT8 quantization · Gemini API · Multimodal vision",
    },
    {
      group: "Engineering",
      items:
        "Python · C · TypeScript/JavaScript · PyTorch · OpenCV · YOLOv8 · React · REST APIs · Supabase · OSRM · Leaflet · Computational physics · Quantum ML",
    },
  ],
  aboutSection: {
    eyebrow: "03 / THINKING & DISCIPLINES",
    heading: "A little about how I think.",
    paragraphs: [
      "I'm drawn to problems that sit between disciplines. A question in physics can become a machine-learning problem; a machine-learning model can become a hardware challenge; and a piece of software only becomes interesting when someone can actually use it.",
      "I spend my time moving between research, building prototypes, experimenting with models and learning how to make systems more reliable.",
    ],
    interests: [
      {
        code: "01",
        title: "Computational physics",
        detail: "Partial differential equations, flow fields, and numerical discretization.",
      },
      {
        code: "02",
        title: "Physics-informed machine learning",
        detail: "Embedding conservation laws and physical priors into neural architectures.",
      },
      {
        code: "03",
        title: "Robotics and embedded systems",
        detail: "Edge inference, sensor feedback loops, and physical constraints.",
      },
      {
        code: "04",
        title: "Quantum machine learning",
        detail: "Variational circuits and Qiskit-based hybrid models.",
      },
      {
        code: "05",
        title: "Open-source AI",
        detail: "Small, purposeful models trained from scratch and shared openly.",
      },
      {
        code: "06",
        title: "Algorithms and software engineering",
        detail: "Graph theory, routing, and dependable user-facing software.",
      },
    ],
  },
  contactSection: {
    eyebrow: "04 / CONTACT",
    heading: "Have a problem worth exploring?",
    copy: "I'm interested in research, thoughtful engineering and projects that connect computation to the physical world.",
    links: [
      {
        id: "github",
        label: "GitHub",
        href: "https://github.com/Sankar-Prabhahar",
        handle: "github.com/Sankar-Prabhahar",
        isExternal: true,
      },
      {
        id: "huggingface",
        label: "Hugging Face",
        href: "https://huggingface.co/Sankar-2910",
        handle: "huggingface.co/Sankar-2910",
        isExternal: true,
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sankara-narayanan-907764404",
        handle: "linkedin.com/in/sankara-narayanan-907764404",
        isExternal: true,
      },
      {
        id: "email",
        label: "Email",
        href: "mailto:sankaranarayanan2910@gmail.com",
        handle: "sankaranarayanan2910@gmail.com",
        isExternal: false,
      },
      {
        id: "cv",
        label: "Curriculum Vitae",
        href: "/cv",
        handle: "Printable CV · /cv",
        isExternal: false,
      },
    ] as SocialLink[],
  },
} as const;
