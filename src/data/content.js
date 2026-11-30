// Single source of truth for site content. Edit here, the whole site updates.
import pinned from './pinned.json'
import { nameOverrides } from './nameOverrides.js'

export const profile = {
  name: 'Taha Nasir Siddiqi',
  title: 'Solutions Engineer · AI Security',
  tagline: 'Secure cloud infrastructure and AI agent security.',
  blurb:
    'Building and securing cloud and Linux infrastructure, and the governance layer in front of AI agents.',
  // Hero paragraph (Home). Keep in sync with the résumé profile.
  intro:
    '5+ years on Azure: landing zones, identity and access, infrastructure as code, Kubernetes. Current focus is AI security: governance for AI agents, an LLM gateway in front of all models, and MCP security testing.',
  location: 'Doha, Qatar',
  citizenship: 'Canadian Citizen',
  openToWork: true,
  email: 'siddiqitaha1@gmail.com',
  github: 'https://github.com/siddiqitaha',
  linkedin: 'https://linkedin.com/in/siddiqitaha',
  resumeUrl: '/resume.pdf?v=20261130', // bump the ?v= when the PDF changes so browsers refetch
}

// Short cert labels for the hero badges.
export const certBadges = ['KCNA Kubernetes', 'AZ-900 Azure', 'Exam AZ-303']

// About — narrative paragraphs + working principles (used by About page variants).
export const bio = [
  'Cloud and systems work that started in information systems and a lot of hands-on operations, with a habit of owning the whole thing end to end, from the network and identity layer up to the model behind an app.',
  'The last year has been AI infrastructure: a production RAG system over Arabic policy documents that refuses to answer rather than guess, and a security layer that approves or blocks an AI agent\'s tool calls before they run and records every decision. I also keep a lab of deliberately vulnerable MCP servers to test what security scanners actually catch.',
  'At Mannai, a Microsoft partner in Doha, that meant delivering Azure landing zones end to end for government and healthcare clients (design, IP addressing, migration plan, Terraform), assessing 254 servers for a public healthcare provider\'s move to Azure, and migrating 15+ .NET applications to App Service and AKS.',
  'At ZIACO I run a 13-service private cloud on one Linux server as the only infrastructure engineer, and I set up the team\'s shared GPU workstation as a jump server so five engineers get their own environment without anyone managing SSH keys by hand.',
  'Canadian citizen based in Doha, open to Solutions Engineer roles in Azure, zero trust and AI security, in Canada (remote or relocation) and the Gulf.',
]

export const principles = [
  { t: 'No error is not the same as it worked', d: 'A fine-tuning run finished clean and the adapter turned out to be loading as all zeros. Checking the actual numbers is the only way to know something worked.' },
  { t: 'Fail closed', d: 'When the thing that checks an action is unreachable, block the action. A security layer that lets calls through when it breaks is not a security layer.' },
  { t: 'Document for the next person', d: 'Writing things down along the way, so the team (or future me) is not stuck reverse-engineering decisions.' },
]

export const skills = [
  { group: 'Security & Zero Trust', items: ['SSO / SAML', 'Microsoft Entra ID', 'Conditional Access', 'RBAC', 'Azure Key Vault', 'Azure Firewall', 'NSGs', 'Bastion', 'Private Endpoints', 'Authelia', 'LLDAP', 'Tailscale', 'UFW'] },
  { group: 'AI Security', items: ['Agentic AI governance', 'MCP security', 'AI red-team scans (AI Defense validation)', 'AI BOM', 'Cisco AI Defense', 'DefenseClaw', 'Galileo Agent Control'] },
  { group: 'Frameworks', items: ['OWASP LLM Top 10', 'OWASP MCP Top 10', 'MITRE ATLAS'] },
  { group: 'AI Platform', items: ['LiteLLM gateway', 'vLLM', 'Ollama', 'Qdrant', 'ChromaDB', 'LangChain', 'LoRA / QLoRA'] },
  { group: 'Cloud & Infrastructure', items: ['Microsoft Azure', 'Azure landing zones', 'Hub-and-spoke VNets', 'Terraform', 'ARM templates', 'Ansible', 'Linux', 'Caddy', 'Cloudflare'] },
  { group: 'Containers & CI/CD', items: ['Docker', 'Docker Compose', 'Kubernetes (AKS)', 'Helm', 'Azure DevOps', 'GitHub Actions', 'Jenkins'] },
  { group: 'Observability', items: ['OpenTelemetry', 'Grafana', 'Prometheus', 'Loki', 'Splunk', 'Azure Monitor', 'Log Analytics'] },
  { group: 'Languages', items: ['Python (Flask)', 'PowerShell', 'Bash', 'HCL', 'SQL'] },
]

