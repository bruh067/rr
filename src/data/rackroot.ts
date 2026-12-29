/**
 * RACKROOT Public Marketing & Technology Content
 * High-level, accessible positioning written for both business leaders and technical teams.
 * Private corporate records, internal notes, and formal filings are kept off the public web.
 */

export const COMPANY_META = {
  brand: 'RACKROOT',
  tagline: 'Intelligence in Every Connection.',
  signoff: 'Technology without boundaries.',
  geography: 'East Africa · Global',
  focusSummary: 'IT & Digital Infrastructure / Cloud Engineering / Cybersecurity / IoT',
};

export const COMPANY_AT_A_GLANCE = [
  { label: 'Focus', value: 'Enterprise technology solutions, digital infrastructure and connected systems' },
  {
    label: 'Capabilities',
    value: 'IT infrastructure, cloud engineering, cybersecurity and IoT systems',
  },
  {
    label: 'Reach',
    value: 'East Africa, with regional and international capability',
  },
  {
    label: 'Approach',
    value: 'One connected partner across design, delivery, security and support',
  },
];

export const VISION_AND_MISSION = {
  vision:
    'To become a globally respected technology institution originating from Africa, known for engineering secure, intelligent and connected digital environments that advance organisations and communities.',
  mission:
    'To design, implement and support dependable technology solutions across IT, cloud, cybersecurity and IoT—combining engineering discipline, practical innovation and trusted partnerships so organisations can operate with confidence.',
};

export const CORE_VALUES = [
  {
    title: 'Engineering excellence',
    description:
      'Sound architecture, disciplined execution and solutions built for real-world conditions.',
  },
  {
    title: 'Security by design',
    description:
      'Protection, privacy and resilience built in from day one—never added as an afterthought.',
  },
  {
    title: 'Integrity',
    description: 'Clear communication, responsible scoping and straightforward advice.',
  },
  {
    title: 'Innovation with purpose',
    description:
      'Adopting new technologies when they solve meaningful problems and deliver lasting value.',
  },
  {
    title: 'Partnership',
    description:
      'Working closely with client teams, technology providers and specialist partners.',
  },
  {
    title: 'Reliability',
    description: 'Designing systems that are stable, maintainable and easy to support over time.',
  },
  {
    title: 'Adaptability',
    description:
      'Staying sharp as platforms, security threats and business priorities evolve.',
  },
  {
    title: 'Global standards',
    description:
      'Building from Africa while measuring our engineering against international benchmarks.',
  },
];

export const WHY_RACKROOT = [
  {
    index: '01',
    title: 'Connected thinking',
    description:
      'We treat infrastructure, cloud, security and devices as one ecosystem rather than disconnected pieces.',
  },
  {
    index: '02',
    title: 'End-to-end accountability',
    description:
      'From early discovery and design through deployment, handover and ongoing support.',
  },
  {
    index: '03',
    title: 'Security built in',
    description:
      'Access control, resilience and clear visibility are part of every solution from the start.',
  },
  {
    index: '04',
    title: 'Practical over hype',
    description:
      'Every recommendation serves a clear operational or business goal—never technology for its own sake.',
  },
  {
    index: '05',
    title: 'Right-sized partnerships',
    description:
      'We bring in trusted specialist providers where needed while keeping coordination simple for you.',
  },
  {
    index: '06',
    title: 'Built to last',
    description:
      'Clean documentation, maintainable setups and long-term support relationships.',
  },
];

