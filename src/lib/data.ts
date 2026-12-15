export const profile = {
  name: "Fatimah K. Hassan",
  role: "Software Engineer · AI & Machine Learning",
  location: "New York, USA",
  email: "fattyhassan14@gmail.com",
  githubLabel: "Fatimah1403",
  github: "https://github.com/Fatimah1403",
  linkedinLabel: "fatimah-hassan-dev",
  linkedin: "https://www.linkedin.com/in/fatimah-hassan-dev/",
  availability: "Open to software engineering, AI/ML, and AI evaluation roles",
};

export const stats = [
  { value: "4+", label: "years building full-stack web applications, APIs, and database-backed systems" },
  { value: "95%", label: "accuracy from an AI-assisted pipeline that turns source code into RUML design diagrams" },
  { value: "351", label: "automated tests shipped on Bariatric-Path, at 84.5% statement coverage" },
];

export const marqueeItems = [
  "Agentic workflows",
  "RAG",
  "Claude API",
  "Evaluation harnesses",
  "TensorFlow / Keras",
  "MobileNetV2",
  "scikit-learn",
  "Python",
  "TypeScript",
  "Java",
  "Kotlin",
  "React",
  "Next.js",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "GitHub Actions",
  "STRIDE",
  "OWASP",
  "LLM evaluation",
  "Data annotation",
];

export type SkillGroup = {
  title: string;
  area: "AI" | "Engineering" | "Practice";
  blurb: string;
  items: string[];
  applied?: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & agentic systems",
    area: "AI",
    blurb:
      "Agents that plan, act, check, and reflect, RAG services, and LLM integrations, each paired with a way to measure whether it works.",
    items: ["Agentic workflows", "RAG", "Anthropic Claude · OpenAI", "Prompt & context engineering", "Evaluation harnesses", "FastAPI AI microservices", "On-device AI"],
    applied: ["PawPal+", "Bariatric-Path", "RUML"],
  },
  {
    title: "Machine learning",
    area: "AI",
    blurb:
      "Computer vision and classical ML, trained and tuned with controlled experiments rather than single lucky runs.",
    items: ["TensorFlow / Keras", "scikit-learn", "CNNs", "Transfer learning (MobileNetV2)", "k-fold cross-validation", "Hyperparameter tuning", "Pandas · NumPy · Matplotlib"],
    applied: ["Waste Sorting", "CIFAR-10 Study", "ML Labs"],
  },
  {
    title: "Evaluation & responsible AI",
    area: "AI",
    blurb:
      "Honest numbers: leak-free splits, per-class metrics, confidence thresholds, multi-seed results, and limitations written down.",
    items: ["Model & LLM output evaluation", "Macro-F1 · per-class metrics", "Data-leakage prevention", "Confidence thresholds", "Multi-seed experiments", "Human review of AI code"],
    applied: ["Waste Sorting", "CIFAR-10 Study", "PawPal+"],
  },
  {
    title: "AI training & annotation",
    area: "AI",
    blurb:
      "Rating LLM responses and labelling text, image, and audio data against task guidelines.",
    items: ["LLM response rating", "Instruction-following review", "Prompt writing & evaluation", "Text classification", "Image labeling", "Transcription · audio", "Data validation & QA"],
    applied: ["Independent AI work"],
  },
  {
    title: "Frontend",
    area: "Engineering",
    blurb:
      "React and Next.js interfaces, plus quick Streamlit and Gradio front ends for ML work.",
    items: ["React", "Next.js", "TanStack Query", "Angular · Vue.js", "Material UI · Tailwind CSS", "JavaFX", "Streamlit · Gradio"],
    applied: ["Yalmar", "Wallet Wizard", "Waste Sorting"],
  },
  {
    title: "Backend & APIs",
    area: "Engineering",
    blurb:
      "REST and GraphQL services structured with MVC and service-oriented design.",
    items: ["Node.js · Express", "FastAPI", "Django · Flask", ".NET", "GraphQL", "Prisma", "JDBC"],
    applied: ["Bariatric-Path", "Inventory Tracker", "Yalmar"],
  },
  {
    title: "Databases & data modeling",
    area: "Engineering",
    blurb:
      "BCNF schemas, ERDs, stored procedures, triggers, views, and indexes, run inside ACID transactions.",
    items: ["PostgreSQL · PL/pgSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Supabase · Firebase", "Elasticsearch"],
    applied: ["Recruitment DB", "Wallet Wizard", "Yalmar"],
  },
  {
    title: "Cloud & DevOps",
    area: "Engineering",
    blurb:
      "Containerized services, CI/CD, and Linux deployments behind Nginx and Gunicorn.",
    items: ["Azure (AZ-104 · AZ-900 · AI-900)", "AWS Step Functions", "Docker · Compose · Kubernetes", "GitHub Actions", "Linux · Nginx · Gunicorn", "Vercel · Render · DigitalOcean", "Kafka · Prometheus · Grafana"],
    applied: ["Bariatric-Path", "Inventory Tracker"],
  },
  {
    title: "Security",
    area: "Practice",
    blurb:
      "Security lead experience: threat models first, then tests that prove each control holds.",
    items: ["OWASP Top 10", "STRIDE threat modeling", "OAuth 2.0 · JWT · bcrypt", "RBAC · IDOR prevention", "Secrets & audit logging", "CodeQL · OWASP ZAP · Trivy", "SonarCloud · npm audit"],
    applied: ["Bariatric-Path", "Inventory Tracker"],
  },
  {
    title: "Testing & quality",
    area: "Practice",
    blurb:
      "Test-driven development across unit, integration, and acceptance levels, with coverage tracked.",
    items: ["TDD", "pytest", "Jest · Supertest · Vitest", "JUnit 5 · JaCoCo", "Playwright · Cypress", "Code review & debugging"],
    applied: ["Bariatric-Path", "PawPal+", "Smart Home"],
  },
  {
    title: "Design & documentation",
    area: "Practice",
    blurb:
      "Object-oriented design, design patterns, and concurrency, written up in SDDs, test documents, and research papers.",
    items: ["OOP · GoF design patterns", "Data structures & algorithms", "Concurrency", "UML & RUML", "SDD · STD · project plans", "LaTeX research writing"],
    applied: ["Smart Home", "RUML", "Bariatric-Path"],
  },
  {
    title: "Leadership & communication",
    area: "Practice",
    blurb:
      "Former teacher, teaching assistant, and developer mentor who breaks hard topics into simple, practical steps.",
    items: ["Security lead", "Mentoring", "Teaching & knowledge sharing", "Stakeholder communication", "Requirements gathering", "Cross-functional collaboration"],
  },
];

