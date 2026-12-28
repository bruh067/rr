import { useState } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import {
  BrandMark,
  Container,
  FluentButton,
  FluentDataTable,
  FluentInput,
  FluentSelect,
  FluentSurface,
  SectionHeader,
} from '../design-system/components';
import {
  BRAND_COLOR_TOKENS,
  ELEVATION_TOKENS,
  MOTION_TOKENS,
  NEUTRAL_COLOR_TOKENS,
  SEMANTIC_COLOR_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_SCALE,
  type ColorToken,
} from '../design-system/tokens';

interface DesignSystemViewProps {
  onBackToSite: () => void;
}

function ColorSwatchCard({ token }: { token: ColorToken }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(token.hex).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group text-left rounded-[6px] border border-ink-150 bg-white overflow-hidden transition-colors duration-150 hover:border-brand-600/50 cursor-pointer flex flex-col"
      title={`Copy ${token.hex}`}
    >
      <div
        className="h-20 w-full border-b border-ink-100"
        style={{ backgroundColor: token.hex }}
      />
      <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[14px] font-semibold text-ink-900">
              {token.name}
            </span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-success-600 shrink-0" aria-hidden="true" />
            ) : (
              <Copy
                className="w-3.5 h-3.5 text-ink-300 group-hover:text-brand-600 shrink-0 transition-colors"
                aria-hidden="true"
              />
            )}
          </div>
          <div className="font-mono text-[12px] tabular-nums text-ink-600 mt-0.5">
            {copied ? 'Copied' : token.hex}
          </div>
        </div>
        <div className="pt-2 border-t border-ink-100 text-[12px] leading-snug text-ink-500">
          {token.role}
          <span className="block font-mono text-[11px] text-ink-400 mt-1">
            {token.contrastNote}
          </span>
        </div>
      </div>
    </button>
  );
}

