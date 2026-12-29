import { useEffect, useState } from 'react';
import { Check, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import {
  FluentButton,
  FluentDataTable,
  FluentInput,
  FluentSelect,
  FluentTextarea,
} from '../design-system/components';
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
  TECHNICAL_CAPABILITY_MATRIX,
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
  { value: 'IT & Digital Infrastructure', label: 'IT & Digital Infrastructure' },
  { value: 'Cloud & Platform Engineering', label: 'Cloud & Platform Engineering' },
  { value: 'Cybersecurity & Digital Trust', label: 'Cybersecurity & Digital Trust' },
  { value: 'IoT & Intelligent Systems', label: 'IoT & Intelligent Systems' },
  { value: 'Strategic Partnership', label: 'Strategic Partnership' },
  { value: 'General Enquiry', label: 'General Enquiry' },
];

export function DetailDrawer({ topic, onClose, onSwitchTopic }: DetailDrawerProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<ServicePillar['id']>('infrastructure');
  const [stageIndex, setStageIndex] = useState(0);
  const [industryFilter, setIndustryFilter] = useState<'All' | 'Regulated' | 'Operations' | 'Enterprise'>('All');
  const [strategyTab, setStrategyTab] = useState<'growth' | 'innovation' | 'partnerships'>('growth');

  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('IT & Digital Infrastructure');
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
      if (topic.topic) setContactTopic(topic.topic);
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

  const titleMap: Record<DrawerTopic['kind'], { eyebrow: string; title: string }> = {
    pillar: { eyebrow: 'Capabilities & Solutions', title: activePillar.title },
    about: { eyebrow: 'Who We Are', title: 'About RACKROOT' },
    industries: { eyebrow: 'Sectors & Ecosystem', title: 'Industries & Partner Model' },
    delivery: { eyebrow: 'How We Work', title: 'Seven-Stage Delivery Process' },
    governance: { eyebrow: 'Engineering Standards', title: 'Quality, Security & Governance' },
    strategy: { eyebrow: 'Direction & Focus', title: 'Growth, Innovation & Partnerships' },
    contact: { eyebrow: 'Get in Touch', title: "Let's build what's next." },
  };

  const header = titleMap[topic.kind];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
    >
      <div
        className="absolute inset-0 bg-ink-950/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[800px] max-h-[90vh] sm:max-h-[86vh] bg-white rounded-[4px] fluent-shadow-md flex flex-col overflow-hidden hero-card-enter">
        <div className="h-[3px] w-full rackroot-brand-rule shrink-0" aria-hidden="true" />

        <div className="px-6 sm:px-8 py-5 border-b border-ink-150 flex items-start justify-between gap-6 shrink-0 bg-white">
          <div>
            <div className="text-[12px] font-medium text-brand-600 mb-1">
              {header.eyebrow}
            </div>
            <h2
              id="drawer-heading"
              className="font-display text-[24px] sm:text-[26px] font-semibold tracking-[-0.02em] text-ink-950 leading-tight"
            >
              {header.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[2px] border border-ink-150 text-ink-700 hover:bg-ink-50 hover:text-ink-950 cursor-pointer shrink-0"
            aria-label="Close panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-8">
          {/* PILLAR DETAIL */}
          {topic.kind === 'pillar' && (
            <>
              <div className="flex flex-wrap gap-2 border-b border-ink-150 pb-px">
                {SERVICE_PILLARS.map((p) => {
                  const active = p.id === activePillar.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPillarId(p.id)}
                      className={`relative px-3.5 py-2.5 text-[13px] font-medium whitespace-nowrap cursor-pointer ${
                        active ? 'text-brand-600' : 'text-ink-600 hover:text-ink-950'
                      }`}
                    >
                      {p.shortTitle}
                      {active && (
                        <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-brand-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="text-[15.5px] leading-[1.65] text-ink-700">
                {activePillar.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activePillar.capabilities.map((cap) => (
                  <div key={cap.title} className="p-5 bg-ink-50 border border-ink-100 rounded-[4px]">
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-brand-600 mt-1 shrink-0" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-[14.5px] font-semibold text-ink-950">
                          {cap.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ink-600">
                          {cap.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-ink-150 space-y-4">
                <h3 className="font-display text-[16px] font-semibold text-ink-950">
                  Capability Overview
                </h3>
                <FluentDataTable
                  keyHeading="Focus area"
                  valueHeading="What we cover"
                  rows={TECHNICAL_CAPABILITY_MATRIX}
                />
                <p className="text-[12px] text-ink-500">
                  Specific platforms and tools are chosen to match your goals, security needs and
                  long-term budget—never locked to a single vendor.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <FluentButton
                  variant="primary"
                  iconRight="arrow"
                  onClick={() => onSwitchTopic({ kind: 'contact', topic: activePillar.title })}
                >
                  Discuss {activePillar.shortTitle}
                </FluentButton>
                <FluentButton
                  variant="secondary"
                  onClick={() => onSwitchTopic({ kind: 'industries' })}
                >
                  Explore industries
                </FluentButton>
              </div>
            </>
          )}

          {/* ABOUT DETAIL */}
          {topic.kind === 'about' && (
            <>
              <div className="space-y-4 text-[15px] leading-[1.7] text-ink-700">
                <p>
                  RACKROOT is a technology solutions company built in East Africa with a regional
                  focus and international engineering standards. We bring IT infrastructure, cloud
                  engineering, cybersecurity and connected IoT systems together under one roof.
                </p>
                <p>
                  Modern technology works best when every piece speaks to the rest. Rather than
                  treating networks, apps, data and security as separate projects, we design them
                  as one coherent environment that supports your team.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-ink-50 border border-ink-150 rounded-[4px]">
                  <div className="text-[12px] font-semibold text-brand-600 mb-2">Our Vision</div>
                  <p className="text-[14px] leading-[1.6] text-ink-900">
                    {VISION_AND_MISSION.vision}
                  </p>
                </div>
                <div className="p-5 bg-ink-50 border border-ink-150 rounded-[4px]">
                  <div className="text-[12px] font-semibold text-teal-700 mb-2">Our Mission</div>
                  <p className="text-[14px] leading-[1.6] text-ink-900">
                    {VISION_AND_MISSION.mission}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-[17px] font-semibold text-ink-950 mb-3">
                  At a Glance
                </h3>
                <FluentDataTable
                  keyHeading="Area"
                  valueHeading="Overview"
                  rows={COMPANY_AT_A_GLANCE}
                />
              </div>

              <div>
                <h3 className="font-display text-[17px] font-semibold text-ink-950 mb-3">
                  Core Values
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CORE_VALUES.map((v, i) => (
                    <div key={v.title} className="p-4 border border-ink-150 rounded-[4px]">
                      <div className="font-mono text-[11px] text-ink-400 mb-1">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div className="font-display text-[14px] font-semibold text-ink-950">
                        {v.title}
                      </div>
                      <p className="mt-1 text-[13px] text-ink-600 leading-relaxed">
                        {v.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-[17px] font-semibold text-ink-950 mb-3">
                  Why RACKROOT
                </h3>
                <div className="divide-y divide-ink-100 border border-ink-150 rounded-[4px]">
                  {WHY_RACKROOT.map((item) => (
                    <div key={item.index} className="p-4 flex gap-4">
                      <span className="font-mono text-[12px] text-brand-600 pt-0.5 shrink-0">
                        {item.index}
                      </span>
                      <div>
                        <div className="font-display text-[14.5px] font-semibold text-ink-950">
                          {item.title}
                        </div>
                        <p className="text-[13.5px] text-ink-600 mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* INDUSTRIES DETAIL */}
          {topic.kind === 'industries' && (
            <>
              <div className="flex flex-wrap gap-1.5 p-1 bg-ink-50 border border-ink-150 rounded-[4px] w-fit">
                {(['All', 'Regulated', 'Operations', 'Enterprise'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setIndustryFilter(f)}
                    className={`px-3 py-1.5 text-[12.5px] font-medium rounded-[2px] cursor-pointer ${
                      industryFilter === f
                        ? 'bg-white text-ink-950 fluent-shadow-xs'
                        : 'text-ink-600 hover:text-ink-950'
                    }`}
                  >
                    {f === 'All' ? 'All sectors' : f}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredIndustries.map((sector) => (
                  <div key={sector.name} className="p-5 border border-ink-150 rounded-[4px]">
                    <div className="text-[11.5px] text-ink-500 mb-1">
                      {sector.domain} · Industry focus
                    </div>
                    <h3 className="font-display text-[15px] font-semibold text-ink-950">
                      {sector.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-ink-600">
                      {sector.focus}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-ink-150 space-y-3">
                <h3 className="font-display text-[17px] font-semibold text-ink-950">
                  How Our Partner Model Works
                </h3>
                <p className="text-[13.5px] text-ink-600 leading-relaxed">
                  No single vendor solves every problem. We coordinate trusted specialists alongside
                  our engineering team so you always have one clear point of accountability.
                </p>
                <FluentDataTable
                  keyHeading="Role"
                  valueHeading="Contribution"
                  rows={ECOSYSTEM_ROLES.map((e) => ({ label: e.role, value: e.responsibility }))}
                />
              </div>
            </>
          )}

          {/* DELIVERY PROCESS DETAIL */}
          {topic.kind === 'delivery' && (
            <>
              <p className="text-[15px] leading-[1.65] text-ink-700">
                Every engagement follows a clear, repeatable path—so business leaders know what is
                happening and technical teams know how it is being built.
              </p>

              <div className="flex flex-wrap gap-1.5 border-b border-ink-150 pb-3">
                {DELIVERY_STAGES.map((st, idx) => (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`px-3 py-1.5 text-[12.5px] font-medium rounded-[2px] cursor-pointer ${
                      stageIndex === idx
                        ? 'bg-brand-600 text-white'
                        : 'bg-ink-50 text-ink-700 hover:bg-ink-100'
                    }`}
                  >
                    {st.step}. {st.title}
                  </button>
                ))}
              </div>

              <div className="p-6 bg-ink-50 border border-ink-150 rounded-[4px]">
                <div className="font-mono text-[12px] text-brand-600 mb-2">
                  Stage {DELIVERY_STAGES[stageIndex].step} of 07
                </div>
                <h3 className="font-display text-[24px] font-semibold text-ink-950">
                  {DELIVERY_STAGES[stageIndex].title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-700">
                  {DELIVERY_STAGES[stageIndex].summary}
                </p>
                <div className="mt-5 pt-4 border-t border-ink-150">
                  <div className="text-[12px] font-semibold text-ink-500 mb-1">
                    Key activities
                  </div>
                  <p className="text-[14px] text-ink-900">
                    {DELIVERY_STAGES[stageIndex].activities}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <h3 className="font-display text-[16px] font-semibold text-ink-950 mb-3">
                  All seven stages at a glance
                </h3>
                <FluentDataTable
                  keyHeading="Stage"
                  valueHeading="Objective"
                  rows={DELIVERY_STAGES.map((s) => ({
                    label: `${s.step} · ${s.title}`,
                    value: s.summary,
                  }))}
                />
              </div>
            </>
          )}

          {/* GOVERNANCE & STANDARDS DETAIL */}
          {topic.kind === 'governance' && (
            <>
              <div className="space-y-3">
                <h3 className="font-display text-[17px] font-semibold text-ink-950">
                  Quality Principles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {QUALITY_PRINCIPLES.map((q) => (
                    <div key={q.title} className="p-4 border border-ink-150 rounded-[4px]">
                      <div className="font-display text-[14px] font-semibold text-ink-950">
                        {q.title}
                      </div>
                      <p className="mt-1 text-[13px] text-ink-600 leading-relaxed">{q.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-ink-950 text-white rounded-[4px]">
                <div className="flex items-center gap-2 text-[12px] font-medium text-teal-400 mb-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Security &amp; Privacy Mindset</span>
                </div>
                <p className="text-[14px] leading-[1.65] text-ink-200">
                  Security is woven through every engagement: least-privilege access, secure
                  defaults, encryption where appropriate, clear asset visibility, backups and
                  practical recovery planning—scaled thoughtfully to the needs of your work.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[17px] font-semibold text-ink-950">
                  Responsible Technology &amp; Care
                </h3>
                <FluentDataTable
                  keyHeading="Commitment"
                  valueHeading="How we approach it"
                  rows={RESPONSIBLE_TECH_COMMITMENTS.map((c) => ({
                    label: c.title,
                    value: c.detail,
                  }))}
                />
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-[17px] font-semibold text-ink-950">
                  How We Share Project Stories
                </h3>
                <p className="text-[14px] text-ink-600 leading-relaxed">
                  We respect client confidentiality. Any reference or case study we publish is
                  verified and shared only with explicit client permission, structured clearly:
                </p>
                <FluentDataTable
                  keyHeading="Element"
                  valueHeading="Standard"
                  rows={CASE_STUDY_STANDARD}
                />
              </div>
            </>
          )}

          {/* STRATEGY, R&D & PARTNERSHIPS */}
          {topic.kind === 'strategy' && (
            <>
              <div className="flex flex-wrap gap-2 border-b border-ink-150 pb-px">
                {[
                  { id: 'growth' as const, label: 'Regional & Global' },
                  { id: 'innovation' as const, label: 'Innovation' },
                  { id: 'partnerships' as const, label: 'Strategic Partnerships' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setStrategyTab(t.id)}
                    className={`relative px-4 py-2.5 text-[13.5px] font-medium cursor-pointer ${
                      strategyTab === t.id ? 'text-brand-600' : 'text-ink-600 hover:text-ink-950'
                    }`}
                  >
                    {t.label}
                    {strategyTab === t.id && (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-brand-600" />
                    )}
                  </button>
                ))}
              </div>

              {strategyTab === 'growth' && (
                <div className="space-y-5">
                  <p className="text-[15px] leading-[1.65] text-ink-700">
                    Growth is capability-led—focusing on service quality, local understanding and
                    long-term client support before rapid expansion.
                  </p>
                  <div className="space-y-3">
                    {GROWTH_PHASES.map((g) => (
                      <div key={g.phase} className="p-5 bg-ink-50 border border-ink-150 rounded-[4px]">
                        <div className="font-mono text-[11.5px] text-brand-600 mb-1">
                          {g.phase} · {g.horizon}
                        </div>
                        <div className="font-display text-[17px] font-semibold text-ink-950">
                          {g.region}
                        </div>
                        <p className="mt-1.5 text-[14px] text-ink-600 leading-relaxed">
                          {g.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {strategyTab === 'innovation' && (
                <div className="space-y-5">
                  <p className="text-[15px] leading-[1.65] text-ink-700">
                    Beyond service delivery, we explore practical tools and connected systems shaped
                    by real challenges across African and global markets.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {INNOVATION_AREAS.map((area) => (
                      <div key={area.title} className="p-5 border border-ink-150 rounded-[4px]">
                        <div className="font-display text-[15px] font-semibold text-ink-950">
                          {area.title}
                        </div>
                        <p className="mt-1.5 text-[13.5px] text-ink-600 leading-relaxed">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {strategyTab === 'partnerships' && (
                <div className="space-y-5">
                  <p className="text-[15px] leading-[1.65] text-ink-700">
                    Strong partnerships combine complementary strengths under clear standards,
                    shared accountability and respect for client interests.
                  </p>
                  <FluentDataTable
                    keyHeading="Partnership area"
                    valueHeading="Focus"
                    rows={PARTNERSHIP_TYPES.map((p) => ({ label: p.title, value: p.detail }))}
                  />
                  <FluentButton
                    variant="primary"
                    iconRight="arrow"
                    onClick={() => onSwitchTopic({ kind: 'contact', topic: 'Strategic Partnership' })}
                  >
                    Discuss a partnership
                  </FluentButton>
                </div>
              )}
            </>
          )}

          {/* CONTACT & ENQUIRY */}
          {topic.kind === 'contact' && (
            <>
              {submitted ? (
                <div className="p-6 bg-success-50 border border-success-600/20 rounded-[4px] space-y-4">
                  <div className="flex items-center gap-3 text-success-600">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-[20px] font-semibold text-ink-950">
                      Thank you, {name.trim()}.
                    </h3>
                  </div>
                  <p className="text-[14.5px] leading-[1.65] text-ink-700">
                    Your message about <span className="font-semibold">{contactTopic}</span> is
                    ready. We treat every conversation with care and confidentiality.
                  </p>
                  <FluentButton
                    variant="secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setOrganisation('');
                      setEmail('');
                      setMessage('');
                    }}
                  >
                    Send another message
                  </FluentButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-[14.5px] text-ink-600 leading-relaxed">
                    Tell us what you are building, modernising or exploring—we will be glad to
                    start a conversation.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FluentInput
                      id="drawer-name"
                      label="Full name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      error={errors.name}
                      placeholder="Your name"
                    />
                    <FluentInput
                      id="drawer-org"
                      label="Organisation"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Company or institution"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FluentInput
                      id="drawer-email"
                      type="email"
                      label="Work email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      error={errors.email}
                      placeholder="name@organisation.com"
                    />
                    <FluentSelect
                      id="drawer-topic"
                      label="Topic"
                      value={contactTopic}
                      onChange={(e) => setContactTopic(e.target.value)}
                      options={CONTACT_TOPICS}
                    />
                  </div>
                  <FluentTextarea
                    id="drawer-message"
                    label="How can we help?"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                    }}
                    error={errors.message}
                    placeholder="Briefly describe your goals, timeline or partnership idea..."
                  />
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <FluentButton type="submit" variant="primary" size="lg" iconRight="arrow">
                      Send message
                    </FluentButton>
                    <span className="text-[12.5px] text-ink-500">
                      Your message is kept strictly confidential.
                    </span>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