export const focus = [
  {
    title: "Applied AI & agents",
    blurb:
      "Agentic workflows, RAG services, and LLM integrations with guardrails, built test-first and measured with evaluation harnesses.",
  },
  {
    title: "Machine learning",
    blurb:
      "Computer-vision and classical models trained with leak-free splits, multi-seed runs, and honest reporting of where they fail.",
  },
  {
    title: "Full-stack engineering",
    blurb:
      "React and Next.js front ends on Node.js, FastAPI, and Django back ends, from requirements and data modeling through deployment.",
  },
  {
    title: "Security leadership",
    blurb:
      "STRIDE threat models, OWASP practices, RBAC, and security test cases traced back to each risk.",
  },
  {
    title: "Research & teaching",
    blurb:
      "Co-author of the RUML paper, graduate teaching assistant, and developer mentor who explains complex ideas in simple steps.",
  },
];

export const bio = `Software is half of what I do. The other half is making sure AI earns its place in it. I build agentic workflows, RAG services, and computer-vision models, and I check every AI output with tests, review, and honest evaluation: leak-free data splits, per-class metrics, multi-seed results, and limitations written down rather than hidden.

My path runs through a B.Tech in Geophysics, three years teaching mathematics and geography, and data management, where I automated processing for 50,000+ records and raised accuracy from 75% to 98%. I've built software for more than four years since then: client applications at HFK Consult, research and teaching at Boston University, where I completed an M.S. in Software Development with an AI & ML emphasis, and mentoring new developers through Women Techsters and Women Who Code.`;

