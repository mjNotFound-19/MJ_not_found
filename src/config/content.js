import googleLogo from "../assets/google-logo.svg";

export const CONTACT = {
  email: "manasjha.015@gmail.com",
  location: "Atlanta, GA",
  citizenship: "US Citizen",
  availability: "Open to hybrid on-site",
  github: "https://github.com/mjNotFound-19",
  linkedin: "https://linkedin.com/in/mjNotFound19",
  website: "https://manasjha.online",
};

export const HERO = {
  roles: [
    "building a local-first OS for AI agents",
    "engineering AI agents at DevHawk AI",
    "shipping data-intensive systems on GCP",
    "forecasting demand across 1,500+ suppliers",
  ],
  badges: ["AI coding agents", "LLM evaluation", "RAG", "Google Cloud"],
  stats: [
    {
      label: "Building on GCP",
      value: "2+ yrs",
      meta: "Cloud, data-intensive systems",
    },
    {
      label: "Network flows monitored",
      value: "15M+/min",
      meta: "Grafana + Cloud Datastore",
      projectId: "cat-network-traffic",
    },
    {
      label: "Supplier forecast error",
      value: "13.4% WAPE",
      meta: "TFT + TimesFM, 1,500+ suppliers",
      projectId: "supply-chain-tft",
    },
    {
      label: "Race simulations",
      value: "4M",
      meta: "Per Grand Prix, live on f1.h",
      projectId: "flat-out-f1",
    },
  ],
  spotlight: [
    {
      title: "Stealth startup",
      org: "Founder",
      status: "Current",
      description:
        "A local-first operating system for AI agents: workloads run on-device by default and burst to rented cloud GPUs when local resources run short. I own the architecture and implementation.",
    },
    {
      title: "DevHawk AI",
      org: "AI Engineer",
      status: "Current",
      description:
        "Building AI agents and LLM-powered tooling that take software work from idea to shipped code.",
    },
  ],
};

export const MOMENTUM_TRACK = [
  {
    id: "clinical-rag",
    eyebrow: "Clinical AI research",
    title: "Cardiometabolic RAG evaluation",
    description:
      "Retrieval and response-quality refinement for a conversational mHealth assistant where clinical grounding and citation traceability are non-negotiable.",
    tag: "Responsible AI",
    metric: "100+ applicants cohort",
    accent: "#7dd3fc",
    poster: null,
  },
  {
    id: "llm-eval",
    eyebrow: "Frontier model testing",
    title: "Structured LLM benchmarking",
    description:
      "Concurrent contractor projects evaluating frontier LLM behavior with rubrics, authored prompts, reference solutions, and test cases.",
    tag: "Model evaluation",
    metric: "Multi-lab contracts",
    accent: "#c084fc",
    poster: null,
  },
  {
    id: "forecasting",
    eyebrow: "Caterpillar forecasting",
    title: "Temporal Fusion Transformer pipeline",
    description:
      "Supplier demand forecasting at 1,500+ supplier scale using multi-scale feature engineering, quantile loss, and strict no-future-leakage evaluation.",
    tag: "Applied ML",
    metric: "13.4% WAPE",
    accent: "#34d399",
    poster: null,
  },
  {
    id: "infrastructure",
    eyebrow: "Infrastructure analytics",
    title: "Network anomaly triage",
    description:
      "Real-time traffic classification and anomaly detection with Grafana dashboards ingesting 15M+ records per minute and LDAP access control.",
    tag: "Data systems",
    metric: "15M+ records/min",
    accent: "#f59e0b",
    poster: null,
  },
];

export const MOMENTUM_PILLS = [
  "AI coding agents",
  "Frontier LLM evaluation",
  "Temporal Fusion Transformer",
  "Anomaly detection",
  "15M+ records/min",
  "RAG",
];

export const ABOUT_FEATURES = [
  {
    title: "AI coding agents",
    detail: "Build + evaluate",
    description:
      "I write frontier-model coding benchmarks and judge test cases, and I'm building a local-first operating system for running AI agents.",
  },
  {
    title: "Cloud data systems",
    detail: "2+ yrs on GCP",
    description:
      "High-throughput pipelines on Google Cloud: ML flow classification over 15M+ records per minute, Grafana observability and LDAP-based access control.",
  },
  {
    title: "Applied ML + evaluation",
    detail: "Measured, not guessed",
    description:
      "TFT and TimesFM forecasting at 13.4% WAPE, RAG pipelines with grounding metrics, and rubric-based evaluation of LLM output.",
  },
];

