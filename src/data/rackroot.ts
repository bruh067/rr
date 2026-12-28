/**
 * RACKROOT Official Corporate Content
 * Sourced faithfully from RACKROOT_Company_Profile_Final_Designed_b7cd1a6b.pdf (Sections 01–17).
 * Strictly preserves factual accuracy: no fabricated clients, certifications, or unverified metrics.
 */

export const PDF_PROFILE_URL =
  '/assets/aistudio/RACKROOT_Company_Profile_Final_Designed_b7cd1a6b.pdf';

export const COMPANY_META = {
  brand: 'RACKROOT',
  tagline: 'Intelligence in Every Connection.',
  signoff: 'Technology without boundaries.',
  geography: 'Kenya · Africa · Global',
  focusSummary: 'IT & Digital Infrastructure / Cloud Engineering / Cybersecurity / IoT',
};

export const COMPANY_AT_A_GLANCE = [
  { label: 'Brand', value: 'RACKROOT' },
  { label: 'Tagline', value: 'Intelligence in Every Connection.' },
  { label: 'Business focus', value: 'Technology solutions, digital infrastructure and intelligent systems' },
  {
    label: 'Core disciplines',
    value:
      'IT & digital infrastructure; cloud & platform engineering; cybersecurity & digital trust; IoT & intelligent systems',
  },
  {
    label: 'Origin and base',
    value: 'Kenya (proposed operating base; formal registered details to be confirmed)',
  },
  {
    label: 'Market ambition',
    value: 'Kenya, Africa-wide opportunities and selected international markets',
  },
  {
    label: 'Operating model',
    value: 'Integrated delivery supported by specialist technology and strategic partners',
  },
  {
    label: 'Brand architecture',
    value: 'One unified RACKROOT identity across services and products',
  },
  {
    label: 'Long-term direction',
    value: 'Build trusted solutions and develop proprietary technology where commercially and technically justified',
  },
];

export const VISION_AND_MISSION = {
  vision:
    'To become a globally respected technology institution originating from Africa, known for engineering secure, intelligent and connected digital environments that advance organisations and communities.',
  mission:
    'To design, implement and support dependable technology solutions across IT, cloud, cybersecurity and IoT—combining engineering discipline, practical innovation and trusted partnerships to help clients operate with confidence and move forward.',
};

export const CORE_VALUES = [
  {
    title: 'Engineering excellence',
    description:
      'Sound architecture, disciplined implementation and solutions built for real operating conditions.',
  },
  {
    title: 'Security by design',
    description:
      'Protection, privacy and resilience considered from the beginning—not as afterthoughts.',
  },
  {
    title: 'Integrity',
    description: 'Clear communication, responsible scoping and transparent conduct.',
  },
  {
    title: 'Innovation with purpose',
    description:
      'Pursuing new technologies when they solve meaningful problems and create measurable value.',
  },
  {
    title: 'Partnership',
    description:
      'Working collaboratively with clients, technology providers and specialist partners.',
  },
  {
    title: 'Reliability',
    description: 'Designing for continuity, maintainability and dependable support.',
  },
  {
    title: 'Learning and adaptability',
    description:
      'Continuously developing skills as technologies, threats and client needs evolve.',
  },
  {
    title: 'African ambition, global standards',
    description:
      'Building from Africa while measuring our work against international expectations.',
  },
];