export type Job = {
  company: string;
  role: string;
  period?: string;
  summary: string;
  points: string[];
};

export const experience: Job[] = [
  {
    company: "Independent (Project-Based)",
    role: "AI Trainer, Data Annotator & AI Evaluator",
    period: "Jun 2024 — Present",
    summary:
      "AI training and evaluation work across response rating, prompt assessment, and text, image, and audio annotation.",
    points: [
      "Evaluated AI-generated responses for relevance, factual accuracy, clarity, completeness, and adherence to user instructions.",
      "Reviewed and rated LLM outputs, identifying unsupported claims, reasoning gaps, inconsistencies, and response-quality issues.",
      "Created and assessed prompts to test model behavior, improve instruction clarity, and evaluate response quality.",
      "Annotated and classified text data, labeled images, and identified objects in visual data for structured datasets.",
      "Completed transcription and audio-annotation tasks, checking written outputs against source audio.",
      "Validated annotated datasets, corrected AI-generated content, and gave actionable feedback on model outputs and annotation quality.",
    ],
  },
  {
    company: "Boston University · Boston, MA",
    role: "Research Assistant, Software Engineering & Mobile AI",
    period: "Sep 2024 — Dec 2026",
    summary:
      "Research on modeling very large codebases, plus mobile AI work on a faculty-mentored Kotlin Multiplatform game.",
    points: [
      "Co-authored \"Software Design at Scale with RUML,\" a notation that presents the classes and relationships of 1,000+ class applications in a single unified design view, with a multi-institution team including industry engineers.",
      "Built an AI-assisted reverse-engineering pipeline using GPT-5 and Claude Opus 4 that turns source code into RUML diagrams, and evaluated its outputs for correctness and traceability, reaching 95% accuracy.",
      "Designed and ran controlled time trials with 30 participants comparing RUML with classical UML, showing a statistically significant (p = 0.0001) speedup in maintenance tasks.",
      "Drafted and revised manuscript sections in LaTeX on Overleaf; the paper is in revision for a 2027 venue.",
      "Contributed to Ula, a Kotlin Multiplatform mobile game: investigated unfamiliar components, fixed behavior issues, and benchmarked lightweight on-device AI models and prompt pipelines.",
    ],
  },
  {
    company: "HFK Consult (Freelance) · Remote",
    role: "Full-Stack Software Developer",
    period: "May 2021 — Present",
    summary:
      "Client web applications delivered end to end, from requirements and data modeling to deployment.",
    points: [
      "Built Yalmar, an internal operations platform for an electrical company that manages staff records, stock inventory, and generator assets, using Next.js, TanStack Query, Node.js, MongoDB, and Material UI.",
      "Deliver client applications in Python, Java, JavaScript/TypeScript (React, Vue.js), SQL, HTML, and CSS.",
      "Design relational schemas, queries, stored procedures, and views, and structure applications with MVC and service-oriented architecture.",
      "Secure applications with OAuth 2.0/JWT, role-based access control, and input validation, and gate each release on passing unit and integration tests.",
      "Deploy on Unix/Linux servers with Nginx, load balancing, Gunicorn, and HTTPS/SSL; manage work in Git, Jira, and Confluence.",
      "Turn client needs into written requirements and explain technical choices in plain language to non-technical clients.",
    ],
  },
  {
    company: "ADEMICTECH IT Solutions · Remote",
    role: "Software Engineer, System Design & Backend",
    summary:
      "Backend services and system design for SaaS products and mobile applications.",
    points: [
      "Designed and developed backend services and APIs for SaaS products, including school management, HR management, and healthcare platforms.",
      "Built the backends for mobile applications and contributed to system design as a member of the system design team.",
      "Worked with Python, Java, Node.js, Express, Next.js, GraphQL, PostgreSQL, Redis, Elasticsearch, and Kafka.",
      "Used Docker for containerization, Prometheus and Grafana for monitoring, and Git, GitHub, and Jira for team delivery.",
    ],
  },
  {
    company: "Open Avenue — Build Fellowship · Remote",
    role: "Student Consultant, Software Development (Internship)",
    period: "Jan 2026 — Mar 2026",
    summary:
      "Built a full-stack personal finance tracker under senior engineer code review.",
    points: [
      "Built Wallet Wizard with Next.js 14, TypeScript, Express, and PostgreSQL, including budget dashboards, CRUD APIs, and real-time budget analytics.",
      "Protected financial correctness with UUID keys, NUMERIC(12,2) currency columns, soft deletes, and idempotent submissions that block duplicate entries.",
      "Worked under senior engineer code review, acted on feedback quickly, and improved usability through iterative releases.",
    ],
  },
  {
    company: "Boston University · Boston, MA",
    role: "Graduate Teaching Assistant",
    period: "Jan 2025 — May 2026",
    summary: "Teaching support for software design, debugging, and testing.",
    points: [
      "Led code reviews and weekly office hours for 15+ students on software design, debugging, and testing.",
    ],
  },
  {
    company: "Women Techsters Fellowship · Remote",
    role: "Software Engineering Fellow, later Developer Mentor",
    period: "Mar 2021 — Sep 2024",
    summary:
      "An intensive software engineering fellowship, followed by mentoring the developers who came after.",
    points: [
      "Shipped weekly C#/.NET, JavaScript, Angular, and HTML/CSS projects, including user-management and store applications.",
      "Built FindAMentor (React, .NET/C#, SQL) with a cross-functional team of five (Jan – Mar 2022).",
      "Mentored emerging developers through Women Techsters and Women Who Code (2023 – 2024), breaking hard topics into simple, practical steps.",
    ],
  },
  {
    company: "TechData Solutions · Remote",
    role: "Data Management Specialist",
    period: "Jul 2018 — Jun 2020",
    summary: "Data processing and quality work, automated with Python.",
    points: [
      "Automated the processing of 50,000+ records with Python scripts, raising data accuracy from 75% to 98% and cutting processing time by 60%.",
      "Cleaned, validated, and reconciled large datasets, and documented repeatable data-quality procedures.",
    ],
  },
  {
    company: "KODAT · On-site",
    role: "Mathematics & Geography Teacher",
    period: "Jan 2013 — Sep 2016",
    summary: "Classroom teaching in mathematics and geography.",
    points: [
      "Designed and taught lessons that turned complex mathematical and geographic concepts into clear, step-by-step explanations, and tracked learner progress through regular assessment and feedback to families.",
    ],
  },
];

