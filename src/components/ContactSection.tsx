import { useState, useEffect } from 'react';
import { CheckCircle2, FileText } from 'lucide-react';
import {
  Container,
  FluentButton,
  FluentDataTable,
  FluentInput,
  FluentSelect,
  FluentSurface,
  FluentTextarea,
  SectionHeader,
} from '../design-system/components';
import { CORPORATE_DISCLOSURES, PDF_PROFILE_URL } from '../data/rackroot';

interface ContactSectionProps {
  preselectedTopic?: string;
}

const TOPIC_OPTIONS = [
  { value: 'IT & Digital Infrastructure', label: 'IT & Digital Infrastructure' },
  { value: 'Cloud & Platform Engineering', label: 'Cloud & Platform Engineering' },
  { value: 'Cybersecurity & Digital Trust', label: 'Cybersecurity & Digital Trust' },
  { value: 'IoT & Intelligent Systems', label: 'IoT & Intelligent Systems' },
  { value: 'Strategic Partnership', label: 'Strategic Partnership' },
  { value: 'General Enquiry', label: 'General Corporate Enquiry' },
];

export function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(preselectedTopic || 'IT & Digital Infrastructure');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setTopic(preselectedTopic);
      setSubmitted(false);
    }
  }, [preselectedTopic]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim()) {
      next.email = 'Please enter a corporate email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address (for example, name@company.com).';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief summary of at least 15 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setOrganisation('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="bg-white border-b border-ink-100">
      <Container className="py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column — Corporate Information */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeader
              index="17"
              eyebrow="Contact & Corporate Information"
              title="Let’s build what’s next."
              description="We welcome conversations with organisations exploring technology modernisation, cloud adoption, cybersecurity improvement, connected systems and strategic technology partnerships."
            />

            <FluentDataTable
              keyHeading="Corporate detail"
              valueHeading="Current status"
              rows={CORPORATE_DISCLOSURES}
            />

            <a
              href={PDF_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-[6px] border border-ink-150 bg-ink-50 p-5 hover:border-brand-600/40 hover:bg-brand-50/40 transition-colors duration-150"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-[4px] bg-white border border-ink-150 flex items-center justify-center text-brand-600 shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[14px] font-semibold text-ink-900 truncate">
                    RACKROOT Company Profile (PDF)
                  </div>
                  <div className="text-[12.5px] text-ink-500">
                    12-page official corporate profile document
                  </div>
                </div>
              </div>
              <span className="text-[13px] font-medium text-brand-600 whitespace-nowrap shrink-0">
                Open PDF
              </span>
            </a>
          </div>

          {/* Right Column — Validated Enterprise Enquiry Form */}
          <div className="lg:col-span-7">
            <FluentSurface variant="flat" className="p-8 sm:p-10">
              {submitted ? (
                <div className="py-8 flex flex-col items-start gap-4">
                  <div className="w-12 h-12 rounded-[6px] bg-success-50 text-success-600 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[24px] font-semibold text-ink-950">
                    Enquiry prepared for {name.trim()}.
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-ink-600 max-w-[54ch]">
                    Thank you for reaching out regarding{' '}
                    <span className="font-medium text-ink-900">{topic}</span>. Your message draft
                    has been validated on this page. Note that because this site runs as a static
                    corporate showcase without a connected mail server, please send final formal
                    correspondence once RACKROOT publishes its confirmed official email channel.
                  </p>
                  <div className="mt-2 pt-5 border-t border-ink-100 w-full flex flex-wrap gap-3">
                    <FluentButton variant="secondary" onClick={handleReset}>
                      Prepare another enquiry
                    </FluentButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-5 border-b border-ink-100">
                    <h3 className="font-display text-[20px] font-semibold text-ink-950">
                      Share your challenge or partnership proposal
                    </h3>
                    <p className="mt-1 text-[14px] text-ink-500">
                      Outline your operating context, target timeline or area of collaboration.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FluentInput
                      id="contact-name"
                      label="Full name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                      }}
                      error={errors.name}
                      required
                    />
                    <FluentInput
                      id="contact-org"
                      label="Organisation"
                      placeholder="Company or institution"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FluentInput
                      id="contact-email"
                      type="email"
                      label="Work email"
                      placeholder="name@organisation.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                      error={errors.email}
                      required
                    />
                    <FluentSelect
                      id="contact-topic"
                      label="Area of interest"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      options={TOPIC_OPTIONS}
                    />
                  </div>

                  <FluentTextarea
                    id="contact-message"
                    label="Project or partnership overview"
                    placeholder="Briefly describe your infrastructure, cloud, cybersecurity, IoT or partnership goals..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                    }}
                    error={errors.message}
                    required
                  />

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <FluentButton type="submit" variant="primary" size="lg" iconRight="arrow">
                      Submit enquiry
                    </FluentButton>
                    <span className="text-[12px] text-ink-500">
                      Handled in line with our confidentiality &amp; privacy principles.
                    </span>
                  </div>
                </form>
              )}
            </FluentSurface>
          </div>
        </div>
      </Container>
    </section>
  );
}