export const experience = [
  {
    role: 'Solutions Engineer',
    company: 'ZIACO Industries Limited',
    location: 'Remote',
    period: 'Nov 2024 - Present',
    points: [
      'Deployed Cisco AI Defense for customer proofs of value: designed the implementation and use cases, ran demos and presentations, and answered security review questionnaires.',
      'Co-authored high-level technical proposals for GPU AI factories (1,000+ GPU scale) and supported the customer design sessions: requirements, network and power sizing, reference-architecture alignment, BoQ.',
      'Built a three-layer lab on securing AI agents (sandbox boundary, egress control, content verdicts enforced before the tool call), with demo videos and a technical write-up.',
      'Built the AI agent governance layer: every tool call approved or blocked before it runs, fail-closed if the policy engine is down; decisions to Splunk, model turns scored in Galileo (Cisco AI Defense, Agent Control). Tested against skill injection, indirect prompt injection and exfiltration.',
      'Deployed LiteLLM as the single gateway for local and hosted models, with per-application keys, usage limits and request logging.',
      'Built a lab of deliberately vulnerable MCP servers (five OWASP MCP Top 10 weaknesses) to show what scanners catch versus what only runtime enforcement catches.',
      'Sole infrastructure engineer for a 13-service private cloud: SSO + 2FA on every service, internal-only network, identity-gated SSH via Tailscale, automated backups with alerting.',
      'Built a production RAG system over Arabic-first policy documents (~95% Arabic) on Qdrant, designed to answer only from retrieved sources and refuse rather than guess.',
      'Compared LoRA and QLoRA fine-tuning (the memory-saving method cost 51% more time); found a NeMo container bug that silently drops adapter weights.',
    ],
  },
  {
    role: 'Cloud Engineer',
    company: 'Mannai Microsoft Solutions',
    location: 'Doha, Qatar',
    period: 'Jun 2023 - Sep 2024',
    points: [
      'Delivered Azure landing zones end to end for Qatar government and healthcare clients: design document, IP addressing scheme (CIDR) within the government-allocated range, migration plan and Terraform deployment (hub-and-spoke network, Azure Firewall, Bastion, Key Vault, central logging).',
      'Authored a cloud migration assessment for a public healthcare provider: 254 servers assessed for Azure VMs, Azure SQL and Azure VMware Solution, with cost options.',
      'Migrated 15+ .NET applications to App Service and AKS with Terraform-driven Azure DevOps and GitHub Actions pipelines, so each release became one pipeline run with identical results across environments.',
      'Built reusable Terraform modules (Key Vault, API Management, firewall routing), reviewed teammates\' Terraform and pipeline changes before every client deployment, and mentored groups of interns.',
      'Built a RAG pipeline for enterprise clients (Python, ChromaDB, LangChain).',
    ],
  },
  {
    role: "Tech Supervisor & Professor's Assistant",
    company: 'Global Studies Institute (USC / Arkansas State)',
    location: 'Doha, Qatar',
    period: 'Sep 2021 - Jun 2023',
    points: [
      'Managed accounts, access, and security policies across Active Directory and Azure AD for 200+ students and faculty.',
      'Cut repeat classroom and lab failures by monitoring for the underlying faults and fixing causes rather than resetting machines.',
      'Managed locally hosted Windows/Linux servers plus Azure cloud services.',
    ],
  },
  {
    role: 'Cloud DevOps Intern',
    company: 'Snoonu',
    location: 'Doha, Qatar',
    period: 'Apr 2022 - Jul 2022',
    points: [
      'Configured Jenkins CI/CD pipelines with automated QA via Cypress and built SQL-based service-health dashboards.',
      'Deployed multi-container apps on AKS using Helm across dev/staging/production.',
      'Introduced a branching and review convention that cut repeat merge conflicts, and mentored teammates on DevOps workflows.',
    ],
  },
]