export const EXPERIENCE = [
  {
    role: "CTO",
    org: "Veda Sip & Bite - Pune, India (Remote)",
    period: "Nov 2026 - Present",
    bullets: [
      "Laid down how Veda builds products, run by a 13-role AI agent team and a shared knowledge base of 44 sourced notes, by designing a harness where every card moves spec, build, verify, done, specs freeze before any code, builds stop after 3 failed tries, and independent gates check the work without seeing the builder's reasoning.",
      "Cut phone load time from about 13 s to about 2 s and page weight from 9-10 MB to a few hundred KB (Lighthouse performance 28-29 to 97-100) by rebuilding the Wix site as static, search-readable pages with structured data, a sitemap, Instagram reels and Google reviews.",
      "Shipped 6 reviewed pull requests through one tested path, guarded by 79 automated unit, API and end-to-end tests, by setting up dev, staging, prod and live environments on AWS in Terraform, with CI, magic-link sign-in, role-based access and secrets kept out of the code.",
      "Turned the founders' knowledge transfer into a phased roadmap, brand site first and online shop second, by researching the brand, its market and its competitors, then standing up the shop's staging and production stacks on S3 and CloudFront with Razorpay payments.",
    ],
  },
  {
    role: "AI Engineer",
    highlight: { value: "AI agents", label: "for software delivery" },
    org: "DevHawk AI",
    period: "Oct 2026 - Present",
    bullets: [
      "Forward-deployed engineering: Turn client teams' manual work into automated workflows that run in production by working hands-on with each team to map how the work gets done, then building the workflows and software that automate it, from first conversation to production.",
      "Harness engineering: Help AI agents turn tickets into reviewed, tested code by improving DevHawk's software factory: the agent harness, its checks and its tooling.",
      "Solution architecture: Make every solution fit the client's existing systems, data and constraints by designing around their infrastructure rather than replacing it.",
    ],
  },
  {
    role: "Founder",
    highlight: { value: "Agent OS", label: "local-first, cloud GPU burst" },
    org: "Stealth Startup - United States",
    period: "Aug 2026 - Present",
    bullets: [
      "Building a local-first operating system that runs AI agents on the user's own machine by default and bursts to rented cloud GPU compute only when local resources are constrained.",
      "Own the system architecture and implementation.",
    ],
  },
  {
    role: "AI & Machine Learning Researcher (Contract)",
    highlight: { value: "Frontier", label: "model coding benchmarks" },
    org: "Handshake - Remote",
    period: "May 2026 - Oct 2026",
    bullets: [
      "Enabled leading AI labs to measure frontier models' coding ability repeatably by authoring advanced software-engineering benchmark problems, reference solutions and automated judge test cases.",
      "Assessed frontier LLM and multimodal output across correctness, instruction-following, factuality and safety by applying structured rubrics and writing evaluations used in downstream model assessment.",
    ],
  },
  {
    role: "AI Researcher",
    highlight: { value: "<10 of 100+", label: "selected for the research team" },
    org: "Purdue University CS Dept. - West Lafayette, IN",
    period: "May 2026 - Aug 2026",
    bullets: [
      "Earned one of fewer than 10 places from 100+ applicants on an interdisciplinary research team advised by Dr. Qinglan Ding and Dr. Tianyi Zhang.",
      "Enabled multi-step health conversations for adults managing cardiovascular and metabolic risk by designing and implementing the chatbot's LLM orchestration layer: component interfaces, control flow and conversational workflows.",
      "Made the chatbot's answers grounded and citation-traceable, measured by retrieval-accuracy, grounding and unsupported-claim-rate metrics I defined, by architecting a RAG pipeline with persona-aware context assembly.",
    ],
  },
  {
    role: "Data Science Researcher - Supply Chain Forecasting",
    highlight: { value: "13.4% WAPE", label: "across 1,500+ suppliers" },
    org: "Caterpillar Inc. (The Data Mine) - West Lafayette, IN",
    period: "Aug 2025 - May 2026",
    bullets: [
      "Achieved 13.4% WAPE on held-out demand forecasts across 1,500+ suppliers by developing and fine-tuning Temporal Fusion Transformer and TimesFM models.",
      "Kept forecasts reliable under production schema and data-quality constraints by owning the end-to-end pipeline: procurement and shipment data ingestion, feature construction, training, held-out validation and error analysis.",
    ],
  },
  {
    role: "Data Science Researcher - Network Security Analytics",
    highlight: { value: "15M+/min", label: "network flows monitored" },
    org: "Caterpillar Inc. (The Data Mine) - West Lafayette, IN",
    period: "Jan 2025 - May 2025",
    bullets: [
      "Enabled real-time monitoring of 15M+ network flow records per minute for incident response by designing and deploying Grafana dashboards.",
      "Supported WAN capacity planning and anomaly detection by engineering a high-throughput traffic analysis platform on Google Cloud Datastore with ML-based flow classification.",
      "Secured access to internal network analytics and WAN planning tools by implementing role-aware LDAP authentication.",
    ],
  },
  {
    role: "Data Science Researcher - Agricultural Forecasting",
    highlight: { value: "3 states", label: "corn + soybean forecasts" },
    org: "BASF (The Data Mine) - West Lafayette, IN",
    period: "Aug 2024 - Dec 2024",
    bullets: [
      "Forecast corn and soybean production across 3 states (Indiana, Iowa and Illinois) by building geospatial ML models.",
      "Gave the models consistent multi-source inputs by building scalable ETL pipelines that integrate agricultural and remote-sensing data.",
    ],
  },
  {
    role: "Machine Learning Intern",
    highlight: { value: "IDS + SIEM", label: "automotive intrusion detection" },
    org: "Avolta, Inc. - Remote",
    period: "Dec 2023 - Jun 2024",
    bullets: [
      "Supported automotive security with on-device intrusion detection by building Python ML models and intrusion detection systems (IDS) with SIEM tooling on Raspberry Pi / Raspbian hardware.",
    ],
  },
];