export const education = [
  {
    school: "Boston University, Boston, MA",
    credential: "M.S. Software Development (AI & ML emphasis)",
    year: "Dec 2026",
    note: "Advanced Machine Learning & Neural Networks, Data Structures & Algorithms, Software Design & Patterns, Secure Software Development, Software Engineering, Database Design & Implementation",
  },
  {
    school: "Ladoke Akintola University of Technology",
    credential: "B.Tech. Geophysics",
    year: "Apr 2015",
  },
];

export const certifications: { name: string; issuer: string; year?: string }[] = [
  { name: "Administrator Associate (AZ-104)", issuer: "Microsoft Azure" },
  { name: "Fundamentals (AZ-900) · AI Fundamentals (AI-900)", issuer: "Microsoft Azure" },
  { name: "OWASP Secure Coding", issuer: "OWASP" },
  { name: "AI Fluency", issuer: "Anthropic" },
  { name: "Software Engineering", issuer: "ALX" },
  { name: "Android Development", issuer: "CodePath" },
  { name: "React", issuer: "Per Scholas" },
];

export type DiagramKind =
  | "waste"
  | "cnn"
  | "agent"
  | "health"
  | "ruml"
  | "inventory"
  | "ops"
  | "finance"
  | "iot"
  | "database";

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  category: "AI & ML" | "Software" | "Research";
  tagline: string;
  date?: string;
  /** Role or team context, when the CV gives one. */
  context?: string;
  problem: string;
  approach: string[];
  stack: string[];
  links?: ProjectLink[];
  diagram: DiagramKind;
};