export interface ServicePillar {
  id: 'infrastructure' | 'cloud' | 'cybersecurity' | 'iot';
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  capabilities: {
    title: string;
    detail: string;
  }[];
  scopeTag: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'infrastructure',
    code: '01',
    title: 'IT & Digital Infrastructure',
    shortTitle: 'IT Infrastructure',
    scopeTag: 'Workplaces · Networks · Continuity',
    summary:
      'We build and maintain the core technology foundations organisations rely on every day—fast, dependable and ready to scale.',
    capabilities: [
      {
        title: 'Infrastructure planning & deployment',
        detail: 'Design and rollout of workplace, server, storage and network environments.',
      },
      {
        title: 'Network engineering',
        detail: 'Reliable LAN/WAN, wireless, routing, switching and site connectivity.',
      },
      {
        title: 'Systems integration',
        detail: 'Connecting platforms and business tools so teams work smoothly without silos.',
      },
      {
        title: 'Workplace & endpoint technology',
        detail: 'Device setup, collaboration tools, management and day-to-day user support.',
      },
      {
        title: 'Operations & managed support',
        detail: 'Proactive monitoring, maintenance, troubleshooting and lifecycle planning.',
      },
      {
        title: 'Backup & continuity',
        detail: 'Practical backup and recovery planning that keeps critical work protected.',
      },
    ],
  },
  {
    id: 'cloud',
    code: '02',
    title: 'Cloud & Platform Engineering',
    shortTitle: 'Cloud Engineering',
    scopeTag: 'Landing Zones · Migration · DevOps',
    summary:
      'We help organisations move to, modernise and run cloud platforms with balanced performance, security and cost control.',
    capabilities: [
      {
        title: 'Cloud readiness & roadmaps',
        detail: 'Plain-language assessment of what to move, when to move it and expected impact.',
      },
      {
        title: 'Cloud architecture & setup',
        detail: 'Scalable environments, identity foundations, landing zones and core services.',
      },
      {
        title: 'Migration & modernisation',
        detail: 'Structured transitions for applications, workloads and data with minimal disruption.',
      },
      {
        title: 'Cloud operations & cost control',
        detail: 'Ongoing visibility, governance, reliability tuning and spend optimisation.',
      },
      {
        title: 'Platform & DevOps automation',
        detail: 'Repeatable deployment pipelines and infrastructure-as-code workflows.',
      },
      {
        title: 'Hybrid connectivity',
        detail: 'Seamless patterns bridging on-premises systems with modern cloud services.',
      },
    ],
  },
  {
    id: 'cybersecurity',
    code: '03',
    title: 'Cybersecurity & Digital Trust',
    shortTitle: 'Cybersecurity',
    scopeTag: 'Identity · Controls · Readiness',
    summary:
      'We help organisations reduce risk, protect sensitive data and build practical readiness against modern cyber threats.',
    capabilities: [
      {
        title: 'Security assessments & advisory',
        detail: 'Clear baseline reviews that surface real risks and prioritise practical fixes.',
      },
      {
        title: 'Network & infrastructure security',
        detail: 'Segmentation, hardened configurations, perimeter defences and visibility.',
      },
      {
        title: 'Identity & access control',
        detail: 'Making sure the right people—and only the right people—access critical systems.',
      },
      {
        title: 'Endpoint & cloud protection',
        detail: 'Consistent security configuration and oversight across devices and cloud workloads.',
      },
      {
        title: 'Monitoring & response readiness',
        detail: 'Clear alerting, log visibility and calm incident preparation workflows.',
      },
      {
        title: 'Awareness & governance',
        detail: 'Practical team awareness and sensible policies people can actually follow.',
      },
    ],
  },
  {
    id: 'iot',
    code: '04',
    title: 'IoT & Intelligent Systems',
    shortTitle: 'IoT & Edge',
    scopeTag: 'Sensors · Telemetry · Automation',
    summary:
      'We connect physical operations with digital insight—helping teams monitor equipment, track assets and automate routine workflows.',
    capabilities: [
      {
        title: 'IoT strategy & architecture',
        detail: 'Turning practical field challenges into clear connected-system blueprints.',
      },
      {
        title: 'Sensor & gateway integration',
        detail: 'Connecting field hardware, meters and equipment into operational platforms.',
      },
      {
        title: 'Monitoring & telemetry',
        detail: 'Collecting and presenting clear environmental, asset and equipment readings.',
      },
      {
        title: 'Workflow automation',
        detail: 'Linking real-world signals directly to alerts and everyday operational actions.',
      },
      {
        title: 'Edge-to-cloud design',
        detail: 'Processing data close to the source and syncing seamlessly with cloud platforms.',
      },
      {
        title: 'Concept prototyping',
        detail: 'Validating connected ideas quickly before committing to full-scale rollout.',
      },
    ],
  },
];