export const PROJECTS = [
  {
    id: "agent-os",
    accent: "#00AEEF",
    title: "Stealth - A Local-First OS for AI Agents",
    tag: "Founder / in stealth",
    description:
      "An operating system for AI agents that puts your own machine first. Agent workloads run on-device by default, and when local resources run short it seamlessly bursts to rented cloud GPU compute.",
    highlights: [
      "Local-first: agent workloads run on-device by default.",
      "Bursts seamlessly to rented cloud GPU compute when local resources are constrained.",
      "I own the system architecture and implementation.",
    ],
    stack: ["AI agents", "Local-first", "On-device compute", "Cloud GPU bursting"],
    metrics: [],
    poster: null,
    mediaPanel: false,
    cta: {
      label: "Ask about it",
      href: "#contact",
    },
  },
  {
    id: "flat-out-f1",
    accent: "#FF8000",
    title: "Flat Out F1 - Race Intelligence",
    tag: "4M-race Monte Carlo + strategy",
    description:
      "A lap-by-lap F1 race simulator that runs every Grand Prix 4,000,000 times: tyre wear, pit strategy, safety cars, overtakes and reliability. A pace model trained on real race laps feeds it, and every prediction is scored against the result in a walk-forward backtest.",
    highlights: [
      "Pace model learns fuel- and tyre-corrected race pace from 60 audited Grands Prix (2024-2026), with calibrated uncertainty.",
      "Predicts tyre strategy and pit windows, plus car-adjusted driver and constructor ratings.",
      "Beats the 'finish where you start' baseline by 12% on ranked probability score, retrained before every race.",
    ],
    stack: ["Python", "NumPy", "LightGBM", "FastF1", "GSAP", "Playwright"],
    metrics: [
      { label: "Sims per race", value: "4M" },
      { label: "GPs audited", value: "60" },
      { label: "vs grid baseline", value: "-12% error" },
    ],
    poster: "/assets/flatout-grid.svg",
    // Rendered as a live miniature of f1.h (see F1ProjectCard).
    summary:
      "Every Grand Prix simulated 4,000,000 times, lap by lap, from a pace model trained on real race laps and scored against every result.",
    repo: "https://github.com/mjNotFound-19/Flat_Out_F1_V2",
    cta: {
      label: "Open f1.h",
      href: "/f1/",
    },
  },
  {
    id: "supply-chain-tft",
    accent: "#34D399",
    title: "Supply Chain Forecasting - Caterpillar",
    tag: "Production forecasting",
    description:
      "Temporal Fusion Transformer and TimesFM models forecasting supplier demand across 1,500+ suppliers, built under production schema and data-quality constraints.",
    highlights: [
      "Owned the pipeline end to end: ingestion, feature construction, training, held-out validation and error analysis.",
      "Integrated procurement and shipment data with strict no-future-leakage evaluation.",
      "Reached 13.4% WAPE on held-out data.",
    ],
    stack: ["PyTorch Forecasting", "Temporal Fusion Transformer", "TimesFM", "Python", "pandas"],
    metrics: [
      { label: "WAPE", value: "13.4%" },
      { label: "Suppliers", value: "1,500+" },
    ],
    poster: "/assets/docs/supply_chain_poster.jpeg",
    cta: {
      label: "View poster",
      href: "/assets/docs/supply_chain_poster.jpeg",
    },
  },
  {
    id: "cat-network-traffic",
    accent: "#A78BFA",
    title: "Network Security Analytics - Caterpillar",
    tag: "Network analytics",
    description:
      "A high-throughput network traffic analysis platform with ML-based flow classification, supporting WAN capacity planning and anomaly detection for Caterpillar's IT org.",
    highlights: [
      "Built on Google Cloud Datastore with ML-based flow classification.",
      "Grafana dashboards monitoring 15M+ network flow records per minute in real time.",
      "LDAP-based authentication for role-aware access to analytics and WAN planning tools.",
    ],
    stack: ["Google Cloud Datastore", "Python", "Grafana", "LDAP"],
    poster: "/assets/docs/Caterpillar_poster1.pdf",
    mediaPanel: false,
    cta: {
      label: "View poster",
      href: "/assets/docs/Caterpillar_poster1.pdf",
    },
  },
  {
    id: "avolta-security",
    accent: "#F43F5E",
    title: "Automotive Intrusion Detection - Avolta",
    tag: "Security + embedded ML",
    description:
      "Python software, ML models and intrusion detection systems running on Raspberry Pi hardware for automotive security.",
    highlights: [
      "IDS with SIEM tooling for security event triage.",
      "Lightweight models deployed on Raspbian for on-device inference.",
    ],
    stack: ["Python", "IDS", "SIEM", "Raspberry Pi", "Linux"],
    metrics: [],
    poster: null,
    mediaPanel: false,
    cta: {
      label: "Discuss security work",
      href: "#contact",
    },
  },
];

