import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import {
  CASE_STUDY_STANDARD,
  COMPANY_AT_A_GLANCE,
  CORE_VALUES,
  DELIVERY_STAGES,
  ECOSYSTEM_ROLES,
  GROWTH_PHASES,
  INDUSTRIES,
  INNOVATION_AREAS,
  PARTNERSHIP_TYPES,
  QUALITY_PRINCIPLES,
  RESPONSIBLE_TECH_COMMITMENTS,
  SERVICE_PILLARS,
  VISION_AND_MISSION,
  WHY_RACKROOT,
  type ServicePillar,
} from '../data/rackroot';
import type { DrawerTopic } from './Navbar';

interface DetailDrawerProps {
  topic: DrawerTopic | null;
  onClose: () => void;
  onSwitchTopic: (topic: DrawerTopic) => void;
}

const CONTACT_TOPICS = [
  'IT Infrastructure',
  'Cloud Engineering',
  'Cybersecurity',
  'IoT & Edge',
  'Partnership',
  'General Enquiry',
];

const INDUSTRY_FILTERS = [
  { id: 'All' as const, label: 'All sectors' },
  { id: 'Regulated' as const, label: 'Regulated' },
  { id: 'Operations' as const, label: 'Operations' },
  { id: 'Enterprise' as const, label: 'Enterprise' },
];

const STRATEGY_TABS = [
  { id: 'growth' as const, label: 'Regional & Global' },
  { id: 'innovation' as const, label: 'Innovation' },
  { id: 'partnerships' as const, label: 'Strategic Partnerships' },
];

