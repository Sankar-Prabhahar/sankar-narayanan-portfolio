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
  name: "Sankar Narayanan",
  wordmark: "SANKAR",
  location: "India",
  roleTag: "STUDENT RESEARCHER · BUILDER · INDIA",
  title: "Sankar Narayanan — AI, Computational Physics & Robotics",
  description:
    "Personal portfolio and research journal of Sankar Narayanan, a student researcher and builder working across artificial intelligence, computational physics, robotics, and practical engineering.",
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
      "I'm Sankar Narayanan, a student researcher working across AI, computational physics and robotics. I like taking ideas out of equations and experiments and turning them into systems that solve actual problems.",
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
      value: "7",
      label: "Farms field-tested",
      context: "KrishiMitra deployments",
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
        role: "Student Research Intern",
        organization: "IIT Madras",
        period: "Ongoing Research",
        location: "Chennai, India",
        summary:
          "Worked with a PhD professor on implementing quantum machine-learning models using Python and Qiskit for ongoing research.",
        highlights: [
          "Implemented parameterized quantum circuits and hybrid QML training workflows in Python and Qiskit.",
        ],
        note: "Research is ongoing and unpublished; technical details remain under academic confidentiality.",
      },
      {
        id: "thinknest-krishimitra",
        role: "AI & Software Lead",
        organization: "ThinkNest / KrishiMitra",
        period: "Product & Field Engineering",
        location: "India",
        summary:
          "Led AI and software development for the multilingual farming assistant designed for small-scale farmers.",
        highlights: [
          "Architected the mobile application, multilingual interface, and AI assistance pipeline.",
          "Tested across 7 farms and supported more than 50 farmers.",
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
          "Trained a 30M-parameter translation model with 11K+ downloads on Hugging Face.",
          "Surpassed 15K+ cumulative downloads across released open-source models.",
        ],
      },
    ] as ExperienceItem[],
  },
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
      // Add an { id: "email", href: "mailto:…", handle: "…" } entry here
      // with a real address to show the email row + copy-address box.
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