export const projects: Project[] = [
  {
    slug: "bariatric-path",
    name: "Bariatric-Path",
    category: "Software",
    tagline: "HIPAA-aligned AI healthcare platform for patient intake, specialist routing, and care coordination",
    date: "May 2026 — Jul 2026",
    context: "Security Lead · team of 5",
    problem:
      "Bariatric care involves patients, coordinators, and directors who each need different information at each step from intake to specialist routing. The platform had to give every role a useful AI assistant without letting the AI service, or any user, reach data they shouldn't.",
    approach: [
      "Built a HIPAA-aligned platform for patient intake, specialist routing, and care coordination, with a RAG/LLM assistant for patients, coordinators, and directors.",
      "As security lead, created the STRIDE threat model and 16 traceable security test cases covering authentication, RBAC, IDOR, audit log integrity, secrets, consent, and AI service exposure.",
      "Closed an object-level access gap and kept the FastAPI AI microservice off the public network.",
      "The team shipped 351 automated tests at 84.5% statement coverage and ran CodeQL, Trivy, and OWASP ZAP with 0 high or medium findings.",
      "Delivered 24 of 24 user stories over three Agile iterations, tagging every pull request as human, AI, or hybrid work.",
    ],
    stack: ["React", "Express", "Prisma", "PostgreSQL", "Firebase Auth", "FastAPI", "Docker Compose", "Jest · Vitest · pytest", "GitHub Actions"],
    links: [{ label: "GitHub", href: "https://github.com/BUMETCS673/cs673olsum26project-cs673olsum26team1" }],
    diagram: "health",
  },
  {
    slug: "waste-sorting",
    name: "Smart Waste Sorting",
    category: "AI & ML",
    tagline: "Computer-vision web app that sorts a photo of waste into six material classes",
    date: "Oct 2026 — Nov 2026",
    problem:
      "Sorting waste correctly is hard for people and easy to get wrong for models. A classifier trained on a small dataset with near-duplicate photos can look accurate while quietly memorizing, and a confident wrong answer is worse than an honest \"not sure.\"",
    approach: [
      "Built an image classifier and Gradio web app that sorts waste into cardboard, glass, metal, paper, plastic, and trash using TrashNet (2,527 images).",
      "Removed exact and near-duplicate images with SHA-256 and perceptual hashing before a grouped 70/15/15 split to prevent data leakage.",
      "Cached frozen MobileNetV2 features and trained a class-weighted head, reaching 83.2% test accuracy (mean of three seeds) and 0.80 macro-F1.",
      "Added top-3 predictions and a 0.70 low-confidence warning chosen on validation data only, which flags 44.8% of errors.",
      "Reported real-world photo failures openly.",
    ],
    stack: ["Python", "TensorFlow / Keras", "MobileNetV2", "NumPy", "Pandas", "Gradio", "Google Colab"],
    links: [{ label: "Colab", href: "https://colab.research.google.com/drive/1uIyXdOQ3k-85K_9_Y7gXPX26R5bzCn-D" }],
    diagram: "waste",
  },
  {
    slug: "pawpal",
    name: "PawPal+",
    category: "AI & ML",
    tagline: "Agentic AI planning system with a plan, act, check, and reflect loop",
    date: "Jun 2026 — Jul 2026",
    problem:
      "Agent demos are easy to make look good once. The harder question is whether an agent behaves correctly every time, and that needs to be measured rather than shown.",
    approach: [
      "Built an agentic assistant that runs a plan, act, check, and reflect loop with guardrails.",
      "Developed test-first, with 28 automated tests.",
      "Built an evaluation harness that measures agent behavior instead of only demonstrating it.",
    ],
    stack: ["Python", "Anthropic Claude API", "Streamlit", "pytest"],
    links: [{ label: "GitHub", href: "https://github.com/Fatimah1403/applied-ai-system-pawpal" }],
    diagram: "agent",
  },
  {
    slug: "ruml",
    name: "RUML",
    category: "Research",
    tagline: "Research: a unified design view for 1,000+ class applications, generated from code with AI",
    date: "Sep 2024 — Dec 2026",
    problem:
      "Classical UML struggles once an application grows past a few hundred classes, and drawing the diagrams by hand doesn't scale. The research asked whether a new notation, generated from source code with AI, could make maintenance work on very large systems faster.",
    approach: [
      "Co-authored \"Software Design at Scale with RUML,\" a notation that presents the classes and relationships of 1,000+ class applications in a single unified design view.",
      "Built an AI-assisted reverse-engineering pipeline using GPT-5 and Claude Opus 4, and evaluated its outputs for correctness and traceability, reaching 95% accuracy.",
      "Designed and ran controlled time trials with 30 participants; RUML showed a statistically significant (p = 0.0001) speedup over classical UML in maintenance tasks.",
      "Drafted and revised manuscript sections in LaTeX; the paper is in revision for a 2027 venue.",
    ],
    stack: ["GPT-5", "Claude Opus 4", "Reverse engineering", "UML", "User study", "LaTeX"],
    diagram: "ruml",
  },
  {
    slug: "cifar-10-study",
    name: "CIFAR-10 Study",
    category: "AI & ML",
    tagline: "33 controlled experiments on CNN optimization and transfer learning",
    date: "Oct 2026",
    problem:
      "Tuning a CNN by trial and error makes it impossible to tell which change actually helped. The study changed one factor at a time, across several seeds, to find out.",
    approach: [
      "Ran 33 controlled experiments (27 CNN and 6 transfer-learning runs) across three seeds, varying learning rate, filter count, kernel size, and dropout one at a time.",
      "Fixed the evaluation protocol with separate validation and test sets.",
      "Transfer learning lifted test accuracy from 51% to 83% while training only 12,810 parameters.",
      "Analyzed overfitting, cost, and negative results, and built resumable, reproducible experiment logging on Google Drive.",
    ],
    stack: ["Python", "TensorFlow / Keras", "MobileNetV2", "Matplotlib", "Google Colab"],
    diagram: "cnn",
  },
  {
    slug: "secure-inventory",
    name: "Secure Inventory Tracker",
    category: "Software",
    tagline: "Inventory application hardened with layered auth and CI security scanning",
    date: "Feb 2025 — Apr 2025",
    problem:
      "An inventory app is only as trustworthy as its weakest login. It needed authentication that resists brute force and token theft, access scoped by role, and a pipeline that catches vulnerable code before it ships.",
    approach: [
      "Built and deployed the application with JWT refresh tokens, bcrypt hashing, three-role RBAC, rate limiting, and account lockout.",
      "Added CI security scanning through CodeQL, SonarCloud, Trivy, OWASP ZAP, and npm audit.",
      "Shipped with Docker and Nginx, deployed on Vercel and Render.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB Atlas", "Redis", "Docker", "Nginx", "Vercel · Render"],
    links: [{ label: "GitHub", href: "https://github.com/Fatimah1403/InventoryTracker" }],
    diagram: "inventory",
  },
  {
    slug: "yalmar",
    name: "Yalmar",
    category: "Software",
    tagline: "Internal operations platform for an electrical company",
    context: "HFK Consult (Freelance)",
    problem:
      "An electrical company was tracking staff, stock, and generator assets in separate places. Yalmar brings them into one internal platform.",
    approach: [
      "Built the platform to manage staff records, stock inventory, and generator assets.",
      "Used Next.js with TanStack Query on the frontend and Node.js with MongoDB on the backend.",
      "Built the interface with Material UI.",
    ],
    stack: ["Next.js", "TanStack Query", "Node.js", "MongoDB", "Material UI"],
    diagram: "ops",
  },
  {
    slug: "wallet-wizard",
    name: "Wallet Wizard",
    category: "Software",
    tagline: "Full-stack personal finance tracker with budget dashboards and real-time analytics",
    date: "Jan 2026 — Mar 2026",
    context: "Open Avenue Build Fellowship",
    problem:
      "Money data has to be exactly right. Floating-point rounding, double-submitted forms, and hard deletes all quietly corrupt a budget.",
    approach: [
      "Built budget dashboards, CRUD APIs, and real-time budget analytics with Next.js 14, TypeScript, Express, and PostgreSQL.",
      "Protected financial correctness with UUID keys, NUMERIC(12,2) currency columns, soft deletes, and idempotent submissions that block duplicate entries.",
      "Improved usability through iterative releases under senior engineer code review.",
    ],
    stack: ["Next.js 14", "TypeScript", "Express", "PostgreSQL"],
    links: [{ label: "GitHub", href: "https://github.com/Fatimah1403/Wallet_wizard_tracker" }],
    diagram: "finance",
  },
  {
    slug: "recruitment-db",
    name: "Recruitment Pipeline DB",
    category: "Software",
    tagline: "16-table BCNF PostgreSQL database for internship and fellowship recruiting",
    date: "Oct 2025 — Dec 2025",
    problem:
      "Recruiting involves applicants, reviewers, and administrators who share some data and must never share other data. The database itself has to enforce that, keep transactions safe, and answer reporting questions directly.",
    approach: [
      "Designed a 16-table BCNF schema with a user supertype and applicant, reviewer, and administrator subtypes.",
      "Wrote parameterized PL/pgSQL stored procedures that run inside ACID transactions.",
      "Added 22 foreign-key and query-driven indexes and a KPI dashboard view.",
    ],
    stack: ["PostgreSQL", "PL/pgSQL", "BCNF", "Lucidchart"],
    diagram: "database",
  },
  {
    slug: "smart-home",
    name: "Smart Home Simulation",
    category: "Software",
    tagline: "Multi-threaded IoT simulation built on six GoF design patterns",
    date: "May 2025 — Jul 2025",
    problem:
      "A smart home has many kinds of device acting at once. The simulation had to stay correct under concurrency and stay fast as the device count grew.",
    approach: [
      "Applied six GoF patterns: Singleton, Facade, Observer, Command, Factory, and Visitor.",
      "Used thread pools, ConcurrentHashMap, and retries with exponential backoff.",
      "Kept lookups under 50 ms with 1,000+ devices.",
      "Built the JavaFX UI with SQLite persistence over JDBC, tested with JUnit and JaCoCo.",
    ],
    stack: ["Java", "JavaFX", "SQLite / JDBC", "JUnit", "JaCoCo"],
    links: [{ label: "GitHub", href: "https://github.com/Fatimah1403/SmartHomeSystemSimulation" }],
    diagram: "iot",
  },
];