function HairlineRows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-ink-900/10 border-t border-b border-ink-900/10">
      {rows.map((row) => (
        <div
          key={row.label}
          className="py-3.5 grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1 sm:gap-5"
        >
          <dt className="text-[13px] font-semibold text-ink-950">{row.label}</dt>
          <dd className="text-[13.5px] leading-[1.55] text-ink-700">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailDrawer({ topic, onClose, onSwitchTopic }: DetailDrawerProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<ServicePillar['id']>('infrastructure');
  const [stageIndex, setStageIndex] = useState(0);
  const [industryFilter, setIndustryFilter] = useState<'All' | 'Regulated' | 'Operations' | 'Enterprise'>('All');
  const [strategyTab, setStrategyTab] = useState<'growth' | 'innovation' | 'partnerships'>('growth');

  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [contactTopic, setContactTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!topic) return;
    if (topic.kind === 'pillar') setSelectedPillarId(topic.pillarId);
    if (topic.kind === 'delivery' && typeof topic.initialStage === 'number') {
      setStageIndex(topic.initialStage);
    }
    if (topic.kind === 'strategy' && topic.tab) setStrategyTab(topic.tab);
    if (topic.kind === 'contact') {
      setSubmitted(false);
      setErrors({});
      if (topic.topic) {
        const match = CONTACT_TOPICS.find((t) =>
          topic.topic!.toLowerCase().includes(t.toLowerCase().split(' ')[0]),
        );
        if (match) setContactTopic(match);
      }
    }
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  const activePillar =
    SERVICE_PILLARS.find((p) => p.id === selectedPillarId) ?? SERVICE_PILLARS[0];

  const filteredIndustries = INDUSTRIES.filter((item) => {
    if (industryFilter === 'All') return true;
    if (industryFilter === 'Regulated')
      return item.domain === 'Regulated' || item.domain === 'Critical' || item.domain === 'Public Sector';
    if (industryFilter === 'Operations')
      return item.domain === 'Operations' || item.domain === 'Primary' || item.domain === 'Infrastructure';
    return item.domain === 'Enterprise' || item.domain === 'Commerce' || item.domain === 'Institutional';
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim()) {
      next.email = 'Please enter a work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a short note of at least 15 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  const metaMap: Record<DrawerTopic['kind'], { eyebrow: string; title: string; lead: string }> = {
    pillar: {
      eyebrow: 'Solution',
      title: activePillar.title,
      lead: activePillar.summary,
    },
    about: {
      eyebrow: 'Who We Are',
      title: 'About RACKROOT',
      lead: 'Built in East Africa to international engineering standards—uniting infrastructure, cloud, security and IoT under one accountable partner.',
    },
    industries: {
      eyebrow: 'Sectors & Ecosystem',
      title: 'Industries & Partner Model',
      lead: 'Practical technology delivery shaped around the operating realities and responsibilities of each sector.',
    },
    delivery: {
      eyebrow: 'How We Work',
      title: 'Seven-Stage Delivery',
      lead: 'A clear, repeatable path so leaders track progress easily and technical teams know exactly how every piece is built.',
    },
    governance: {
      eyebrow: 'Engineering Standards',
      title: 'Quality, Security & Governance',
      lead: 'Disciplined engineering, confidentiality by default and responsible technology practices across every engagement.',
    },
    strategy: {
      eyebrow: 'Direction & Focus',
      title: 'Growth, Innovation & Partnerships',
      lead: 'Capability-led growth focused on durable foundations, applied engineering and trusted specialist alliances.',
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: "Let's build what's next.",
      lead: 'Tell us what you are building, modernising or exploring. Every enquiry is treated privately.',
    },
  };

  const meta = metaMap[topic.kind];
  const activeStage = DELIVERY_STAGES[stageIndex];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
    >
      <div
        className="backdrop-fade absolute inset-0 bg-ink-900/40 backdrop-blur-[5px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="modal-enter relative z-10 w-full max-w-[960px] max-h-[92dvh] md:max-h-[88vh] rounded-[14px] overflow-y-auto overscroll-contain md:overflow-hidden flex flex-col md:flex-row fluent-acrylic-strong acrylic-scroll">
        {/* Left Brand Cobalt Rail — smooth, zero grids */}
        <aside className="shrink-0 w-full md:w-[276px] md:max-h-[88vh] md:overflow-y-auto bg-brand-600 text-white p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-6 acrylic-scroll">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-2">
                <span className="inline-block text-[12px] font-medium text-teal-100">
                  {meta.eyebrow}
                </span>
                <h2
                  id="drawer-heading"
                  className="font-display text-[21px] sm:text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] text-white"
                >
                  {meta.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="md:hidden w-8 h-8 -mt-1 -mr-1 flex items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[13px] leading-[1.6] text-white/85">{meta.lead}</p>

            {/* Module-internal controls only (never links to sibling modules) */}
            {topic.kind === 'delivery' && (
              <nav
                className="pt-3 border-t border-white/20 flex md:flex-col gap-1.5 md:gap-1 overflow-x-auto md:overflow-visible -mx-1 px-1 pb-1 md:mx-0 md:px-0 md:pb-0"
                aria-label="Delivery stages"
              >
                {DELIVERY_STAGES.map((st, idx) => {
                  const active = stageIndex === idx;
                  return (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setStageIndex(idx)}
                      className={`text-left px-3 py-1.5 rounded-[6px] text-[13px] flex items-center gap-2.5 transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-brand-700 font-semibold'
                          : 'text-white/85 hover:text-white hover:bg-white/12'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          active ? 'text-brand-600' : 'text-teal-100'
                        }`}
                      >
                        {st.step}
                      </span>
                      <span>{st.title}</span>
                    </button>
                  );
                })}
              </nav>
            )}

            {topic.kind === 'industries' && (
              <nav
                className="pt-3 border-t border-white/20 flex md:flex-col gap-1.5 md:gap-1 overflow-x-auto md:overflow-visible -mx-1 px-1 pb-1 md:mx-0 md:px-0 md:pb-0"
                aria-label="Filter sectors"
              >
                {INDUSTRY_FILTERS.map((f) => {
                  const active = industryFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setIndustryFilter(f.id)}
                      className={`text-left px-3 py-2 rounded-[6px] text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-brand-700 font-semibold'
                          : 'text-white/85 hover:text-white hover:bg-white/12'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </nav>
            )}

            {topic.kind === 'strategy' && (
              <nav
                className="pt-3 border-t border-white/20 flex md:flex-col gap-1.5 md:gap-1 overflow-x-auto md:overflow-visible -mx-1 px-1 pb-1 md:mx-0 md:px-0 md:pb-0"
                aria-label="Strategy focus"
              >
                {STRATEGY_TABS.map((t) => {
                  const active = strategyTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setStrategyTab(t.id)}
                      className={`text-left px-3 py-2 rounded-[6px] text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-brand-700 font-semibold'
                          : 'text-white/85 hover:text-white hover:bg-white/12'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </nav>
            )}

            {topic.kind === 'pillar' && (
              <div className="pt-4 border-t border-white/20 space-y-1.5 text-[12.5px] text-white/85 leading-[1.55]">
                <p className="text-white font-semibold">Included scope</p>
                <p>{activePillar.scopeTag}</p>
              </div>
            )}

            {topic.kind === 'governance' && (
              <div className="pt-4 border-t border-white/20 space-y-2">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-teal-100">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Security by design</span>
                </div>
                <p className="text-[12.5px] leading-[1.55] text-white/85">
                  Least-privilege access, secure defaults, backups and recovery readiness scaled to
                  your work.
                </p>
              </div>
            )}

            {topic.kind === 'contact' && (
              <div className="pt-4 border-t border-white/20 space-y-1.5 text-[12.5px] text-white/85 leading-[1.55]">
                <p className="text-white font-semibold">Confidential by default</p>
                <p>Share your goal or challenge and our team will respond directly.</p>
              </div>
            )}
          </div>
        </aside>

        {/* Right Frosted-Glass Content Pane */}
        <div className="relative flex-1 min-w-0 min-h-0 md:max-h-[88vh] md:overflow-y-auto px-5 sm:px-8 pt-5 sm:pt-7 pb-6 sm:pb-8 acrylic-scroll">
          {/* Desktop Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="hidden md:flex sticky top-0 float-right -mt-1 -mr-1 w-8 h-8 items-center justify-center rounded-full bg-white/75 backdrop-blur-sm text-ink-600 hover:bg-white hover:text-ink-950 transition-colors cursor-pointer z-10"
            aria-label="Close panel"
          >
            <X className="w-4 h-4" />
          </button>

          {/* PILLAR DETAIL — strictly scoped to the selected service ONLY */}
          {topic.kind === 'pillar' && (
            <div className="space-y-6">
              <div className="md:pr-10">
                <h3 className="text-[12px] font-semibold text-ink-600 mb-4">
                  What {activePillar.shortTitle} covers
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {activePillar.capabilities.map((cap, idx) => (
                    <div key={cap.title} className="pb-4 border-b border-ink-900/10">
                      <div className="font-mono text-[11px] text-brand-600 tabular-nums mb-1">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <h4 className="font-display text-[14.5px] font-semibold text-ink-950">
                        {cap.title}
                      </h4>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-700">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
                <p className="text-[12.5px] text-ink-600">
                  Vendor-neutral design tailored to your goals and budget.
                </p>
                <button
                  type="button"
                  onClick={() => onSwitchTopic({ kind: 'contact', topic: activePillar.title })}
                  className="w-full sm:w-auto h-10 px-5 inline-flex items-center justify-center gap-2 bg-brand-600 text-white text-[13.5px] font-semibold rounded-[8px] hover:bg-brand-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Enquire about {activePillar.shortTitle}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* ABOUT DETAIL */}
          {topic.kind === 'about' && (
            <div className="space-y-8">
              <div className="md:pr-10 space-y-3.5 text-[14.5px] leading-[1.68] text-ink-800">
                <p>
                  Modern technology works best when every piece speaks to the rest. Rather than
                  treating networks, apps, data and security as separate projects, RACKROOT designs
                  them as one coherent environment.
                </p>
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-ink-900/10">
                  <div>
                    <h3 className="text-[12px] font-semibold text-brand-700 mb-1.5">Vision</h3>
                    <p className="text-[13.5px] leading-[1.6] text-ink-900">
                      {VISION_AND_MISSION.vision}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[12px] font-semibold text-teal-700 mb-1.5">Mission</h3>
                    <p className="text-[13.5px] leading-[1.6] text-ink-900">
                      {VISION_AND_MISSION.mission}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15.5px] font-semibold text-ink-950">At a glance</h3>
                <HairlineRows rows={COMPANY_AT_A_GLANCE} />
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15.5px] font-semibold text-ink-950">Core values</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {CORE_VALUES.map((v, i) => (
                    <div key={v.title} className="pb-3.5 border-b border-ink-900/10">
                      <div className="font-mono text-[11px] text-brand-600 tabular-nums mb-1">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div className="font-display text-[14px] font-semibold text-ink-950">
                        {v.title}
                      </div>
                      <p className="mt-1 text-[13px] text-ink-700 leading-[1.55]">
                        {v.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15.5px] font-semibold text-ink-950">
                  Why RACKROOT
                </h3>
                <div className="divide-y divide-ink-900/10 border-t border-b border-ink-900/10">
                  {WHY_RACKROOT.map((item) => (
                    <div key={item.index} className="py-3.5 flex gap-4">
                      <span className="font-mono text-[11.5px] text-brand-600 tabular-nums pt-0.5 shrink-0">
                        {item.index}
                      </span>
                      <div>
                        <div className="font-display text-[14px] font-semibold text-ink-950">
                          {item.title}
                        </div>
                        <p className="text-[13px] text-ink-700 mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* INDUSTRIES DETAIL */}
          {topic.kind === 'industries' && (
            <div key={industryFilter} className="hero-card-enter space-y-8">
              <div className="md:pr-10">
                <div className="text-[12px] font-semibold text-ink-600 mb-4">
                  {industryFilter === 'All' ? 'All sectors' : industryFilter} · {filteredIndustries.length}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {filteredIndustries.map((sector) => (
                    <div key={sector.name} className="pb-4 border-b border-ink-900/10">
                      <div className="text-[11.5px] text-brand-700 font-medium mb-1">
                        {sector.domain}
                      </div>
                      <h3 className="font-display text-[14.5px] font-semibold text-ink-950">
                        {sector.name}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-ink-700">
                        {sector.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15.5px] font-semibold text-ink-950">
                  Partner ecosystem
                </h3>
                <p className="text-[13.5px] text-ink-700 leading-[1.6]">
                  We coordinate trusted specialists alongside our engineering team so you always
                  have one clear point of accountability.
                </p>
                <HairlineRows
                  rows={ECOSYSTEM_ROLES.map((e) => ({ label: e.role, value: e.responsibility }))}
                />
              </div>
            </div>
          )}

          {/* DELIVERY PROCESS DETAIL */}
          {topic.kind === 'delivery' && (
            <div className="space-y-8">
              <div key={activeStage.step} className="hero-card-enter md:pr-10 pb-6 border-b border-ink-900/12">
                <div className="font-mono text-[32px] font-medium text-brand-600 tabular-nums leading-none">
                  {activeStage.step}
                </div>
                <h3 className="mt-3 font-display text-[26px] font-semibold tracking-[-0.02em] text-ink-950">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-800 max-w-[58ch]">
                  {activeStage.summary}
                </p>
                <div className="mt-5 pt-4 border-t border-ink-900/10">
                  <div className="text-[11.5px] font-semibold text-ink-600 mb-1">Key activities</div>
                  <p className="text-[13.5px] text-ink-900 leading-[1.55]">
                    {activeStage.activities}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15px] font-semibold text-ink-950">
                  Full seven-stage sequence
                </h3>
                <div className="divide-y divide-ink-900/10 border-t border-b border-ink-900/10">
                  {DELIVERY_STAGES.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setStageIndex(idx)}
                      className={`w-full text-left py-3 px-2 -mx-2 rounded-[6px] grid grid-cols-[32px_1fr] sm:grid-cols-[36px_150px_1fr] gap-x-3 gap-y-0.5 items-baseline transition-colors cursor-pointer ${
                        idx === stageIndex ? 'bg-brand-600/10' : 'hover:bg-white/60'
                      }`}
                    >
                      <span className="font-mono text-[11.5px] text-brand-600 tabular-nums">
                        {s.step}
                      </span>
                      <span className="text-[13.5px] font-semibold text-ink-950">{s.title}</span>
                      <span className="text-[13px] text-ink-700 leading-[1.5] hidden sm:inline">
                        {s.summary}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* GOVERNANCE & STANDARDS DETAIL */}
          {topic.kind === 'governance' && (
            <div className="space-y-8">
              <div className="md:pr-10">
                <h3 className="text-[12px] font-semibold text-ink-600 mb-4">Quality principles</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  {QUALITY_PRINCIPLES.map((q) => (
                    <div key={q.title} className="pb-4 border-b border-ink-900/10">
                      <h4 className="font-display text-[14.5px] font-semibold text-ink-950">
                        {q.title}
                      </h4>
                      <p className="mt-1 text-[13.5px] text-ink-700 leading-[1.55]">{q.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15.5px] font-semibold text-ink-950">
                  Responsible technology &amp; care
                </h3>
                <HairlineRows
                  rows={RESPONSIBLE_TECH_COMMITMENTS.map((c) => ({
                    label: c.title,
                    value: c.detail,
                  }))}
                />
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[15.5px] font-semibold text-ink-950">
                  How we share project stories
                </h3>
                <p className="text-[13.5px] text-ink-700 leading-[1.6]">
                  We respect client confidentiality. Every published reference is verified and
                  shared only with explicit permission:
                </p>
                <HairlineRows rows={CASE_STUDY_STANDARD} />
              </div>
            </div>
          )}

          {/* STRATEGY, INNOVATION & PARTNERSHIPS */}
          {topic.kind === 'strategy' && (
            <div key={strategyTab} className="hero-card-enter space-y-6">
              {strategyTab === 'growth' && (
                <div className="md:pr-10 space-y-5">
                  <p className="text-[14.5px] leading-[1.62] text-ink-800">
                    Growth is capability-led—prioritising service quality, local understanding and
                    long-term client support before rapid expansion.
                  </p>
                  <div className="divide-y divide-ink-900/10 border-t border-b border-ink-900/10">
                    {GROWTH_PHASES.map((g) => (
                      <div
                        key={g.phase}
                        className="py-4 grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-2 sm:gap-5"
                      >
                        <div>
                          <div className="font-mono text-[11px] text-brand-600 tabular-nums">
                            {g.phase}
                          </div>
                          <div className="text-[13px] font-semibold text-ink-950 mt-0.5">
                            {g.horizon}
                          </div>
                        </div>
                        <div>
                          <div className="font-display text-[15.5px] font-semibold text-ink-950">
                            {g.region}
                          </div>
                          <p className="mt-1 text-[13.5px] text-ink-700 leading-[1.55]">
                            {g.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {strategyTab === 'innovation' && (
                <div className="md:pr-10 space-y-5">
                  <p className="text-[14.5px] leading-[1.62] text-ink-800">
                    Beyond service delivery, we explore practical tools and connected systems shaped
                    by real challenges across African and global markets.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                    {INNOVATION_AREAS.map((area) => (
                      <div key={area.title} className="pb-4 border-b border-ink-900/10">
                        <h4 className="font-display text-[14.5px] font-semibold text-ink-950">
                          {area.title}
                        </h4>
                        <p className="mt-1 text-[13.5px] text-ink-700 leading-[1.55]">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {strategyTab === 'partnerships' && (
                <div className="md:pr-10 space-y-6">
                  <p className="text-[14.5px] leading-[1.62] text-ink-800">
                    Strong partnerships combine complementary strengths under clear standards,
                    shared accountability and respect for client interests.
                  </p>
                  <HairlineRows
                    rows={PARTNERSHIP_TYPES.map((p) => ({ label: p.title, value: p.detail }))}
                  />
                </div>
              )}
            </div>
          )}

          {/* CONTACT & ENQUIRY */}
          {topic.kind === 'contact' && (
            <div className="md:pr-8">
              {submitted ? (
                <div className="py-10 space-y-5 max-w-[460px]">
                  <div className="inline-flex items-center gap-2.5 text-success-600">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <span className="text-[13px] font-semibold">Message ready</span>
                  </div>
                  <h3 className="font-display text-[26px] font-semibold text-ink-950 tracking-[-0.02em]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-ink-700">
                    Your note regarding{' '}
                    <span className="font-semibold text-ink-950">{contactTopic}</span> has been
                    recorded. We treat every conversation with care and confidentiality.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setOrganisation('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="h-10 px-4.5 bg-white/75 border border-ink-900/15 text-ink-900 text-[13.5px] font-semibold rounded-[8px] hover:bg-white transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <span className="block text-[12px] font-semibold text-ink-700 mb-2.5">
                      Select a topic
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {CONTACT_TOPICS.map((item) => {
                        const active = contactTopic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setContactTopic(item)}
                            className={`min-h-9 px-2.5 py-1.5 text-[12px] sm:text-[12.5px] font-medium leading-tight rounded-[6px] transition-colors cursor-pointer text-center ${
                              active
                                ? 'bg-brand-600 text-white'
                                : 'bg-white/60 text-ink-700 border border-ink-900/10 hover:bg-white hover:text-ink-950'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="block text-[12px] font-medium text-ink-600 mb-1">
                        Full name
                      </span>
                      <input
                        id="drawer-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                        }}
                        placeholder="Your name"
                        className="w-full h-10 px-0 bg-transparent border-0 border-b border-ink-900/20 text-[16px] sm:text-[14px] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-600 transition-colors"
                      />
                      {errors.name && (
                        <span className="mt-1 block text-[12px] text-danger-600">{errors.name}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="block text-[12px] font-medium text-ink-600 mb-1">
                        Organisation
                      </span>
                      <input
                        id="drawer-org"
                        type="text"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        placeholder="Company or institution"
                        className="w-full h-10 px-0 bg-transparent border-0 border-b border-ink-900/20 text-[16px] sm:text-[14px] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-600 transition-colors"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="block text-[12px] font-medium text-ink-600 mb-1">
                      Work email
                    </span>
                    <input
                      id="drawer-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      placeholder="name@organisation.com"
                      className="w-full h-10 px-0 bg-transparent border-0 border-b border-ink-900/20 text-[16px] sm:text-[14px] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-600 transition-colors"
                    />
                    {errors.email && (
                      <span className="mt-1 block text-[12px] text-danger-600">{errors.email}</span>
                    )}
                  </label>

                  <label className="block">
                    <span className="block text-[12px] font-medium text-ink-600 mb-1.5">
                      How can we help?
                    </span>
                    <textarea
                      id="drawer-message"
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                      }}
                      placeholder="Briefly describe your goals, timeline or partnership idea..."
                      className="w-full px-3.5 py-2.5 bg-white/55 border border-ink-900/12 rounded-[8px] text-[16px] sm:text-[13.5px] leading-[1.55] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:bg-white focus:border-brand-600 transition-colors resize-none"
                    />
                    {errors.message && (
                      <span className="mt-1 block text-[12px] text-danger-600">
                        {errors.message}
                      </span>
                    )}
                  </label>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto h-10 px-6 inline-flex items-center justify-center gap-2 bg-brand-600 text-white text-[13.5px] font-semibold rounded-[8px] hover:bg-brand-700 transition-colors cursor-pointer"
                    >
                      <span>Send message</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span className="text-[12.5px] text-ink-600 text-center sm:text-left">
                      Kept strictly confidential.
                    </span>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