export const TECHNICAL_CAPABILITY_MATRIX = [
  {
    label: 'Enterprise IT',
    value: 'Networks, servers, storage, endpoints, collaboration, systems integration and IT operations.',
  },
  {
    label: 'Cloud engineering',
    value: 'Cloud architecture, migration planning, hybrid connectivity, platform operations and cost optimisation.',
  },
  {
    label: 'Cybersecurity',
    value: 'Risk reviews, identity, endpoint and network protection, monitoring design and response readiness.',
  },
  {
    label: 'IoT & edge',
    value: 'Sensors, gateways, connectivity, telemetry, device integration and edge-to-cloud workflows.',
  },
  {
    label: 'Automation',
    value: 'Repeatable deployment, infrastructure automation, operational workflows and system integration.',
  },
  {
    label: 'Advisory & architecture',
    value: 'Discovery, requirements, target-state design, technology roadmaps and documentation.',
  },
];

export const INDUSTRIES = [
  {
    name: 'Financial services & fintech',
    focus: 'Resilient infrastructure, access governance, cloud platforms and operational continuity.',
    domain: 'Regulated',
  },
  {
    name: 'Healthcare & life sciences',
    focus: 'Dependable systems, privacy-first access controls and connected clinical equipment.',
    domain: 'Critical',
  },
  {
    name: 'Manufacturing & industry',
    focus: 'Plant connectivity, asset monitoring, network protection and industrial IoT foundations.',
    domain: 'Operations',
  },
  {
    name: 'Retail & commerce',
    focus: 'Reliable store systems, cloud platforms, endpoint management and transaction security.',
    domain: 'Commerce',
  },
  {
    name: 'Education & research',
    focus: 'Campus connectivity, collaboration environments, identity and digital learning systems.',
    domain: 'Institutional',
  },
  {
    name: 'Government & public sector',
    focus: 'Secure platforms, digital infrastructure, system interoperability and service continuity.',
    domain: 'Public Sector',
  },
  {
    name: 'Agriculture & agribusiness',
    focus: 'Connected field monitoring, telemetry, data platforms and smarter resource tracking.',
    domain: 'Primary',
  },
  {
    name: 'Telecoms & technology',
    focus: 'Infrastructure engineering, cloud platforms, integration and specialist delivery support.',
    domain: 'Infrastructure',
  },
  {
    name: 'Growing businesses & SMEs',
    focus: 'Right-sized IT foundations, cloud adoption, practical security and responsive support.',
    domain: 'Enterprise',
  },
];

export const DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'Listen first—understanding your teams, current environment, challenges, goals and constraints.',
    activities: 'Stakeholder conversations, discovery workshops and environment review.',
  },
  {
    step: '02',
    title: 'Architect',
    summary:
      'Design a clear, practical blueprint covering structure, security, dependencies and trade-offs.',
    activities: 'Target-state architecture, rollout approach and clear success criteria.',
  },
  {
    step: '03',
    title: 'Propose',
    summary:
      'Outline deliverables, timelines, responsibilities and scope transparently before work begins.',
    activities: 'Scope alignment, milestone planning and simple change management.',
  },
  {
    step: '04',
    title: 'Implement',
    summary:
      'Build, configure, migrate or integrate using controlled, low-disruption engineering practices.',
    activities: 'Staged rollout, integration checkpoints and clean configuration tracking.',
  },
  {
    step: '05',
    title: 'Validate',
    summary:
      'Test performance, security configurations and real-world usability against agreed expectations.',
    activities: 'Verification testing, issue resolution and operational readiness checks.',
  },
  {
    step: '06',
    title: 'Handover',
    summary:
      'Equip your team with clear documentation, operating guidance and practical knowledge transfer.',
    activities: 'Plain-language runbooks, walkthroughs and formal sign-off.',
  },
  {
    step: '07',
    title: 'Support & improve',
    summary:
      'Stay engaged with agreed support, maintenance, optimisation and periodic reviews.',
    activities: 'Lifecycle care, resilience checks and continuous improvement.',
  },
];

export const ECOSYSTEM_ROLES = [
  {
    role: 'Client organisation',
    responsibility: 'Sets business priorities, operating context, constraints and desired outcomes.',
  },
  {
    role: 'RACKROOT',
    responsibility: 'Leads discovery, architecture, coordination, integration, quality oversight and support.',
  },
  {
    role: 'Technology providers',
    responsibility: 'Supply core platforms, hardware, licensing and specialist product escalation.',
  },
  {
    role: 'Specialist partners',
    responsibility: 'Contribute niche expertise or regional capacity under clear quality standards.',
  },
];