const curatedProjects = [
  {
    slug: 'local-rag-assistant',
    name: 'Local RAG Document Assistant',
    icon: 'Search',
    tagline: 'Ask questions about your own documents, fully offline.',
    highlight: 'Private · cited answers',
    problem:
      'Most RAG demos depend on a hosted API. That is a non-starter when documents are private (policies, contracts, internal wikis).',
    build: [
      'Documents are chunked and embedded locally, then indexed in a local vector database.',
      'A question is embedded and matched against the index via semantic search.',
      'Retrieved passages are passed to a local LLM that answers only from that context and cites its sources.',
    ],
    stack: ['Python', 'Ollama', 'ChromaDB', 'LangChain', 'Gradio'],
    result: 'A private, citeable document Q&A app that runs entirely on your own hardware. No API keys, no data leaving the machine.',
    repo: 'https://github.com/siddiqitaha/local-rag-assistant',
  },
  {
    slug: 'runbookforge',
    name: 'RunbookForge',
    icon: 'BookOpen',
    tagline: 'Turn a messy, trial-and-error build into a validated runbook.',
    highlight: 'Validated on a clean env',
    problem:
      '"It works on my machine", but the steps live in shell history and your head. Six months later nobody can reproduce it.',
    build: [
      'Captures the commands, outputs, and edits made during a build.',
      'Distills the minimal golden path, stripping dead ends and noise.',
      'Replays the runbook in a clean, isolated environment and fails loudly if a step does not reproduce.',
      'Publishes a searchable docs site (MkDocs) plus a printable PDF.',
    ],
    stack: ['Python', 'Plugin core', 'MkDocs', 'CLI'],
    result: 'Reproducible setup procedures that are proven correct on a clean machine before anyone else has to follow them.',
    repo: 'https://github.com/siddiqitaha/runbookforge',
  },
  {
    slug: 'hermes-knowledge-brain',
    name: 'Hermes: Knowledge Brain',
    icon: 'BrainCircuit',
    tagline: 'A model-agnostic memory substrate for AI agents.',
    highlight: 'Persistent agent memory',
    problem:
      'LLMs are stateless. Stuffing everything into the prompt does not scale and loses knowledge between sessions and model swaps.',
    build: [
      'A knowledge graph stores entities, relationships, and time-stamped episodes (what was learned, and when).',
      'A cognitive layer exposes small operations: recall (semantic + graph lookup), remember (durable writes), and reason (relationship traversal).',
      'The LLM is a plug-in, so accumulated knowledge survives switching models.',
    ],
    stack: ['Python', 'Knowledge graph', 'Docker'],
    result: 'Persistent, queryable agent memory that survives restarts and is independent of any single model.',
    repo: 'https://github.com/siddiqitaha/hermes-knowledge-brain',
  },
  {
    slug: 'self-hosted-private-cloud',
    name: 'Self-Hosted Private Cloud',
    icon: 'ServerCog',
    tagline: 'A secure, SSO-protected private cloud on a single Linux host.',
    highlight: '13 services, 1 operator',
    problem:
      'Small teams want the capabilities of SaaS (ERP, files, SSO) without the recurring cost or handing data to third parties.',
    build: [
      'Caddy reverse proxy → Authelia SSO/2FA → LLDAP identity, with apps protected by forward-auth.',
      'Default-deny access control, internal-only service network, brute-force regulation.',
      'Automated volume backups with Telegram alerting, so recovery is a tested procedure.',
    ],
    stack: ['Docker Compose', 'Caddy', 'Authelia', 'LLDAP'],
    result: 'A hardened, self-hosted replacement for several commercial SaaS tools, run and secured by one person.',
    repo: 'https://github.com/siddiqitaha/self-hosted-private-cloud',
  },
  {
    slug: 'azure-terraform-demo',
    name: 'Azure Terraform Platform',
    icon: 'Boxes',
    tagline: 'Infrastructure-as-code for an AKS platform on Azure.',
    highlight: '1 apply → full platform',
    problem:
      'Cloud environments drift and become un-reproducible when built by hand; teams need consistent, auditable infrastructure.',
    build: [
      'Reusable Terraform modules: VNet + NSG, AKS (with monitoring), Container Registry, Key Vault.',
      'Clean dev/prod separation: same code, per-environment tfvars and remote state.',
      'Least privilege: scoped AcrPull to the cluster identity, RBAC-authorized Key Vault.',
      'CI runs fmt + validate, then a plan for each environment on every PR.',
    ],
    stack: ['Terraform', 'Azure', 'AKS', 'GitHub Actions'],
    result: 'Reproducible, auditable Azure infrastructure that stands up an entire platform from one `terraform apply`.',
    repo: 'https://github.com/siddiqitaha/azure-terraform-demo',
  },
]