export const WHY_RACKROOT = [
  {
    index: '01',
    title: 'Integrated thinking',
    description:
      'Infrastructure, cloud, security and connected devices approached as parts of a unified technology environment.',
  },
  {
    index: '02',
    title: 'End-to-end perspective',
    description:
      'An intended delivery model spanning discovery, architecture, implementation, integration, documentation and ongoing support.',
  },
  {
    index: '03',
    title: 'Security-conscious engineering',
    description:
      'Risk, access control, resilience and operational visibility considered throughout solution design.',
  },
  {
    index: '04',
    title: 'Practical innovation',
    description:
      'Focused on solutions that address defined business and operational needs, rather than technology for its own sake.',
  },
  {
    index: '05',
    title: 'Partner-enabled capability',
    description:
      'Working with qualified specialist providers and platforms while maintaining clear project coordination.',
  },
  {
    index: '06',
    title: 'Long-term orientation',
    description:
      'Durable client relationships, maintainable solutions and recurring support arrangements.',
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
      'We help organisations establish and maintain the technology foundations required for secure, reliable day-to-day operations.',
    capabilities: [
      {
        title: 'IT infrastructure planning and deployment',
        detail: 'Assessment and design of workplace, server, storage and network environments.',
      },
      {
        title: 'Network design and implementation',
        detail: 'Structured LAN/WAN, wireless, routing, switching and connectivity solutions.',
      },
      {
        title: 'Systems integration',
        detail: 'Connecting platforms, infrastructure and business systems to improve interoperability.',
      },
      {
        title: 'Endpoint and workplace technology',
        detail: 'Device configuration, management, collaboration environments and user support.',
      },
      {
        title: 'IT operations and managed support',
        detail: 'Monitoring, maintenance, troubleshooting and lifecycle planning, subject to agreed service scope.',
      },
      {
        title: 'Backup and continuity foundations',
        detail: 'Backup design, recovery planning and resilience measures.',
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
      'We support organisations in adopting, modernising and operating cloud-based environments with attention to performance, security, cost and maintainability.',
    capabilities: [
      {
        title: 'Cloud readiness and strategy',
        detail: 'Current-state assessment, workload planning and migration roadmaps.',
      },
      {
        title: 'Cloud architecture and deployment',
        detail: 'Design of scalable environments, landing zones, identity foundations and core services.',
      },
      {
        title: 'Migration and modernisation',
        detail: 'Planning and execution support for infrastructure, applications and data moving to cloud platforms.',
      },
      {
        title: 'Cloud operations and optimisation',
        detail: 'Monitoring, governance, cost visibility, performance and reliability improvements.',
      },
      {
        title: 'Platform and DevOps engineering',
        detail: 'Automation, deployment pipelines, infrastructure as code and platform workflows where appropriate.',
      },
      {
        title: 'Hybrid and multi-environment integration',
        detail: 'Connectivity and operational patterns spanning on-premises and cloud environments.',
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
      'We help clients understand their cyber exposure and strengthen the controls, visibility and response capabilities needed to protect digital operations.',
    capabilities: [
      {
        title: 'Security assessments and advisory',
        detail: 'Baseline reviews, risk identification, security posture assessments and remediation planning.',
      },
      {
        title: 'Network and infrastructure security',
        detail: 'Segmentation, secure configuration, perimeter controls and monitoring design.',
      },
      {
        title: 'Identity and access management',
        detail: 'Identity lifecycle, access governance, authentication and privileged access principles.',
      },
      {
        title: 'Endpoint and cloud security',
        detail: 'Security configuration and monitoring for endpoints, workloads and cloud environments.',
      },
      {
        title: 'Security monitoring and response readiness',
        detail: 'Log visibility, alerting workflows, incident preparation and response coordination.',
      },
      {
        title: 'Security awareness and governance support',
        detail: 'Practical awareness initiatives, policy support and security improvement planning.',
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
      'We explore the connection between physical environments and digital intelligence—helping organisations capture operational data, monitor assets and automate selected processes.',
    capabilities: [
      {
        title: 'IoT architecture and consulting',
        detail: 'Use-case discovery, device selection, connectivity and platform architecture.',
      },
      {
        title: 'Device and sensor integration',
        detail: 'Integration of sensors, gateways and connected equipment into operational systems.',
      },
      {
        title: 'Telemetry and monitoring',
        detail: 'Collection and presentation of device, environmental and equipment data.',
      },
      {
        title: 'Automation and control integration',
        detail: 'Connecting data and control workflows to improve visibility and operational response.',
      },
      {
        title: 'Edge and cloud integration',
        detail: 'Design patterns for processing data close to devices and integrating it with cloud services.',
      },
      {
        title: 'Prototyping and solution development',
        detail: 'Exploration and validation of connected-system concepts before wider deployment.',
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
    value: 'Cloud architecture, migration planning, hybrid connectivity, platform operations and optimisation.',
  },
  {
    label: 'Cybersecurity',
    value: 'Security assessments, identity, endpoint and network protection, monitoring design and response readiness.',
  },
  {
    label: 'IoT & edge',
    value: 'Sensors, gateways, connectivity, telemetry, device integration and edge-to-cloud workflows.',
  },
  {
    label: 'Automation',
    value: 'Repeatable deployment, infrastructure automation, operational workflows and integration.',
  },
  {
    label: 'Advisory & architecture',
    value: 'Discovery, requirements, target-state design, technical roadmaps and solution documentation.',
  },
];

export const INDUSTRIES = [
  {
    name: 'Financial services and fintech',
    focus: 'Secure infrastructure, identity, cloud environments, monitoring and resilience.',
    domain: 'Regulated',
  },
  {
    name: 'Healthcare and life sciences',
    focus: 'Reliable systems, access controls, connected equipment and secure handling of sensitive information.',
    domain: 'Critical',
  },
  {
    name: 'Manufacturing and industry',
    focus: 'Operational connectivity, asset monitoring, network security and industrial IoT foundations.',
    domain: 'Operations',
  },
  {
    name: 'Retail and commerce',
    focus: 'Business systems, cloud platforms, endpoint management, connectivity and transaction-environment security.',
    domain: 'Commerce',
  },
  {
    name: 'Education and research',
    focus: 'Campus infrastructure, collaboration platforms, identity, cloud and connected learning environments.',
    domain: 'Institutional',
  },
  {
    name: 'Government and public institutions',
    focus: 'Digital infrastructure, secure platforms, systems integration and service continuity.',
    domain: 'Public Sector',
  },
  {
    name: 'Agriculture and agribusiness',
    focus: 'Connected monitoring, telemetry, data platforms and digitally enabled operations.',
    domain: 'Primary',
  },
  {
    name: 'Telecommunications and technology providers',
    focus: 'Infrastructure engineering, cloud platforms, integration and specialist delivery support.',
    domain: 'Infrastructure',
  },
  {
    name: 'SMEs and growing enterprises',
    focus: 'Right-sized IT foundations, managed support, cloud adoption and practical cybersecurity.',
    domain: 'Enterprise',
  },
];

export const DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'Understand the organisation, users, current environment, risks, objectives and constraints.',
    activities: 'Stakeholder interviews, discovery workshops and technical assessments.',
  },
  {
    step: '02',
    title: 'Architect',
    summary:
      'Translate requirements into a proposed solution architecture, scope, dependencies and security considerations.',
    activities: 'Target-state design, implementation approach and acceptance criteria.',
  },
  {
    step: '03',
    title: 'Propose',
    summary:
      'Present the scope of work, deliverables, responsibilities, assumptions and schedule for client review.',
    activities: 'Commercial alignment, milestone definition and change-control approach.',
  },
  {
    step: '04',
    title: 'Implement',
    summary:
      'Configure, deploy, migrate, integrate or develop the agreed solution using controlled implementation practices.',
    activities: 'Staged execution, integration checkpoints and configuration management.',
  },
  {
    step: '05',
    title: 'Validate',
    summary:
      'Test functionality, security-relevant configurations, performance and agreed acceptance criteria.',
    activities: 'Verification testing, issue resolution and readiness review.',
  },
  {
    step: '06',
    title: 'Handover',
    summary:
      'Provide relevant documentation, configuration records, knowledge transfer and operating guidance.',
    activities: 'Runbooks, team walkthroughs and formal project acceptance.',
  },
  {
    step: '07',
    title: 'Support & improve',
    summary:
      'Provide agreed support, monitoring, maintenance, optimisation and periodic reviews.',
    activities: 'Lifecycle reviews, resilience checks and continuous improvement.',
  },
];

export const ECOSYSTEM_ROLES = [
  {
    role: 'Client',
    responsibility: 'Defines the business need, operating context, constraints and desired outcomes.',
  },
  {
    role: 'RACKROOT',
    responsibility: 'Leads discovery, solution architecture, coordination, integration, quality oversight and agreed support.',
  },
  {
    role: 'Technology partners',
    responsibility: 'Provide platforms, licences, specialist products, technical escalation and partner expertise under agreed arrangements.',
  },
  {
    role: 'Specialist delivery partners',
    responsibility: 'Support defined work packages where specialist skills, geographic coverage or additional capacity are required.',
  },
];

export const QUALITY_PRINCIPLES = [
  {
    title: 'Defined scope and acceptance criteria',
    detail: 'Establish what is being delivered and how completion will be evaluated.',
  },
  {
    title: 'Architecture and configuration review',
    detail: 'Review key design choices and implementation details before production use.',
  },
  {
    title: 'Testing and validation',
    detail: 'Verify functionality and agreed technical requirements before handover.',
  },
  {
    title: 'Documentation',
    detail: 'Maintain relevant design, configuration, operational and handover records.',
  },
  {
    title: 'Change management',
    detail: 'Assess and approve material changes to scope, schedule or technical design.',
  },
  {
    title: 'Continuous improvement',
    detail: 'Use service reviews, lessons learned and client feedback to improve delivery.',
  },
];

export const RESPONSIBLE_TECH_COMMITMENTS = [
  {
    title: 'Workplace and site safety',
    detail: 'Follow applicable site rules, risk controls and safe working practices during installations and field activities.',
  },
  {
    title: 'Information confidentiality',
    detail: 'Handle client information according to agreed confidentiality, access and retention requirements.',
  },
  {
    title: 'Data protection',
    detail: 'Design and deliver solutions with appropriate attention to privacy, lawful processing and data minimisation.',
  },
  {
    title: 'Responsible technology use',
    detail: 'Consider security, accessibility, maintainability and the operational consequences of automation and connected devices.',
  },
  {
    title: 'Environmental awareness',
    detail: 'Encourage efficient use of computing resources, responsible equipment lifecycle practices and appropriate disposal or recycling routes.',
  },
];

export const INNOVATION_AREAS = [
  {
    title: 'Cybersecurity products',
    detail: 'Tools for network visibility, threat detection, security analytics and cloud or identity protection.',
  },
  {
    title: 'IoT platforms and devices',
    detail: 'Device-management capabilities, sensor integrations, gateways and operational monitoring solutions.',
  },
  {
    title: 'Cloud-native software',
    detail: 'Platforms and services designed for scalability, automation, integration and operational efficiency.',
  },
  {
    title: 'Intelligent systems',
    detail: 'Data-driven monitoring, workflow automation and decision-support applications.',
  },
  {
    title: 'Applied research and prototyping',
    detail: 'Proofs of concept, technical validation and collaboration with universities, laboratories and industry partners.',
  },
];

export const CASE_STUDY_STANDARD = [
  { label: 'Client context', value: 'The sector and operating challenge, published only with client permission.' },
  { label: 'Requirement', value: 'The clearly defined business and technical objectives.' },
  { label: 'Solution', value: 'The architecture, technologies and services delivered.' },
  { label: 'Execution', value: 'Scope, delivery approach, integration and risk controls.' },
  { label: 'Outcome', value: 'Verified results such as improved availability, reduced effort or successful migration.' },
  { label: 'Evidence', value: 'Approved references, metrics, diagrams or client testimonials.' },
];

export const PARTNERSHIP_TYPES = [
  {
    title: 'Technology alliances',
    detail: 'Cloud, cybersecurity, networking, infrastructure and IoT providers.',
  },
  {
    title: 'Implementation partnerships',
    detail: 'Specialist engineering firms and regional delivery organisations.',
  },
  {
    title: 'Connectivity and infrastructure partners',
    detail: 'Telecommunications, data-centre and managed infrastructure providers.',
  },
  {
    title: 'Academic and innovation partners',
    detail: 'Universities, research groups, incubators and technical communities.',
  },
  {
    title: 'Commercial and channel partners',
    detail: 'Consultancies, systems integrators, distributors and organisations serving complementary markets.',
  },
];

export const GROWTH_PHASES = [
  {
    phase: 'Phase 01',
    horizon: 'Foundation',
    region: 'Kenya',
    summary:
      'Establish the operating model, delivery standards, service portfolio, partner ecosystem and initial client relationships.',
  },
  {
    phase: 'Phase 02',
    horizon: 'Regional development',
    region: 'East Africa',
    summary:
      'Pursue opportunities through partnerships and client demand in neighbouring East African markets, adapting to local regulatory, connectivity and operating requirements.',
  },
  {
    phase: 'Phase 03',
    horizon: 'Continental expansion',
    region: 'Selected African markets',
    summary:
      'Build partner-led access to priority markets in West, Southern and other parts of Africa based on validated demand and delivery capacity.',
  },
  {
    phase: 'Phase 04',
    horizon: 'International engagement',
    region: 'Global opportunities',
    summary:
      'Pursue selected cross-border and global opportunities where RACKROOT can demonstrate a clear technical and commercial advantage.',
  },
];

export const CORPORATE_DISCLOSURES = [
  { label: 'Operating base', value: 'Kenya (formal registered office details to be published upon confirmation)' },
  { label: 'Legal entity & registration', value: 'Corporate particulars available upon formal engagement confirmation' },
  { label: 'Certifications & partner tiers', value: 'Stated in proposals only where independently verifiable competence is confirmed' },
  { label: 'Business & partnership enquiries', value: 'Submitted via the direct enquiry form on this site' },
];