export function DesignSystemView({ onBackToSite }: DesignSystemViewProps) {
  const [sampleName, setSampleName] = useState('');
  const [sampleScope, setSampleScope] = useState('cloud');

  return (
    <div className="bg-white">
      {/* Design System Header Banner */}
      <section className="bg-ink-950 text-white border-b border-white/10">
        <Container className="py-14 lg:py-20">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-300 hover:text-white transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to corporate website</span>
          </button>

          <div className="max-w-3xl">
            <div className="text-[13px] font-medium text-teal-400 mb-3">
              RACKROOT Enterprise Design System · Fluent 2 Standards
            </div>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
              Coherent visual grammar for institutional trust.
            </h1>
            <p className="mt-5 text-[16.5px] leading-[1.65] text-ink-300 max-w-[62ch]">
              Derived directly from RACKROOT’s cobalt-to-cyan identity mark and engineered on
              Microsoft Fluent 2 principles: hairline depth, disciplined 60-30-10 color balance,
              strict typographic hierarchy and WCAG AA contrast compliance.
            </p>
          </div>
        </Container>
      </section>

      {/* 01 — Brand Identity & Clear Space */}
      <Container className="py-16 lg:py-20 border-b border-ink-100">
        <SectionHeader
          index="01"
          eyebrow="Brand Identity"
          title="Logo lockup & surface pairing."
          description="The primary RACKROOT geometric monogram extracted directly from the corporate profile PDF, presented on approved light and obsidian grounds."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[6px] border border-ink-150 bg-white p-10 flex flex-col items-center justify-center gap-5 min-h-[220px]">
            <div className="flex items-center gap-4">
              <BrandMark size={52} />
              <span className="font-display text-[28px] font-bold tracking-[0.06em] text-ink-950">
                RACKROOT
              </span>
            </div>
            <div className="text-[12px] text-ink-500">
              Primary Light Ground · #FFFFFF · Minimum clear space 1× mark width
            </div>
          </div>

          <div className="rounded-[6px] border border-white/10 bg-ink-950 p-10 flex flex-col items-center justify-center gap-5 min-h-[220px]">
            <div className="flex items-center gap-4">
              <BrandMark size={52} />
              <span className="font-display text-[28px] font-bold tracking-[0.06em] text-white">
                RACKROOT
              </span>
            </div>
            <div className="text-[12px] text-ink-400">
              Primary Obsidian Ground · #0B1219 · Used for hero &amp; footer anchors
            </div>
          </div>
        </div>
      </Container>

      {/* 02 — Color Palette Tokens */}
      <div className="bg-ink-50 border-b border-ink-100">
        <Container className="py-16 lg:py-20">
          <SectionHeader
            index="02"
            eyebrow="Color System"
            title="60-30-10 enterprise color architecture."
            description="Click any swatch to copy its exact hex value. Neutrals maintain cool slate harmony below 5% saturation while brand accents concentrate on high-intent actions."
          />

          <div className="mt-12 space-y-12">
            <div>
              <h3 className="text-[14px] font-semibold text-ink-900 mb-4">
                Brand &amp; Secondary Signal
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {BRAND_COLOR_TOKENS.map((t) => (
                  <ColorSwatchCard key={t.variable} token={t} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-ink-900 mb-4">
                Enterprise Neutrals
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {NEUTRAL_COLOR_TOKENS.map((t) => (
                  <ColorSwatchCard key={t.variable} token={t} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-ink-900 mb-4">
                Semantic Feedback (Always paired with explicit text labels)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {SEMANTIC_COLOR_TOKENS.map((t) => (
                  <ColorSwatchCard key={t.variable} token={t} />
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* 03 — Typography Hierarchy */}
      <Container className="py-16 lg:py-20 border-b border-ink-100">
        <SectionHeader
          index="03"
          eyebrow="Typography Hierarchy"
          title="2+1 font architecture."
          description="Plus Jakarta Sans leads display authority, Public Sans carries long-form executive readability, and IBM Plex Mono locks tabular numbers and token identifiers."
        />

        <div className="mt-10 border border-ink-150 rounded-[6px] divide-y divide-ink-100 overflow-hidden bg-white">
          {TYPOGRAPHY_SCALE.map((spec) => (
            <div
              key={spec.level}
              className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4 space-y-1">
                <div className="font-display text-[15px] font-semibold text-ink-900">
                  {spec.level}
                </div>
                <div className="font-mono text-[11.5px] text-ink-500">
                  {spec.family} · {spec.weight} · {spec.size}
                </div>
                <div className="text-[12px] text-ink-400">
                  Line height {spec.lineHeight} · Tracking {spec.tracking}
                </div>
              </div>

              <div className="lg:col-span-8">
                <div
                  className={
                    spec.family === 'IBM Plex Mono'
                      ? 'font-mono text-[14px] tabular-nums text-brand-600'
                      : spec.family === 'Plus Jakarta Sans'
                        ? 'font-display font-semibold text-ink-950'
                        : 'font-sans text-ink-700'
                  }
                  style={{
                    fontSize:
                      spec.level === 'Display Hero'
                        ? 'clamp(1.9rem, 3vw, 2.75rem)'
                        : spec.level === 'Page Title / H2'
                          ? 'clamp(1.45rem, 2.2vw, 1.9rem)'
                          : spec.level === 'Subtitle / H3'
                            ? '1.25rem'
                            : spec.level === 'Body Large'
                              ? '1.0625rem'
                              : spec.level === 'Body Standard'
                                ? '0.9375rem'
                                : '0.8125rem',
                    lineHeight: spec.lineHeight,
                    letterSpacing: spec.tracking,
                  }}
                >
                  {spec.sample}
                </div>
                <div className="mt-2 text-[12px] text-ink-500">{spec.usage}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* 04 — Elevation, Spacing & Motion */}
      <div className="bg-ink-50 border-b border-ink-100">
        <Container className="py-16 lg:py-20">
          <SectionHeader
            index="04"
            eyebrow="Layout, Elevation & Motion"
            title="Disciplined Fluent depth and predictable spatial rhythm."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ELEVATION_TOKENS.map((el) => (
              <div key={el.name} className={`rounded-[6px] p-6 ${el.className}`}>
                <div className="font-display text-[14px] font-semibold text-ink-900">
                  {el.name}
                </div>
                <div className="font-mono text-[11px] text-ink-500 mt-1">{el.spec}</div>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-600">{el.use}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <FluentDataTable
                keyHeading="Spacing token"
                valueHeading="Scale & application"
                rows={SPACING_TOKENS.map((s) => ({
                  label: `${s.token} (${s.value} / ${s.rem})`,
                  value: s.use,
                }))}
              />
            </div>

            <FluentSurface variant="flat" className="lg:col-span-4 p-6 space-y-4">
              <h3 className="font-display text-[15px] font-semibold text-ink-900">
                Motion Specification
              </h3>
              <dl className="space-y-3 text-[13px]">
                <div className="flex justify-between gap-2 pb-2 border-b border-ink-100">
                  <dt className="text-ink-500">Easing curve</dt>
                  <dd className="font-mono text-[11.5px] text-ink-900">{MOTION_TOKENS.curve}</dd>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-ink-100">
                  <dt className="text-ink-500">Micro feedback</dt>
                  <dd className="font-mono tabular-nums text-ink-900">{MOTION_TOKENS.fast}</dd>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-ink-100">
                  <dt className="text-ink-500">Standard state</dt>
                  <dd className="font-mono tabular-nums text-ink-900">{MOTION_TOKENS.standard}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-500">Panel transition</dt>
                  <dd className="font-mono tabular-nums text-ink-900">{MOTION_TOKENS.panel}</dd>
                </div>
              </dl>
              <p className="text-[12px] text-ink-500 leading-relaxed">
                Compositor properties only (transform, opacity). Reduced-motion preference honored
                globally in stylesheet.
              </p>
            </FluentSurface>
          </div>
        </Container>
      </div>

      {/* 05 — Reusable UI Component Gallery */}
      <Container className="py-16 lg:py-20">
        <SectionHeader
          index="05"
          eyebrow="Component Library"
          title="Live enterprise UI primitives."
          description="Production React components used across every section of the RACKROOT website."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FluentSurface variant="flat" className="p-7 space-y-6">
            <div>
              <h3 className="font-display text-[15px] font-semibold text-ink-900 mb-1">
                Action Buttons (Light Surface)
              </h3>
              <p className="text-[13px] text-ink-500">4px enterprise radius · single-line labels</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <FluentButton variant="primary" iconRight="arrow">
                Primary Action
              </FluentButton>
              <FluentButton variant="secondary">Secondary</FluentButton>
              <FluentButton variant="subtle">Subtle Action</FluentButton>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-ink-100">
              <FluentButton variant="primary" size="sm">
                Small (36px)
              </FluentButton>
              <FluentButton variant="primary" size="md">
                Medium (40px)
              </FluentButton>
              <FluentButton variant="primary" size="lg">
                Large (48px)
              </FluentButton>
            </div>
          </FluentSurface>

          <FluentSurface variant="dark" className="p-7 space-y-6">
            <div>
              <h3 className="font-display text-[15px] font-semibold text-white mb-1">
                Action Buttons (Obsidian Surface)
              </h3>
              <p className="text-[13px] text-ink-400">High-contrast pairings for hero &amp; dark bands</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <FluentButton variant="primary" iconRight="arrow">
                Primary Action
              </FluentButton>
              <FluentButton variant="inverse">Inverse Solid</FluentButton>
              <FluentButton variant="inverse-outline">Inverse Outline</FluentButton>
            </div>
            <div className="pt-4 border-t border-white/10 text-[12.5px] text-ink-300">
              Focus rings render at 2px solid #1848D8 with 2px offset for keyboard navigation.
            </div>
          </FluentSurface>

          <FluentSurface variant="flat" className="p-7 lg:col-span-2">
            <h3 className="font-display text-[15px] font-semibold text-ink-900 mb-5">
              Form Controls &amp; Validation States
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <FluentInput
                id="ds-name"
                label="Organisation name"
                placeholder="e.g. East Africa Logistics Ltd"
                value={sampleName}
                onChange={(e) => setSampleName(e.target.value)}
              />
              <FluentSelect
                id="ds-scope"
                label="Primary discipline"
                value={sampleScope}
                onChange={(e) => setSampleScope(e.target.value)}
                options={[
                  { value: 'infra', label: 'IT & Digital Infrastructure' },
                  { value: 'cloud', label: 'Cloud & Platform Engineering' },
                  { value: 'cyber', label: 'Cybersecurity & Digital Trust' },
                  { value: 'iot', label: 'IoT & Intelligent Systems' },
                ]}
              />
              <FluentInput
                id="ds-err"
                label="Work email (Error state demo)"
                defaultValue="invalid-email"
                error="Enter a valid corporate email address."
              />
            </div>
          </FluentSurface>
        </div>
      </Container>
    </div>
  );
}