// --- Pinned-repo sync ---------------------------------------------------------
// Whatever you pin on github.com/siddiqitaha drives the site's projects (kept in
// sync by .github/workflows/deploy.yml, which runs scripts/fetch-pinned.mjs).
// Falls back to the curated list above when nothing is pinned yet.
const titleize = (s) => s.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
// Repo descriptions come from GitHub as written; the site's style uses no em or en dashes.
const undash = (s) => s.replace(/\s*[—–]\s*/g, ': ')
// Pinned repos to keep off the site (older duplicates of a stronger project).
const hiddenPinned = new Set(['rag_llama3'])
const fromPinned = (pinned || []).filter((r) => !hiddenPinned.has(r.name)).map((r) => ({
  slug: r.name,
  name: undash(nameOverrides[r.name] || titleize(r.name)),
  tagline: undash(r.description || ''),
  result: '',
  stack: r.topics && r.topics.length ? r.topics.slice(0, 6) : r.language ? [r.language] : [],
  repo: r.url,
  stars: r.stars || 0,
}))

// Hand-authored case studies (team projects), linked to their write-ups. Shown ahead of repos.
const caseStudies = [
  {
    slug: 'mcp-attack-lab',
    name: 'MCP Attack Lab',
    icon: 'ShieldAlert',
    tagline: 'Five MCP servers, each broken on purpose in a different way.',
    highlight: 'What a scan misses',
    problem:
      'An AI agent picks which tool to call by reading the tool\'s description, which is free text written by whoever made the tool. That trust is the attack surface, and most people have not seen how far it goes.',
    build: [
      'Five small MCP servers: tool poisoning, indirect prompt injection, rug pull, data exfiltration, privilege abuse. Five of the ten weaknesses in the OWASP MCP Top 10.',
      'A description scan reads what a tool says it does, so it catches tool poisoning and the rug pull.',
      'The other three have clean descriptions. Only watching what the tool actually does at runtime finds them.',
      'A probe script runs the full MCP handshake against any server and prints a plain verdict.',
    ],
    stack: ['Python', 'MCP SDK', 'OWASP MCP Top 10'],
    result: 'A place to point a scanner or a runtime guardrail and find out which weaknesses it can catch and which it cannot.',
    repo: 'https://github.com/siddiqitaha/mcp-attack-lab',
  },
  {
    slug: 'ai-body',
    name: 'The AI Body',
    icon: 'Boxes',
    tagline: 'A local AI agent built as five parts you can swap out.',
    highlight: 'Stops rather than continues',
    problem:
      'Trying a new model or a new tool usually means trusting it with everything the agent can reach. That makes experimenting expensive and slow.',
    build: [
      'Five parts behind one core that makes the decisions, each replaceable on its own.',
      'If a part fails or is not trusted, the system stops instead of carrying on.',
      'A new component can be run and measured without being trusted first.',
    ],
    stack: ['Python', 'Docker'],
    result: 'A foundation where an untrusted component can be tried safely, so new tools get measured instead of argued about.',
    repo: 'https://github.com/siddiqitaha/ai-body',
  },
  {
    slug: 'galileo-governed-openclaw',
    name: 'Galileo-Governed OpenClaw',
    icon: 'ShieldCheck',
    tagline: 'Let an AI agent do real work, with a checkpoint in front of every action.',
    highlight: 'Blocks unsafe actions',
    problem:
      'An agent that can run commands and edit files is useful, but one wrong call can break something. The goal was to keep it useful without handing it a blank cheque.',
    build: [
      'Before OpenClaw runs a tool, Agent Control approves or blocks the call. If Agent Control is unreachable, the call is blocked rather than let through.',
      'Approvals and blocks land in Splunk, so there is a record of what the agent tried to do.',
      'The model prompts and replies go to Galileo, for review and scoring.',
      'One docker compose command brings it all up, with pinned versions so it builds the same anywhere.',
    ],
    stack: ['OpenClaw', 'Agent Control', 'Galileo', 'Splunk', 'Docker'],
    result: 'An agent you can give real access to: bad actions get stopped, and everything it does is on the record.',
    repo: 'https://github.com/siddiqitaha/galileo-governed-openclaw',
  },
  {
    slug: 'production-rag-arabic',
    name: 'Production RAG on real Arabic data',
    icon: 'Search',
    tagline: 'A multilingual RAG system the team built and runs locally on a DGX Spark, with verification loops and a refuse-to-guess design.',
    stack: ['RAG', 'Qwen3', 'Qdrant', 'GPT-OSS'],
    result: 'The model was never the hard part. Most of the work went into cleaning real Arabic data and making the system refuse rather than guess.',
    link: '/writing/rag-on-real-arabic-data',
  },
  {
    slug: 'securing-agentic-ai',
    name: 'Securing agentic AI',
    icon: 'ShieldCheck',
    tagline: 'A firewall for AI agents the team runs: guardrails, prompt-injection and exfiltration defense, and full observability across many agents.',
    stack: ['DefenseClaw', 'Guardrails', 'OpenTelemetry', 'Splunk'],
    result: 'Guardrails on what comes in (injection) and what goes out (exfiltration), with every decision on the record in Splunk.',
    link: '/writing/firewall-for-agentic-ai',
  },
]