export const SKILLS = {
  "AI Coding & Evaluation": [
    "AI coding agents",
    "Frontier-model benchmarks",
    "Automated judge tests",
    "Adversarial test design",
    "Rubric-based evaluation",
    "LLM orchestration",
    "RAG",
  ],
  "AI Agents & Automation": [
    "Multi-agent design with Claude",
    "Scheduled autonomous workflows",
    "Human-in-the-loop approval gates",
    "Agent guardrails (test gates, run locking)",
    "Official-source verification",
    "Prompt & tool design",
    "Agent connectors (email, phone alerts)",
    "Monitoring & observability",
    "Alerting with acknowledgement",
  ],
  "Languages & Cloud": [
    "Python",
    "JavaScript / TypeScript",
    "SQL",
    "C",
    "Bash",
    "Node.js",
    "Google Cloud Platform",
    "Cloud Datastore",
    "LDAP",
    "Grafana",
    "Linux",
    "Git",
  ],
  "ML & Statistics": [
    "PyTorch",
    "TensorFlow / Keras",
    "scikit-learn",
    "XGBoost",
    "LightGBM",
    "Ridge regression",
    "Monte Carlo simulation",
    "Probabilistic forecasting & calibration",
    "RPS, log loss, Brier score",
    "Walk-forward backtesting",
    "Leakage testing",
    "Bootstrap confidence intervals",
    "Multiple-comparison correction",
    "Champion/challenger experiments",
    "Radar nowcasting (optical flow)",
    "IDS",
    "SIEM",
    "Network traffic analysis",
  ],
  "Data Engineering": [
    "pandas",
    "NumPy",
    "SciPy",
    "ETL pipelines",
    "API data pipelines (FastF1, Open-Meteo, RainViewer, OpenStreetMap)",
    "Parquet",
    "Immutable versioned outputs",
    "Schema & contract validation",
    "Web scraping with cross-source validation",
    "Multiprocessing",
  ],
  // What this portfolio, its bucket list page and f1.h (manasjha.online/f1) are built with.
  "Frontend, UI/UX & Motion": [
    "React",
    "Vite",
    "Tailwind CSS",
    "Vanilla JavaScript (ES modules)",
    "Framer Motion",
    "GSAP (ScrollTrigger, SplitText)",
    "Lenis smooth scroll",
    "Three.js",
    "WebGL / GLSL shaders",
    "Canvas 2D",
    "SVG animation & data viz",
    "Interactive maps",
    "3D asset pipeline (Blender scripting, glTF)",
    "Web Audio API",
    "Responsive design",
    "Accessibility & reduced motion",
    "Design systems",
    "Web performance",
  ],
  "Software Engineering": [
    "Automated testing (unit, contract, reproducibility)",
    "Playwright browser automation",
    "FFmpeg",
    "Command-line tooling",
    "GitHub Pages deployment",
    "Technical writing (experiment logs, runbooks)",
  ],
};

export const CERTIFICATIONS = [
  {
    title: "Google AI Professional Certificate",
    issuer: "Google Career Certificates",
    date: "May 2026",
    logo: googleLogo,
    link: "https://www.credly.com/badges/0ddf776f-59be-443a-ba4d-828372c0386f/linked_in_profile",
  },
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google Career Certificates",
    date: "June 2023",
    logo: googleLogo,
    link: "https://www.credly.com/badges/f4aed5da-536f-4f3d-9f4c-dd80c17dd9e6/linked_in_profile",
  },
  {
    title: "AI Agent Fundamentals",
    issuer: "Certificate",
  },
  {
    title: "AI Fundamentals",
    issuer: "Certificate",
  },
];