export const QUALITY_PRINCIPLES = [
  {
    title: 'Clear scope & outcomes',
    detail: 'Define what success looks like in plain terms before implementation starts.',
  },
  {
    title: 'Design & config reviews',
    detail: 'Double-check key architecture and security choices before going live.',
  },
  {
    title: 'Real-world validation',
    detail: 'Verify functionality, resilience and usability prior to handover.',
  },
  {
    title: 'Clean documentation',
    detail: 'Leave behind accurate records your team can understand and maintain.',
  },
  {
    title: 'Disciplined change control',
    detail: 'Assess and agree on scope or schedule adjustments transparently.',
  },
  {
    title: 'Continuous improvement',
    detail: 'Learn from every review and refine operations over time.',
  },
];

export const RESPONSIBLE_TECH_COMMITMENTS = [
  {
    title: 'Workplace & site safety',
    detail: 'Following site protocols and safe practices across installations and field work.',
  },
  {
    title: 'Confidentiality by default',
    detail: 'Protecting client information through strict access and handling discipline.',
  },
  {
    title: 'Privacy & data care',
    detail: 'Designing solutions with lawful processing and minimal data exposure in mind.',
  },
  {
    title: 'Responsible engineering',
    detail: 'Considering security, accessibility and maintainability in every connected system.',
  },
  {
    title: 'Resource efficiency',
    detail: 'Encouraging efficient computing and responsible hardware lifecycle practices.',
  },
];

export const INNOVATION_AREAS = [
  {
    title: 'Cybersecurity tooling',
    detail: 'Practical visibility, threat awareness and cloud or identity protection utilities.',
  },
  {
    title: 'IoT platforms & gateways',
    detail: 'Streamlined device management, sensor connectivity and operational monitoring.',
  },
  {
    title: 'Cloud-native software',
    detail: 'Scalable, maintainable platforms designed for automation and smooth integration.',
  },
  {
    title: 'Intelligent workflows',
    detail: 'Data-informed monitoring, automation and everyday decision-support applications.',
  },
  {
    title: 'Applied research',
    detail: 'Focused prototyping and collaboration with technical communities and research partners.',
  },
];

export const CASE_STUDY_STANDARD = [
  { label: 'Context', value: 'The sector and practical challenge, shared only with client approval.' },
  { label: 'Objective', value: 'The business and technical goals the project needed to achieve.' },
  { label: 'Solution', value: 'The architecture, platforms and services put in place.' },
  { label: 'Execution', value: 'How rollout, integration and risk were managed responsibly.' },
  { label: 'Outcome', value: 'Verified improvements in reliability, visibility or operational speed.' },
  { label: 'Approval', value: 'Every published reference and metric is authorised before going live.' },
];

export const PARTNERSHIP_TYPES = [
  {
    title: 'Technology alliances',
    detail: 'Cloud, cybersecurity, networking, infrastructure and IoT platform providers.',
  },
  {
    title: 'Delivery partnerships',
    detail: 'Specialist engineering firms and regional implementation teams.',
  },
  {
    title: 'Connectivity & infrastructure',
    detail: 'Telecommunications, data-centre and managed infrastructure operators.',
  },
  {
    title: 'Research & academia',
    detail: 'Universities, technical communities, labs and innovation hubs.',
  },
  {
    title: 'Channel & advisory',
    detail: 'Consultancies, systems integrators and complementary market partners.',
  },
];

export const GROWTH_PHASES = [
  {
    phase: 'Stage 01',
    horizon: 'Core Market',
    region: 'East Africa',
    summary:
      'Strong operating foundations, disciplined delivery standards and deep local partner collaboration.',
  },
  {
    phase: 'Stage 02',
    horizon: 'Regional Reach',
    region: 'Neighbouring Markets',
    summary:
      'Serving cross-border organisations through local relationships adapted to regional connectivity and regulations.',
  },
  {
    phase: 'Stage 03',
    horizon: 'Continental Growth',
    region: 'Across Africa',
    summary:
      'Partner-led delivery into priority African markets backed by validated demand and local expertise.',
  },
  {
    phase: 'Stage 04',
    horizon: 'Global Engagement',
    region: 'International',
    summary:
      'Selected international collaborations where engineering quality and agility create clear advantage.',
  },
];


