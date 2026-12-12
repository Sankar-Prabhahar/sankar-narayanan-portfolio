export type ProjectSlug =
  | "krishimitra"
  | "pinn-research"
  | "genz-translator"
  | "divya-dristi"
  | "route-optimizer"
  | "ecoclean";

export interface AssetSlot {
  id: string;
  label: string;
  kind: "screenshot" | "photograph" | "figure" | "diagram" | "hardware";
  expectedPath: string;
  caption: string;
  aspectRatio: string;
  alt: string;
  /** Set to true once the real file is placed in /public */
  isAvailable?: boolean;
}

export interface CaseStudySection {
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: ProjectSlug;
  index: string;
  title: string;
  shortTitle: string;
  categories: string[];
  role: string;
  association?: string;
  featuredTier: "primary" | "secondary";
  headline: string;
  summary: string;
  highlights: string[];
  accentTone: "cobalt" | "orange" | "ink";
  externalLinks: {
    label: string;
    href: string;
    isPlaceholder?: boolean;
  }[];
  specs: SpecRow[];
  assets: AssetSlot[];
  caseStudySections: CaseStudySection[];
  disclaimer?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "krishimitra",
    index: "01",
    title: "KrishiMitra",
    shortTitle: "KrishiMitra",
    categories: ["AI", "Agriculture", "Robotics", "Product development"],
    role: "AI & software development lead",
    association: "ThinkNest",
    featuredTier: "primary",
    headline: "Technology should reach the fields, not stop at the laboratory.",
    summary:
      "Led AI and software development for KrishiMitra, an AI-powered farm assistant designed for small-scale farmers in India.",
    highlights: [
      "Developed a multilingual mobile application",
      "Built AI-powered farming assistance",
      "Tested in 7 farms",
      "Supported more than 50 farmers",
      "Associated with ThinkNest",
    ],
    accentTone: "cobalt",
    externalLinks: [
      {
        label: "Project Repository / Demo",
        href: "https://github.com/YOUR_GITHUB_USERNAME/krishimitra",
        isPlaceholder: true,
      },
    ],
    specs: [
      { label: "Role", value: "AI & software development lead" },
      { label: "Association", value: "ThinkNest" },
      { label: "Field testing", value: "7 farms" },
      { label: "Farmers supported", value: "50+" },
      { label: "Interface", value: "Multilingual mobile app" },
    ],
    assets: [
      {
        id: "km-app-multilingual",
        label: "ASSET SLOT 01A · MOBILE APPLICATION SCREENSHOT",
        kind: "screenshot",
        expectedPath: "/images/projects/krishimitra/app-multilingual.png",
        caption:
          "Multilingual mobile interface designed for small-scale farmers (replace with actual app screenshot).",
        aspectRatio: "4 / 5",
        alt: "KrishiMitra multilingual mobile application screen",
      },
      {
        id: "km-field-photo",
        label: "ASSET SLOT 01B · FIELD DEPLOYMENT PHOTOGRAPH",
        kind: "photograph",
        expectedPath: "/images/projects/krishimitra/field-testing.jpg",
        caption:
          "On-farm testing across 7 participating farms (replace with approved field photograph).",
        aspectRatio: "16 / 10",
        alt: "KrishiMitra field testing on an Indian farm",
      },
      {
        id: "km-hardware-proto",
        label: "ASSET SLOT 01C · HARDWARE / PROTOTYPE PHOTOGRAPH",
        kind: "hardware",
        expectedPath: "/images/projects/krishimitra/prototype-hardware.jpg",
        caption:
          "Hardware or field prototype setup used during trials (replace with actual photograph if applicable).",
        aspectRatio: "4 / 3",
        alt: "KrishiMitra hardware prototype",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "The problem",
        paragraphs: [
          "Small-scale farmers make high-stakes decisions every week around irrigation, crop health, and input timing, often without timely agronomic guidance in a language and interface built for their daily conditions.",
          "Most agricultural software assumes uninterrupted connectivity, English literacy, and desktop-first workflows—assumptions that break down immediately on real farms.",
        ],
      },
      {
        number: "02",
        title: "Why the project was started",
        paragraphs: [
          "Working in association with ThinkNest, KrishiMitra was started to bridge the gap between modern AI tooling and practical, field-usable decision support for small-scale farmers in India.",
          "The goal from the beginning was not to build a lab demo, but a dependable assistant that farmers could actually pick up and use.",
        ],
      },
      {
        number: "03",
        title: "What I built",
        paragraphs: [
          "As AI and software development lead, I built the multilingual mobile application and the underlying AI-powered farming assistance pipeline.",
        ],
        bullets: [
          "Multilingual mobile interface tailored for accessible, low-friction interaction.",
          "AI-powered farming assistance module delivering structured, actionable guidance.",
          "End-to-end software integration connecting user input, model inference, and localized responses.",
        ],
      },
      {
        number: "04",
        title: "Technical architecture",
        paragraphs: [
          "The system was structured around a lightweight mobile client communicating with an AI inference and localization layer, keeping round-trip complexity low so the experience remained responsive under variable field conditions.",
        ],
      },
      {
        number: "05",
        title: "Testing and feedback",
        paragraphs: [
          "KrishiMitra was tested across 7 farms and supported more than 50 farmers. Direct field exposure surfaced real constraints around language clarity, screen readability outdoors, and how farmers phrased questions compared to textbook prompts.",
        ],
      },
      {
        number: "06",
        title: "What I learned",
        paragraphs: [
          "In agricultural technology, model accuracy on paper matters far less than whether a farmer trusts the answer, understands it in their own language, and can act on it that same afternoon.",
        ],
      },
    ],
  },
  {
    slug: "pinn-research",
    index: "02",
    title: "Physics-informed ML for arterial stenosis",
    shortTitle: "PINN · Arterial Stenosis",
    categories: ["Independent research", "Computational physics", "Machine learning"],
    role: "Independent Researcher — First Author",
    association: "NSRI Archive",
    featuredTier: "primary",
    headline: "When data alone is not enough, physics becomes part of the model.",
    summary:
      "Built a physics-informed machine learning approach for arterial stenosis detection and quantification. First-authored a peer-reviewed paper published in the NSRI archive.",
    highlights: [
      "First-author peer-reviewed paper in the NSRI archive",
      "Mathematical and computational formulation with physical priors",
      "Physics-informed constraints embedded in training",
      "Transparent reporting of experimental results and limitations",
    ],
    accentTone: "cobalt",
    externalLinks: [
      {
        label: "Read Paper (NSRI Archive)",
        href: "https://nsri.example.com/YOUR_PAPER_LINK",
        isPlaceholder: true,
      },
    ],
    specs: [
      { label: "Authorship", value: "First author (peer-reviewed)" },
      { label: "Venue", value: "NSRI Archive" },
      { label: "Paradigm", value: "Physics-Informed Neural Networks (PINN)" },
      { label: "Target task", value: "Arterial stenosis detection & quantification" },
      { label: "Clinical status", value: "Computational research (not clinically validated)" },
    ],
    assets: [
      {
        id: "pinn-comparison-figure",
        label: "ASSET SLOT 02A · RESEARCH FIGURE (MODEL VS. OBSERVED DATA)",
        kind: "figure",
        expectedPath: "/images/projects/pinn-research/model-comparison.png",
        caption:
          "Published figure comparing physical model, PINN predictions, and observed data (replace with actual paper figure).",
        aspectRatio: "16 / 9",
        alt: "Comparison figure of physics-informed model predictions and observed data",
      },
      {
        id: "pinn-architecture-diagram",
        label: "ASSET SLOT 02B · PUBLISHED ARCHITECTURE DIAGRAM",
        kind: "diagram",
        expectedPath: "/images/projects/pinn-research/architecture-figure.png",
        caption:
          "Network and physics-residual architecture diagram from the NSRI manuscript (replace with actual paper figure).",
        aspectRatio: "16 / 9",
        alt: "Physics-informed neural network architecture diagram",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Mathematical & computational motivation",
        paragraphs: [
          "Purely data-driven models for hemodynamic or vascular problems often struggle when labeled measurements are sparse, noisy, or expensive to acquire.",
          "By embedding governing physical relationships directly into the learning problem, the hypothesis space is constrained to solutions that respect conservation and flow behavior rather than fitting arbitrary correlations.",
        ],
      },
      {
        number: "02",
        title: "Model architecture",
        paragraphs: [
          "The architecture pairs a neural approximator with automatic differentiation to evaluate spatial and temporal derivatives of predicted flow/field quantities, enabling residual evaluation alongside supervised data terms.",
        ],
      },
      {
        number: "03",
        title: "Physics-informed constraints",
        paragraphs: [
          "The composite training objective combines data-fidelity loss with physics-residual penalties and boundary conditions, balancing empirical observations against governing fluid-mechanical structure.",
        ],
      },
      {
        number: "04",
        title: "Experimental results & limitations",
        paragraphs: [
          "The approach was evaluated on computational/experimental stenosis detection and quantification scenarios as documented in the NSRI archive publication.",
          "Important limitation: this is an independent computational research study—it is not a clinically validated diagnostic tool and makes no claims of clinical deployment or medical efficacy.",
        ],
      },
    ],
    disclaimer:
      "Note: Actual paper figures and the direct NSRI archive URL should be linked in src/config/projects.ts. No synthetic accuracy numbers or clinical claims are presented.",
  },
  {
    slug: "genz-translator",
    index: "03",
    title: "GenZ Translator",
    shortTitle: "GenZ Translator",
    categories: ["Open source", "NLP", "Model development"],
    role: "Model architect & developer",
    association: "Open Source · Hugging Face",
    featuredTier: "primary",
    headline: "Teaching a model to understand the language that isn't in the textbook.",
    summary:
      "Trained GenZ Translator, a 30-million-parameter language model from scratch, designed to translate Gen Z slang into conventional English.",
    highlights: [
      "30M-parameter model trained from scratch",
      "11K+ Hugging Face downloads",
      "Part of 15K+ total downloads across released models",
      "Open-source weights and inference availability",
    ],
    accentTone: "orange",
    externalLinks: [
      {
        label: "Hugging Face Model Page",
        href: "https://huggingface.co/Sankar-2910/genz-translator",
      },
      {
        label: "Live Demo / Space",
        href: "https://huggingface.co/spaces/YOUR_HF_USERNAME/genz-translator",
        isPlaceholder: true,
      },
    ],
    specs: [
      { label: "Parameter count", value: "30M parameters" },
      { label: "Training regime", value: "Trained from scratch" },
      { label: "Model downloads", value: "11K+ (Hugging Face)" },
      { label: "Portfolio total", value: "15K+ across open-source models" },
      { label: "Availability", value: "Open-source · HF inference provider (subject to listing)" },
    ],
    assets: [
      {
        id: "gz-interface-screenshot",
        label: "ASSET SLOT 03A · MODEL INTERFACE SCREENSHOT",
        kind: "screenshot",
        expectedPath: "/images/projects/genz-translator/hf-interface.png",
        caption:
          "Actual Hugging Face model card or Space interface screenshot (replace with real screenshot).",
        aspectRatio: "16 / 10",
        alt: "GenZ Translator Hugging Face interface screenshot",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Why train a 30M-parameter model from scratch",
        paragraphs: [
          "Informal internet language evolves faster than standard corpora, and most large models treat slang normalization as an incidental side effect of massive scale.",
          "Training a focused 30-million-parameter model from scratch was an exercise in building a compact, purposeful system that solves a narrow linguistic translation task without unnecessary compute overhead.",
        ],
      },
      {
        number: "02",
        title: "Architecture & training focus",
        paragraphs: [
          "Built as a sequence-to-sequence / transformer translation pipeline tailored to informal-to-conventional English phrasing, keeping the parameter budget tight at 30M parameters.",
        ],
      },
      {
        number: "03",
        title: "Open-source release & adoption",
        paragraphs: [
          "Released openly on Hugging Face, GenZ Translator has crossed 11K+ downloads—contributing to more than 15K+ total downloads across my open-source model releases.",
        ],
      },
    ],
    disclaimer:
      "Note: Interactive examples shown in the tool panel are illustrative input/output pairs for format demonstration; replace with owner-verified model outputs and the live Hugging Face URL.",
  },
  {
    slug: "divya-dristi",
    index: "04",
    title: "Divya Dristi",
    shortTitle: "Divya Dristi",
    categories: ["Assistive technology", "AI", "Hardware"],
    role: "AI & prototype developer",
    featuredTier: "secondary",
    headline: "Making the world easier to understand without relying on sight.",
    summary:
      "Built Divya Dristi, an AI-powered eyewear project designed to help blind people understand their surroundings through spoken audio delivered via an earpiece.",
    highlights: [
      "Developed the AI perception-to-audio system",
      "Built two physical eyewear prototypes",
      "Provided both prototypes free of charge to blind residents at an old-age home",
    ],
    accentTone: "cobalt",
    externalLinks: [
      {
        label: "Project Documentation",
        href: "https://github.com/YOUR_GITHUB_USERNAME/divya-dristi",
        isPlaceholder: true,
      },
    ],
    specs: [
      { label: "Form factor", value: "Wearable eyewear + earpiece" },
      { label: "Prototypes built", value: "2 physical units" },
      { label: "Output modality", value: "Spoken audio description" },
      { label: "Distribution", value: "Provided free of charge at an old-age home" },
    ],
    assets: [
      {
        id: "dd-eyewear-photo",
        label: "ASSET SLOT 04A · EYEWEAR PROTOTYPE PHOTOGRAPH",
        kind: "hardware",
        expectedPath: "/images/projects/divya-dristi/eyewear-prototype.jpg",
        caption:
          "Actual photograph of the Divya Dristi eyewear prototype (do not include beneficiary photos without explicit permission).",
        aspectRatio: "4 / 3",
        alt: "Divya Dristi assistive eyewear prototype",
      },
      {
        id: "dd-earpiece-closeup",
        label: "ASSET SLOT 04B · EARPIECE & HARDWARE CLOSE-UP",
        kind: "hardware",
        expectedPath: "/images/projects/divya-dristi/earpiece-closeup.jpg",
        caption:
          "Close-up of the audio earpiece and wearable electronics assembly.",
        aspectRatio: "4 / 3",
        alt: "Close-up of Divya Dristi earpiece hardware",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Design goal",
        paragraphs: [
          "Visual assistance only works if it stays out of the user's way. Rather than asking a blind user to hold up a phone camera, Divya Dristi places perception directly on a pair of glasses and delivers concise spoken cues through a discrete earpiece.",
        ],
      },
      {
        number: "02",
        title: "System flow & interaction",
        paragraphs: [
          "The wearable captures the forward scene, runs AI scene interpretation, and converts relevant environmental context into spoken audio routed to the earpiece—keeping hands free and feedback immediate.",
        ],
      },
      {
        number: "03",
        title: "Prototypes & community handover",
        paragraphs: [
          "Two working prototypes were built and provided free of charge to blind individuals at an old-age home. No independent clinical or medical outcome testing is claimed.",
        ],
      },
    ],
  },
  {
    slug: "route-optimizer",
    index: "05",
    title: "ML-assisted route optimizer",
    shortTitle: "ML Route Optimizer",
    categories: ["Algorithms", "Graph theory", "Software"],
    role: "Algorithm & software developer",
    featuredTier: "secondary",
    headline: "Finding a better route is a problem of mathematics, not just maps.",
    summary:
      "Built an ML-assisted Dijkstra route optimizer and tested it across 10 destinations in Silvassa.",
    highlights: [
      "~13% faster routes compared with usual routes in tested comparisons",
      "Lower fuel use observed in tested comparisons",
      "Tested across 10 destinations in Silvassa",
    ],
    accentTone: "ink",
    externalLinks: [
      {
        label: "Source Code",
        href: "https://github.com/YOUR_GITHUB_USERNAME/route-optimizer",
        isPlaceholder: true,
      },
    ],
    specs: [
      { label: "Core algorithm", value: "ML-assisted Dijkstra shortest path" },
      { label: "Test region", value: "10 destinations in Silvassa" },
      { label: "Reported time delta", value: "~13% faster vs. usual routes" },
      { label: "Fuel observation", value: "Lower fuel use in tested comparisons" },
    ],
    assets: [
      {
        id: "ro-map-capture",
        label: "ASSET SLOT 05A · SILVASSA ROUTE COMPARISON CAPTURE",
        kind: "screenshot",
        expectedPath: "/images/projects/route-optimizer/route-comparison.png",
        caption:
          "Actual anonymized route comparison map across the 10 tested Silvassa destinations.",
        aspectRatio: "16 / 10",
        alt: "Anonymized route comparison across Silvassa destinations",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Combining graph search with learned edge weights",
        paragraphs: [
          "Classical Dijkstra guarantees shortest paths on a static weighted graph, but real road segments carry dynamic traversal costs that depend on local patterns.",
          "By combining ML-estimated edge weights with Dijkstra's deterministic path search, the optimizer adapts edge costs before computing the optimal sequence.",
        ],
      },
      {
        number: "02",
        title: "Tested comparisons in Silvassa",
        paragraphs: [
          "Evaluated across 10 destinations in Silvassa against my usual routes. In the tested comparisons, the optimizer produced approximately 13% faster routes with lower fuel use.",
          "These figures reflect the 10-destination Silvassa test set rather than universal or city-wide traffic claims.",
        ],
      },
    ],
  },
  {
    slug: "ecoclean",
    index: "06",
    title: "EcoClean",
    shortTitle: "EcoClean",
    categories: ["Open source", "Software", "Environmental technology"],
    role: "Creator & developer",
    featuredTier: "secondary",
    headline: "Making cleanliness measurable, visible and rewarding.",
    summary:
      "Built EcoClean, an open-source gamified cleanliness application used by school students over a six-month period.",
    highlights: [
      "Used by school students over a 6-month period",
      "Experience points (XP) and monthly reward mechanics",
      "Reported 56% reduction in trash during the project",
      "Open-source codebase",
    ],
    accentTone: "orange",
    externalLinks: [
      {
        label: "Open-Source Repository",
        href: "https://github.com/YOUR_GITHUB_USERNAME/ecoclean",
        isPlaceholder: true,
      },
    ],
    specs: [
      { label: "Duration", value: "6-month school deployment" },
      { label: "Mechanics", value: "Experience points (XP) & monthly rewards" },
      { label: "Reported outcome", value: "56% reduction in trash during project" },
      { label: "License", value: "Open source" },
    ],
    assets: [
      {
        id: "ec-app-screens",
        label: "ASSET SLOT 06A · ECOCLEAN APPLICATION SCREENSHOTS",
        kind: "screenshot",
        expectedPath: "/images/projects/ecoclean/app-screens.png",
        caption:
          "Actual EcoClean application screenshots showing XP tracking and reward cycle.",
        aspectRatio: "16 / 10",
        alt: "EcoClean application interface screenshot",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Behavioral feedback loop",
        paragraphs: [
          "Sustaining cleanliness habits in a school environment requires making participation visible and immediately acknowledged rather than relying on one-off reminders.",
          "EcoClean introduced an experience-point (XP) and monthly reward loop so students could track contributions consistently over six months.",
        ],
      },
      {
        number: "02",
        title: "Six-month observation",
        paragraphs: [
          "Across the six-month project period with school students, a 56% reduction in trash was reported during the project.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): {
  prev: ProjectItem;
  next: ProjectItem;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
