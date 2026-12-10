export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudySection {
  num: string;
  title: string;
  body: string;
  bullets?: string[];
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  stack: string[];
  sectionHeadline: string;
  sectionEmphasis: string;
  speechBubble: string;
  summary: string;
  liveUrl?: string;
  githubUrl: string;
  ctaLabel: string;
  accentBg: string;
  mockupType: 'lenden' | 'reachinbox' | 'forgeai' | 'litellm' | 'clipy' | 'analytics';
  metrics: CaseStudyMetric[];
  meta: {
    role: string;
    timeline: string;
    focus: string;
  };
  deepDive: CaseStudySection[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date?: string;
  credentialUrl: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Oracle AI Database SQL Certified Associate',
    issuer: 'Oracle',
    date: 'Nov 2026',
    credentialUrl: 'https://drive.google.com/file/d/1vF7xnwpZR-AtkU4mjqydw6iuqKMi_jx_/view?usp=sharing',
  },
  {
    name: 'Cyber Security and Privacy',
    issuer: 'NPTEL',
    credentialUrl: 'https://drive.google.com/file/d/10asuGDARuB3eG-drTdL0NJ_BO2NfMO9R/view?usp=sharing',
  },
];

export interface ExperienceItem {
  num: string;
  org: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface GalleryItem {
  title: string;
  tag: string;
  description: string;
  url: string;
  repoUrl?: string;
  isLive?: boolean;
  accent: string;
  codeSnippet: string;
}

export interface PolaroidItem {
  caption: string;
  badge: string;
  subtitle: string;
  tilt: string;
  tapeTilt: string;
  bgTint: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Vaishnavi Singh',
  eyebrow: 'Vaishnavi Singh · Backend, Data & Applied AI',
  heroWords: ['trust.', 'act on.', 'scale with.'],
  email: 'vaishnavisingh7989@gmail.com',
  phone: '+91 9335953934',
  github: 'https://github.com/vaishnavisingh095',
  linkedin: 'https://www.linkedin.com/in/vaishnavisingh0/',
  location: 'Chennai, India',
  university: 'SRM Institute of Science and Technology',
  degree: 'B.Tech in Computer Science & Engineering (Cyber Security)',
  cgpa: '8.28 / 10',
  gradYear: '2023 – 2027',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'case-lenden',
    index: '01',
    title: 'Lenden — Voice-First AI Credit Ledger',
    subtitle: 'Voice-first B2B credit ledger for MSMEs using Hindi/Hinglish speech parsing',
    category: 'Applied AI · Full-Stack · TypeScript',
    stack: ['React', 'Express', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Sarvam AI'],
    sectionHeadline: 'Voice-first ledgers, verified to the',
    sectionEmphasis: 'invariant.',
    speechBubble:
      "MSMEs shouldn't have to type invoices. Speak in Hindi or Hinglish — Lenden parses every intent.",
    summary:
      'Architected a voice-first credit ledger for MSMEs to track informal B2B credit without manual typing, using Sarvam AI speech models to transcribe and extract complex multi-intent Hindi/Hinglish audio clips.',
    liveUrl: 'https://lenden-omega.vercel.app/',
    githubUrl: 'https://github.com/vaishnavisingh095/lenden',
    ctaLabel: 'Read case study',
    accentBg: '#233B54',
    mockupType: 'lenden',
    metrics: [
      { value: '89', label: 'Automated Vitest unit & integration tests' },
      { value: 'Multi-Intent', label: 'Hindi / Hinglish speech-to-ledger parsing' },
      { value: 'FIFO', label: 'Automated payment matching across invoices' },
      { value: 'Idempotent', label: 'Safe retries & global error boundaries' },
    ],
    meta: {
      role: 'Creator & Full-Stack Architect',
      timeline: 'Featured Project · Live on Vercel',
      focus: 'Voice AI · Ledger Invariants · PostgreSQL',
    },
    deepDive: [
      {
        num: '01',
        title: 'The Problem',
        body: 'Small and medium B2B merchants in India manage informal credit across dozens of buyers daily, often relying on paper notebooks because manual ERP data entry is slow and error-prone.',
      },
      {
        num: '02',
        title: 'Multi-Intent Voice Parsing Pipeline',
        body: 'Integrated Sarvam AI speech models to transcribe Hindi and Hinglish audio clips and route them through a strict JSON schema extraction pipeline.',
        bullets: [
          'Separates a single spoken clip into discrete transaction records: received payments, new credit debits, and promised repayment dates.',
          'Enforces deterministic schema validation before any database mutation occurs.',
        ],
      },
      {
        num: '03',
        title: 'Financial Invariants & Verification',
        body: 'Implemented FIFO payment matching, idempotency keys to prevent duplicate ledger entries on network retries, and global error boundaries.',
        bullets: [
          'Verified ledger invariants with 89 automated Vitest unit and integration tests.',
          'Type-safe PostgreSQL persistence powered by Drizzle ORM.',
        ],
      },
    ],
  },
  {
    id: 'case-reachinbox',
    index: '02',
    title: 'ReachInbox — Distributed Email Scheduling Engine',
    subtitle: 'Asynchronous job scheduling and rate-limited outreach dispatch platform',
    category: 'Distributed Systems · Queues · Backend',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'BullMQ'],
    sectionHeadline: 'Queued, retried, and delivered at',
    sectionEmphasis: 'scale.',
    speechBubble:
      '1,000+ recipients, zero SMTP throttling. BullMQ + Redis handle retries and rate limits cleanly.',
    summary:
      'Engineered an asynchronous job scheduling and email dispatch platform capable of executing delayed multi-stage outreach campaigns with resilient background workers.',
    githubUrl: 'https://github.com/vaishnavisingh095/reachinbox-email-scheduler',
    ctaLabel: 'Read case study',
    accentBg: '#1D334A',
    mockupType: 'reachinbox',
    metrics: [
      { value: '1,000+', label: 'Bulk recipients processed without throttling' },
      { value: 'BullMQ', label: 'Redis-backed delayed job orchestration' },
      { value: 'Exp. Backoff', label: 'Automated transient failure recovery' },
      { value: 'Audit Logs', label: 'Worker telemetry & failure tracking' },
    ],
    meta: {
      role: 'Backend Systems Engineer',
      timeline: 'Featured Project · TypeScript',
      focus: 'Message Queues · Rate Limiting · REST APIs',
    },
    deepDive: [
      {
        num: '01',
        title: 'Architecture Overview',
        body: 'Designed a decoupled producer–consumer architecture where REST APIs enqueue campaign stages into Redis-backed BullMQ queues, isolating HTTP latency from SMTP delivery.',
      },
      {
        num: '02',
        title: 'Resilience & Rate Limiting',
        body: 'Configured sliding-window rate limiters and exponential backoff retries to prevent SMTP provider throttling during 1,000+ recipient bursts.',
        bullets: [
          'Delayed multi-stage follow-ups scheduled deterministically in BullMQ.',
          'Dead-letter inspection and failure audit logging stored in PostgreSQL.',
        ],
      },
      {
        num: '03',
        title: 'Telemetry & REST APIs',
        body: 'Built RESTful endpoints for campaign creation, per-recipient scheduling state, live worker telemetry, and delivery diagnostics.',
      },
    ],
  },
  {
    id: 'case-forgeai',
    index: '03',
    title: 'ForgeAI — Autonomous Multi-Agent Factory',
    subtitle: 'Automated agent synthesis, evaluation, and critic–optimizer prompt refinement',
    category: 'Applied AI · Evaluation · Python',
    stack: ['Python', 'Streamlit', 'LiteLLM', 'Evaluation Frameworks'],
    sectionHeadline: 'From raw docs to verified AI',
    sectionEmphasis: 'agents.',
    speechBubble:
      'Give it unstructured domain docs — ForgeAI compiles, evaluates, and refines declarative agents.',
    summary:
      'Developed an automated agent synthesis platform that parses unstructured domain documents and compiles verified declarative agent definitions with schema-enforced output contracts.',
    liveUrl: 'https://forgeai-b9tw868nacubth8dcd68dy.streamlit.app/',
    githubUrl: 'https://github.com/vaishnavisingh095/forgeai',
    ctaLabel: 'Read case study',
    accentBg: '#273E56',
    mockupType: 'forgeai',
    metrics: [
      { value: '20+', label: 'Automated evaluation test cases per agent' },
      { value: 'LLM Judge', label: 'Bias-defended scoring rubric' },
      { value: 'Critic Loop', label: 'Targeted prompt refinement cycle' },
      { value: 'Live', label: 'Deployed on Streamlit Cloud' },
    ],
    meta: {
      role: 'AI Systems Builder',
      timeline: 'Featured Project · Live on Streamlit',
      focus: 'Agent Synthesis · Eval Loops · Observability',
    },
    deepDive: [
      {
        num: '01',
        title: 'Declarative Agent Compilation',
        body: 'Parses unstructured domain briefs and documentation into structured, declarative agent specifications with schema-enforced output contracts.',
      },
      {
        num: '02',
        title: 'Automated 20+ Case Evaluation Loop',
        body: 'Every synthesized agent is benchmarked against a 20+ test case suite scored by a bias-defended LLM judge.',
        bullets: [
          'Targeted critic–optimizer loop iteratively refines prompts where rubric scores dip.',
          'Multi-provider LLM routing powered by LiteLLM.',
        ],
      },
      {
        num: '03',
        title: 'Observability & Deployment',
        body: 'Shipped live on Streamlit Cloud with runtime observability guards to inspect token usage, pass rates, and schema compliance.',
      },
    ],
  },
  {
    id: 'case-litellm',
    index: '04',
    title: 'LiteLLM (BerriAI/litellm) — PRs #54948 & #56681',
    subtitle: 'A2A v1.0 protocol compliance & Anthropic /v1/messages compatibility in a 20k+ star AI gateway',
    category: 'Open Source · Protocol Engineering · Python',
    stack: ['Python', 'Pydantic', 'Protobuf', 'Pytest', 'CI/CD'],
    sectionHeadline: 'Production open source, at 20k+',
    sectionEmphasis: 'stars.',
    speechBubble:
      'Enterprise AI gateway proxying 100+ LLMs. Fixed A2A v1.0 spec drift and non-native Anthropic tool blocks.',
    summary:
      'Contributed to an enterprise AI gateway proxying 100+ LLMs used by thousands of production microservices. Authored PR #54948 (A2A v1.0 securitySchemes compliance) and PR #56681 (opt-in Claude Code tool-block flattening for non-native Anthropic /v1/messages backends).',
    liveUrl: 'https://github.com/BerriAI/litellm/pull/54948',
    githubUrl: 'https://github.com/vaishnavisingh095/litellm',
    ctaLabel: 'Explore PR #54948',
    accentBg: '#192F45',
    mockupType: 'litellm',
    metrics: [
      { value: '2 PRs', label: 'PR #54948 & PR #56681 in BerriAI/litellm' },
      { value: '20k+ ★', label: 'Enterprise AI gateway repository' },
      { value: 'v1.0 ↔ v0.3', label: 'Bidirectional A2A schema compatibility' },
      { value: 'Pytest CI', label: 'Unit & regression suites passing' },
    ],
    meta: {
      role: 'Open Source Contributor',
      timeline: 'BerriAI / litellm',
      focus: 'A2A Protocol · Anthropic Messages · Pytest',
    },
    deepDive: [
      {
        num: '01',
        title: 'A2A v1.0 Protocol Specification Drift (PR #54948)',
        body: 'Identified and resolved Agent-to-Agent (A2A) v1.0 specification drift around httpAuthSecurityScheme that risked breaking downstream agent interoperability, preserving full backward compatibility with A2A v0.3 payloads.',
      },
      {
        num: '02',
        title: 'Anthropic /v1/messages Compatibility (PR #56681)',
        body: 'Added opt-in per-deployment flattening of Claude Code tool blocks (tool_reference, tool_addition, tool_removal, tool_search_tool_result) for non-native Anthropic-compatible backends while keeping native Anthropic untouched.',
      },
      {
        num: '03',
        title: 'Regression Test Suites',
        body: 'Authored comprehensive Pytest unit and regression suites validating bidirectional v0.3 ↔ v1.0 conversions and non-native vs. native Anthropic /v1/messages routing.',
      },
    ],
  },
  {
    id: 'case-clipy',
    index: '05',
    title: 'Clipy (clipy-recorder/clipy) — PR #1009 (Merged)',
    subtitle: 'Cross-language TypeScript & Rust sentence-boundary support for multilingual transcripts',
    category: 'Open Source · TypeScript & Rust · Merged PR',
    stack: ['TypeScript', 'Rust', 'Vitest', 'Transcript Chunking'],
    sectionHeadline: 'Merged upstream across TS &',
    sectionEmphasis: 'Rust.',
    speechBubble:
      'Merged PR #1009 into clipy-recorder/clipy — fixed multilingual transcript segmentation across TS & Rust.',
    summary:
      'Merged upstream PR #1009 into clipy-recorder/clipy (AI-native screen recorder), adding non-Latin sentence-ending punctuation support (Devanagari, Arabic, Urdu, Armenian, Ethiopic, Myanmar, and Khmer) across TypeScript and Rust transcript chunking.',
    liveUrl: 'https://github.com/clipy-recorder/clipy/pull/1009',
    githubUrl: 'https://github.com/vaishnavisingh095/clipy',
    ctaLabel: 'View Merged PR #1009',
    accentBg: '#1F3A3D',
    mockupType: 'clipy',
    metrics: [
      { value: 'MERGED', label: 'Upstream PR #1009 in clipy-recorder/clipy' },
      { value: '9 Scripts', label: 'Indic, Arabic, Urdu, Armenian, Ethiopic, Myanmar, Khmer' },
      { value: 'TS + Rust', label: 'Full parity across chunking & desktop viewer' },
      { value: '132/132', label: 'Vitest unit & regression tests passing' },
    ],
    meta: {
      role: 'Open Source Contributor',
      timeline: 'clipy-recorder / clipy · Merged',
      focus: 'TypeScript · Rust · Unicode Segmentation',
    },
    deepDive: [
      {
        num: '01',
        title: 'Root Cause Across TS & Rust',
        body: 'Transcript chunking in @clipy/transcribe, desktop transcriptLines.ts, and the Rust clipy-local-stt crate only matched Latin and CJK sentence endings, causing non-Latin transcripts to merge across sentences.',
      },
      {
        num: '02',
        title: 'Cross-Language Parity Fix',
        body: 'Extended SENTENCE_END in TypeScript and SENTENCE_ENDS ([char; 16]) in Rust with 9 non-Latin Unicode sentence-ending marks, keeping desktop and CLI segmentation identical.',
      },
      {
        num: '03',
        title: 'Regression Coverage',
        body: 'Added parameterized regression tests across chunking.test.ts (114/114 passing), transcriptLines.test.ts (18/18 passing), and chunking.rs.',
      },
    ],
  },
  {
    id: 'case-razorpay',
    index: '06',
    title: 'Razorpay Payment Gateway Pricing Strategy',
    subtitle: 'SQL hypothesis testing, Kaplan-Meier survival, DiD elasticity, 15-scenario modeling & CUPED A/B testing',
    category: 'Product Analytics · Econometrics · Experimentation',
    stack: ['SQL', 'Python', 'Kaplan-Meier', 'DiD Elasticity', 'CUPED A/B', 'Power BI'],
    sectionHeadline: 'Pricing strategy backed by causal',
    sectionEmphasis: 'evidence.',
    speechBubble:
      'Should Razorpay match Cashfree’s 0% promo? I modeled 213,958 transactions across 15 scenarios and a CUPED RCT to prove why 1.00% wins.',
    summary:
      'End-to-end Product Analytics pricing strategy case study across 3,000 merchants and 213,958 transactions: SQL hypothesis testing (H1–H5), Kaplan-Meier survival curves, Difference-in-Differences elasticity, 15-scenario modeling (₹68.12 Cr GTV baseline), and a stratified CUPED A/B test.',
    liveUrl: 'https://github.com/vaishnavisingh095/Razorpay-Pricing-Strategy-Case-Study/blob/main/reports/Executive_Pricing_Report.pdf',
    githubUrl: 'https://github.com/vaishnavisingh095/Razorpay-Pricing-Strategy-Case-Study',
    ctaLabel: 'Read case study',
    accentBg: '#1F364D',
    mockupType: 'analytics',
    metrics: [
      { value: '213,958', label: 'Transactions analyzed across 3,000 merchants' },
      { value: '15 Scenarios', label: 'Modeled on ₹68.12 Cr Q1 2026 GTV baseline' },
      { value: '+₹3.03 L', label: '2-month incremental contribution at 1.00% promo' },
      { value: 'n = 1,473', label: 'Stratified 50/50 CUPED RCT with GO/STOP gates' },
    ],
    meta: {
      role: 'Product & Pricing Analyst',
      timeline: '6 Notebooks · Executive PDF · Leadership Deck',
      focus: 'SQL · Survival Analysis · DiD · CUPED A/B',
    },
    deepDive: [
      {
        num: '01',
        title: 'Business Problem & SQL Hypothesis Testing (H1–H5)',
        body: 'Evaluated whether Razorpay should match Cashfree’s 0% promotional fee for small merchants (61.77% zero-MDR UPI mix) without destroying contribution economics. Tested acquisition uplift, churn-timing right-censoring, promo profitability, and 6-month referral self-joins across 3,000 merchants and 213,958 transactions.',
      },
      {
        num: '02',
        title: 'Survival Analysis & Difference-in-Differences Elasticity',
        body: 'Resolved right-censoring using Kaplan-Meier survival curves and a Log-Rank test (180-day survival: 99.00% vs 88.26%, p = 6.97e-17), and measured Q1 (0%) → Q2 (2%) fee-jump elasticity via daily-normalized Difference-in-Differences (-9.6% point estimate).',
      },
      {
        num: '03',
        title: '15-Scenario Modeling & CUPED A/B Validation',
        body: 'Modeled 15 commercial scenarios on a ₹68.12 Cr GTV baseline, proving 0% matching yields -₹1,212.37 while a 1.00% non-UPI promo for new small sign-ups generates +₹3,03,485.88 over 2 months. A simulated RCT (n = 1,473) on existing merchants lifted volume +48.67% but cut CUPED contribution by -₹651.90/merchant (STOP), confirming the promo must target new merchants only.',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    num: '01',
    org: 'Spazor Private Limited',
    role: 'Founding Business Development Intern',
    period: 'Jul 2026 – Present',
    location: 'Chennai, India',
    highlights: [
      'Conduct market and technical research on AI infrastructure platforms to evaluate compute capabilities, developer workflows, and competitive market positioning.',
      'Support business development initiatives through prospect research, ecosystem outreach, and client insight gathering.',
    ],
    tags: ['AI Infrastructure', 'Developer Workflows', 'Market Research'],
  },
  {
    num: '02',
    org: 'Clipy (clipy-recorder/clipy)',
    role: 'Open Source Contributor · PR #1009 (Merged)',
    period: 'Merged Dec 2026',
    location: 'Remote',
    highlights: [
      'Merged PR #1009 adding non-Latin sentence-ending punctuation support across TypeScript (@clipy/transcribe, desktop viewer) and Rust (clipy-local-stt).',
      'Added parameterized regression tests across chunking.test.ts (114/114), transcriptLines.test.ts (18/18), and chunking.rs.',
    ],
    tags: ['TypeScript', 'Rust', 'Vitest', 'Open Source'],
  },
  {
    num: '03',
    org: 'LiteLLM (BerriAI/litellm)',
    role: 'Open Source Contributor · PRs #54948 & #56681',
    period: '20k+ Stars',
    location: 'Remote',
    highlights: [
      'Contributed to an enterprise AI gateway proxying 100+ LLMs used by thousands of production microservices.',
      'Authored PR #54948 resolving A2A v1.0 protocol specification drift for httpAuthSecurityScheme with v0.3 backward compatibility, and PR #56681 for non-native Anthropic /v1/messages tool-block flattening.',
      'Authored comprehensive Pytest regression suites validating bidirectional conversions and routing behavior.',
    ],
    tags: ['Python', 'Pydantic', 'Protobuf', 'Pytest', 'CI/CD'],
  },
  {
    num: '04',
    org: 'Newton School Coding Club (NSCC), SRMIST',
    role: 'Technical Team Member',
    period: 'Oct 2024 – Jul 2025',
    location: 'Chennai, India',
    highlights: [
      'Organized 5+ technical workshops and coding contests for 80+ student participants, fostering peer technical growth.',
      'Mentored 15+ junior students in core programming fundamentals, data structures, and debugging practices.',
    ],
    tags: ['Leadership', 'Workshops', 'DSA Mentorship'],
  },
  {
    num: '05',
    org: 'SRM Institute of Science and Technology',
    role: 'B.Tech CSE (Cyber Security) · CGPA 8.28/10',
    period: '2023 – 2027',
    location: 'Chennai, India',
    highlights: [
      'Core coursework in Data Structures & Algorithms, Distributed Systems, Asynchronous Processing, Databases, and API Security.',
      'Solved 200+ LeetCode problems and earned a 5-Star SQL badge on HackerRank.',
    ],
    tags: ['CGPA 8.28/10', 'Cyber Security', 'Distributed Systems'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'LogPulse SOC',
    tag: 'Python · Isolation Forest · Streamlit',
    description: 'Security log analysis & anomaly detection pipeline with live SOC dashboard.',
    url: 'https://logpulse-soc.streamlit.app/',
    repoUrl: 'https://github.com/vaishnavisingh095/logpulse-anomaly-detection-pipeline',
    isLive: true,
    accent: '#F275A6',
    codeSnippet: 'IsolationForest(contamination=0.02).fit_predict(logs)',
  },
  {
    title: 'Groww Market Watchlist',
    tag: 'Python · Fintech · Vercel',
    description: 'Fintech portfolio analytics & algorithmic investment tool for Groww hackathon.',
    url: 'https://smart-market-watchlist-six.vercel.app',
    repoUrl: 'https://github.com/vaishnavisingh095/groww-hack',
    isLive: true,
    accent: '#7DD3FC',
    codeSnippet: 'sharpe_ratio = (returns.mean() - rf) / returns.std()',
  },
  {
    title: 'SecureChat Web3',
    tag: 'Solidity · Sepolia · IPFS',
    description: 'Web3 emotional support platform with Ethereum wallet auth & IPFS posts.',
    url: 'https://github.com/vaishnavisingh095/securechat',
    accent: '#C4B5FD',
    codeSnippet: 'contract SecurePosts { mapping(uint => string) ipfsCID; }',
  },
  {
    title: 'Campus Skill Exchange',
    tag: 'Next.js · TypeScript · Prisma',
    description: 'Peer-to-peer campus skill and knowledge sharing marketplace.',
    url: 'https://github.com/vaishnavisingh095/campus-skill-exchange',
    accent: '#FDE68A',
    codeSnippet: 'await prisma.skillSession.create({ data: { mentorId } })',
  },
  {
    title: 'onAUC',
    tag: 'JavaScript · Real-Time Bidding',
    description: 'Online auction platform with live price updates and dispute escalation.',
    url: 'https://github.com/vaishnavisingh095/onAUC',
    accent: '#FCA5A5',
    codeSnippet: 'io.to(auctionId).emit("bid:accepted", { amount })',
  },
  {
    title: 'Ultrasonic FHSS + ML',
    tag: 'Python · Signal Processing · ML',
    description: 'Adaptive frequency hopping spread spectrum prototype for anti-jamming.',
    url: 'https://github.com/vaishnavisingh095/ultrasonic-fhss-adaptive-ml',
    accent: '#86EFAC',
    codeSnippet: 'next_hop = classifier.predict(spectrum_features)',
  },
  {
    title: 'Customer Churn ML',
    tag: 'RFM · Scikit-Learn · Notebook',
    description: 'RFM segmentation and ML churn prediction for retention strategy.',
    url: 'https://github.com/vaishnavisingh095/Customer-Intelligence-Churn-Analytics',
    accent: '#F9A8D4',
    codeSnippet: 'rfm["Segment"] = rfm.apply(assign_tier, axis=1)',
  },
  {
    title: 'Retail BI Dashboard',
    tag: 'Python · Pandas · Power BI',
    description: 'End-to-end retail profitability, regional, and customer analytics.',
    url: 'https://github.com/vaishnavisingh095/Retail-Business-Intelligence-Dashboard',
    accent: '#93C5FD',
    codeSnippet: 'df.groupby("Region")["Profit"].agg(["sum", "mean"])',
  },
  {
    title: 'Product Analytics Cases',
    tag: 'KPIs · Hypothesis Testing · SQL',
    description: 'Product & business analytics case studies solving real retention & funnel problems.',
    url: 'https://github.com/vaishnavisingh095/Product-Analytics-Case-Studies',
    accent: '#FDBA74',
    codeSnippet: 'SELECT cohort, retention_d30 FROM funnel_metrics;',
  },
];

export const POLAROIDS: PolaroidItem[] = [
  {
    caption: '8th Place (96.67) · MachineHack',
    badge: '08 / LEADERBOARD',
    subtitle: 'Great Indian FDE Hiring Hackathon 2026',
    tilt: '-3deg',
    tapeTilt: '-6deg',
    bgTint: '#FBD9E6',
  },
  {
    caption: 'Top 10 / 100+ · Genesis',
    badge: 'FINALIST',
    subtitle: 'Genesis Hackathon National Round',
    tilt: '2.5deg',
    tapeTilt: '5deg',
    bgTint: '#DCE8F5',
  },
  {
    caption: '200+ LeetCode · 5★ SQL',
    badge: 'DSA & SQL',
    subtitle: 'LeetCode & HackerRank Problem Solving',
    tilt: '-2deg',
    tapeTilt: '4deg',
    bgTint: '#F4E5D8',
  },
  {
    caption: 'Razorpay & Groww 72h',
    badge: 'BUILDATHONS',
    subtitle: 'National Engineering Challenges',
    tilt: '3deg',
    tapeTilt: '-5deg',
    bgTint: '#E5E0F7',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What's your engineering & analytics focus?",
    answer:
      'I bridge backend engineering, applied AI, and data analytics — building distributed queues (BullMQ/Redis), type-safe APIs, and LLM agent pipelines alongside SQL, Power BI, RFM churn modeling, and product KPI analysis.',
  },
  {
    question: 'What is your core tech stack?',
    answer:
      'Python, TypeScript, SQL (5★ HackerRank), Java, and C++; Node.js, Express, FastAPI, Next.js, React, PostgreSQL, Redis, BullMQ, Pandas, Scikit-Learn, Power BI, Docker, Vitest, and Pytest.',
  },
  {
    question: 'When are you available for roles?',
    answer:
      "I'm currently pursuing my B.Tech in CSE (Cyber Security) at SRMIST (graduating 2027) and am open to Backend, Data Analyst / Product Analyst, and Applied AI internships or full-time opportunities.",
  },
  {
    question: 'What kind of problems do you enjoy solving?',
    answer:
      '0→1 backend architectures, fault-tolerant async pipelines, turning messy datasets into clear business decisions with SQL/Power BI/ML, and verifiable LLM agent workflows.',
  },
];

export const SKILL_GROUPS = [
  {
    label: 'Languages & Backend',
    items: ['Python', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'FastAPI', 'Next.js', 'React.js', 'Java', 'C++'],
  },
  {
    label: 'Applied AI & LLMs',
    items: ['LiteLLM', 'LLM Evaluation', 'RAG & TF-IDF', 'Agent Workflows', 'Prompt Engineering', 'Streamlit'],
  },
  {
    label: 'Data & Analytics',
    items: ['SQL (5★ HackerRank)', 'Pandas', 'NumPy', 'Power BI', 'Scikit-Learn', 'RFM Segmentation', 'CUPED A/B Testing'],
  },
  {
    label: 'Databases & Queues',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'BullMQ', 'Elasticsearch', 'Drizzle ORM', 'Prisma'],
  },
  {
    label: 'Testing & DevTools',
    items: ['Vitest', 'Pytest', 'Git', 'GitHub Actions', 'Docker', 'Linux/Bash', 'Zod', 'Pydantic'],
  },
];
