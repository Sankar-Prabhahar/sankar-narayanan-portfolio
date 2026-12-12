export type ProjectSlug =
  | "krishimitra"
  | "pinn-research"
  | "genz-translator"
  | "divya-dristi"
  | "route-optimizer"
  | "ecoclean"
  | "qwen-in-c"
  | "physlab";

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
    role: "Co-founder & CEO — AI & software",
    association: "ThinkNest",
    featuredTier: "primary",
    headline: "Technology should reach the fields, not stop at the laboratory.",
    summary:
      "Co-founded ThinkNest and lead AI/software for KrishiMitra, an agricultural rover system deployed across 10+ farms and supporting 50+ farmers in India.",
    highlights: [
      "Agricultural rover with OpenCV & YOLOv8 vision",
      "Crop, soil and environment sensing for field monitoring",
      "Multilingual mobile application",
      "Deployed across 10+ farms",
      "Supported more than 50 farmers",
    ],
    accentTone: "cobalt",
    externalLinks: [
      {
        label: "Project Repository / Demo",
        href: "https://github.com/Sankar-Prabhahar/krishimitra",
      },
    ],
    specs: [
      { label: "Role", value: "Co-founder & CEO — AI & software" },
      { label: "Association", value: "ThinkNest" },
      { label: "Deployments", value: "10+ farms" },
      { label: "Farmers supported", value: "50+" },
      { label: "Vision & sensing", value: "OpenCV · YOLOv8 · crop/soil sensing" },
      { label: "Interface", value: "Rover + multilingual mobile app" },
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
          "KrishiMitra rover undergoing soil-bed testing among young plants, ahead of field deployment.",
        aspectRatio: "4 / 5",
        alt: "KrishiMitra agricultural rover being tested on a soil bed with young plants",
        isAvailable: true,
      },
      {
        id: "km-hardware-proto",
        label: "ASSET SLOT 01C · HARDWARE / PROTOTYPE PHOTOGRAPH",
        kind: "hardware",
        expectedPath: "/images/projects/krishimitra/prototype-hardware.jpg",
        caption:
          "KrishiMitra rover prototype — camera unit, compute board and wheeled chassis.",
        aspectRatio: "4 / 3",
        alt: "KrishiMitra rover prototype with camera and compute board",
        isAvailable: true,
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
          "Co-founding ThinkNest, we started KrishiMitra to bridge the gap between modern AI tooling and practical, field-usable decision support for small-scale farmers in India.",
          "The goal from the beginning was not to build a lab demo, but a dependable assistant that farmers could actually pick up and use.",
        ],
      },
      {
        number: "03",
        title: "What I built",
        paragraphs: [
          "As co-founder leading AI and software, I built the rover's vision-and-sensing pipeline, the multilingual mobile application, and the AI-powered farming assistance layer connecting them.",
        ],
        bullets: [
          "Camera-equipped agricultural rover performing field-level monitoring.",
          "OpenCV and YOLOv8 vision integrated with crop, soil and environment sensing.",
          "Multilingual mobile interface tailored for accessible, low-friction interaction.",
          "AI-powered farming assistance delivering structured, actionable guidance.",
        ],
      },
      {
        number: "04",
        title: "Technical architecture",
        paragraphs: [
          "The rover collects crop, soil and environmental signals in the field; OpenCV/YOLOv8 vision models and the sensing layer turn those signals into structured observations, which the mobile application and AI assistance layer present to farmers in their own language — keeping round-trip complexity low so the experience remains responsive under variable field conditions.",
        ],
      },
      {
        number: "05",
        title: "Testing and feedback",
        paragraphs: [
          "KrishiMitra has been deployed across 10+ farms and supports more than 50 farmers. Direct field exposure surfaced real constraints around language clarity, screen readability outdoors, and how farmers phrased questions compared to textbook prompts.",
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
    // No public paper URL supplied yet — no external button is rendered.
    externalLinks: [],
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
      "Independent computational research — not a clinically validated diagnostic tool. No synthetic accuracy numbers or clinical claims are presented.",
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
      "Trained GenZ Translator, a 29.7-million-parameter language model from scratch, designed to translate Gen Z slang into conventional English.",
    highlights: [
      "29.7M-parameter model trained from scratch",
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
        href: "https://huggingface.co/spaces/Sankar-2910/genz-translator",
      },
    ],
    specs: [
      { label: "Parameter count", value: "29.7M parameters" },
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
        title: "Why train a 29.7M-parameter model from scratch",
        paragraphs: [
          "Informal internet language evolves faster than standard corpora, and most large models treat slang normalization as an incidental side effect of massive scale.",
          "Training a focused 29.7-million-parameter model from scratch was an exercise in building a compact, purposeful system that solves a narrow linguistic translation task without unnecessary compute overhead.",
        ],
      },
      {
        number: "02",
        title: "Architecture & training focus",
        paragraphs: [
          "Built as a sequence-to-sequence / transformer translation pipeline tailored to informal-to-conventional English phrasing, keeping the parameter budget tight at 29.7M parameters.",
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
      "Interactive examples shown in the tool panel are illustrative input/output pairs demonstrating the translation format.",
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
    // No public repository supplied yet — no external button is rendered.
    externalLinks: [],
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
          "Divya Dristi eyewear prototype — worn view, front camera and sensing modules, and internal electronics.",
        aspectRatio: "1 / 1",
        alt: "Divya Dristi assistive eyewear prototype worn by the builder, with front camera close-ups",
        isAvailable: true,
      },
      {
        id: "dd-earpiece-closeup",
        label: "ASSET SLOT 04B · EARPIECE & HARDWARE CLOSE-UP",
        kind: "hardware",
        expectedPath: "/images/projects/divya-dristi/earpiece-closeup.jpg",
        caption:
          "Earlier Divya Dristi headset build — earpiece audio output, ultrasonic sensing and internal electronics.",
        aspectRatio: "1 / 1",
        alt: "Earlier Divya Dristi headset build showing earpiece, ultrasonic sensors and internal electronics",
        isAvailable: true,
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
    // No public repository supplied yet — no external button is rendered.
    externalLinks: [],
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
      "Built EcoClean, an open-source gamified cleanliness platform with AI-vision verification, engaging 250+ school students over six months.",
    highlights: [
      "Engaged 250+ students over a 6-month period",
      "AI-vision verification of waste-disposal reports",
      "Experience points (XP), streaks and monthly rewards",
      "Reported 56% reduction in litter during the project",
      "Open-source codebase",
    ],
    accentTone: "orange",
    externalLinks: [
      {
        label: "Open-Source Repository",
        href: "https://github.com/Sankar-Prabhahar/ecoclean",
      },
    ],
    specs: [
      { label: "Duration", value: "6-month school deployment" },
      { label: "Students engaged", value: "250+" },
      { label: "Verification", value: "Fine-tuned AI vision model" },
      { label: "Mechanics", value: "XP · streaks · monthly rewards" },
      { label: "Reported outcome", value: "56% reduction in litter during project" },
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
          "EcoClean pairs camera/QR reporting with fine-tuned AI-vision verification — structured confidence outputs for waste disposal, litter reports and bin suggestions — and an experience-point (XP), streak and monthly-reward loop so students could track contributions consistently over six months.",
        ],
      },
      {
        number: "02",
        title: "Six-month observation",
        paragraphs: [
          "Across the six-month project period, EcoClean engaged 250+ students and a 56% reduction in litter was reported during the project.",
        ],
      },
    ],
  },
  {
    slug: "qwen-in-c",
    index: "07",
    title: "Qwen-in-C",
    shortTitle: "Qwen-in-C",
    categories: ["Open source", "Systems programming", "LLM inference"],
    role: "Creator & developer",
    featuredTier: "secondary",
    headline: "A transformer runtime written in C, engineered for the metal.",
    summary:
      "Prototyped a C-based transformer inference runtime with GGUF loading, grouped-query attention and KV caching, Q6_K kernels, AVX2 paths and top-k Mixture-of-Experts routing.",
    highlights: [
      "GGUF model loading and transformer inference in C",
      "Architecture-metadata detection",
      "Grouped-query attention with KV caching",
      "Q6_K matrix–vector kernels with AVX2 paths",
      "Top-k Mixture-of-Experts routing",
    ],
    accentTone: "ink",
    externalLinks: [
      {
        label: "Source Code",
        href: "https://github.com/Sankar-Prabhahar/qwen-in-c",
      },
    ],
    specs: [
      { label: "Language", value: "C" },
      { label: "Model format", value: "GGUF loading & inference" },
      { label: "Attention", value: "Grouped-query attention · KV cache" },
      { label: "Kernels", value: "Q6_K matrix–vector · AVX2 paths" },
      { label: "Routing", value: "Top-k Mixture-of-Experts" },
    ],
    assets: [
      {
        id: "qc-runtime-capture",
        label: "ASSET SLOT 07A · RUNTIME CAPTURE",
        kind: "screenshot",
        expectedPath: "/images/projects/qwen-in-c/runtime-terminal.png",
        caption:
          "Terminal capture of the Qwen-in-C inference runtime (owner-supplied asset).",
        aspectRatio: "16 / 10",
        alt: "Qwen-in-C transformer inference runtime running in a terminal",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Why a runtime in C",
        paragraphs: [
          "High-level frameworks hide everything that makes inference fast or slow: memory layout, kernel shapes, cache behaviour. Writing the runtime in C forces those decisions into the open — and makes performance a property of the code, not the framework.",
        ],
      },
      {
        number: "02",
        title: "Architecture: from GGUF to tokens",
        paragraphs: [
          "The runtime loads GGUF models and detects architecture metadata before execution, then runs transformer inference with grouped-query attention and KV caching so long generations reuse computed state instead of recomputing it.",
        ],
        bullets: [
          "GGUF model loading with architecture-metadata detection.",
          "Grouped-query attention (GQA) with KV caching.",
          "Top-k Mixture-of-Experts routing over the model's experts.",
        ],
      },
      {
        number: "03",
        title: "Kernels: Q6_K and AVX2",
        paragraphs: [
          "The hot path is matrix–vector multiplication against quantized weights. Q6_K kernels with AVX2 vector paths keep that inner loop tight, which is where a hand-written runtime earns its keep over a naive implementation.",
        ],
      },
    ],
  },
  {
    slug: "physlab",
    index: "08",
    title: "PhysLab",
    shortTitle: "PhysLab",
    categories: ["AI", "Computational physics", "Education"],
    role: "Creator & developer",
    featuredTier: "secondary",
    headline: "Where the tutor explains — and the engine decides.",
    summary:
      "Built PhysLab, an AI-assisted virtual physics laboratory combining a Llama 3.1 8B tutor with a deterministic physics engine for interactive mechanics experiments.",
    highlights: [
      "Llama 3.1 8B tutor paired with a deterministic physics engine",
      "Personalized concept explanations and hints",
      "Guided feedback with error diagnosis",
      "Interactive mechanics experiments",
    ],
    accentTone: "cobalt",
    externalLinks: [
      {
        label: "Source Code",
        href: "https://github.com/Sankar-Prabhahar/PhysLab",
      },
    ],
    specs: [
      { label: "AI tutor", value: "Llama 3.1 8B" },
      { label: "Physics engine", value: "Deterministic simulation" },
      { label: "Feedback", value: "Explanations · hints · error diagnosis" },
      { label: "Domain", value: "Interactive mechanics experiments" },
    ],
    assets: [
      {
        id: "pl-interface-capture",
        label: "ASSET SLOT 08A · INTERFACE CAPTURE",
        kind: "screenshot",
        expectedPath: "/images/projects/physlab/interface.png",
        caption:
          "PhysLab interface during an interactive mechanics experiment (owner-supplied asset).",
        aspectRatio: "16 / 10",
        alt: "PhysLab virtual physics laboratory interface",
      },
    ],
    caseStudySections: [
      {
        number: "01",
        title: "Tutor and engine, separate jobs",
        paragraphs: [
          "A language model alone will happily explain physics it cannot compute. PhysLab splits the work: a Llama 3.1 8B tutor handles explanation, hints and dialogue, while a deterministic physics engine owns the simulation — so every number the tutor discusses comes from the engine, not from the model's imagination.",
        ],
      },
      {
        number: "02",
        title: "Feedback that diagnoses",
        paragraphs: [
          "When an experiment goes wrong, the tutor doesn't just mark it incorrect. Guided feedback targets the specific misconception behind the error, pairing personalized concept explanations with hints that let the student retry with understanding.",
        ],
        bullets: [
          "Personalized concept explanations pitched to the learner's current step.",
          "Hints on demand instead of answers on tap.",
          "Error diagnosis tied to the deterministic engine's actual state.",
        ],
      },
      {
        number: "03",
        title: "Interactive mechanics experiments",
        paragraphs: [
          "Students run mechanics experiments directly in the lab, observe outcomes from the engine, and discuss them with the tutor — turning passive reading about motion and forces into manipulation, prediction and correction.",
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