export const additionalProjects: {
  name: string;
  date: string;
  description: string;
  links?: ProjectLink[];
}[] = [
  {
    name: "Machine Learning & Neural Network Labs",
    date: "Oct 2026 — Dec 2026",
    description:
      "Preprocessing and evaluation pipelines for regression, classification, and clustering, with k-fold cross-validation and tuning, plus dense and convolutional networks including MNIST models.",
    links: [
      { label: "Lab 1", href: "https://colab.research.google.com/drive/17LQLKFMGfuLQrFoOao832CgFSQjiWBWJ" },
      { label: "Lab 2", href: "https://colab.research.google.com/drive/1ntMGRObYco5d0avDYcpS20Ll4abVIdk3" },
      { label: "Lab 3", href: "https://colab.research.google.com/drive/1IkMnIDidQKsPgUDhfzVN2SyuYsNayIli" },
      { label: "Lab 4", href: "https://colab.research.google.com/drive/15gU6YA2Lj3vpSzpeECXyOGwzMAz2L4Bw" },
    ],
  },
  {
    name: "University Course Management System",
    date: "May 2025",
    description: "Java and JUnit 5, built around six GoF design patterns.",
    links: [{ label: "GitHub", href: "https://github.com/Fatimah1403/University_Design_Pattern" }],
  },
  {
    name: "School Management System",
    date: "Dec 2022 — Feb 2023",
    description: "ALX capstone, team of four: a Django backend exposing a GraphQL API to a React frontend.",
  },
  {
    name: "Famec Home Management App",
    date: "Sep 2022",
    description: "Python and Flask web app for organizing household items and tasks.",
  },
];