// Case studies first, then pinned repos (or the curated list when nothing is pinned).
const repoProjects = fromPinned.length ? fromPinned : curatedProjects
export const projects = [...caseStudies, ...repoProjects]

export const certifications = [
  { name: 'Exam AZ-303 · Azure Architect Technologies', issuer: 'Microsoft', year: '2021', logo: 'azure', note: 'Exam passed; retired Mar 2022, now AZ-305' },
  { name: 'KCNA · Kubernetes & Cloud Native Associate', issuer: 'Linux Foundation', year: '2023', logo: 'kubernetes' },
  { name: 'AZ-900 · Azure Fundamentals', issuer: 'Microsoft', year: '2020', logo: 'azure' },
  { name: 'Artificial Intelligence & Machine Learning', issuer: 'Samsung Innovation Campus', year: '2023-2024', logo: 'samsung', note: 'Capstone project: 1st place' },
]

export const education = [
  {
    school: 'University of Aberdeen',
    detail: 'BSc Business Management & Information Systems',
    period: 'Sep 2020 - Jun 2024',
    note: 'Campus Committee Chairman: led a 19-member committee, organized career fairs, co-authored student bylaws.',
  },
  {
    school: 'Elev8 Future Digital Leaders, Microsoft Qatar',
    detail: 'Cloud Solution Architecture Program',
    period: '2022',
    note: '',
  },
]
