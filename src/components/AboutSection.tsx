import {
  Container,
  FluentDataTable,
  FluentSurface,
  SectionHeader,
} from '../design-system/components';
import {
  COMPANY_AT_A_GLANCE,
  CORE_VALUES,
  VISION_AND_MISSION,
  WHY_RACKROOT,
} from '../data/rackroot';

export function AboutSection() {
  return (
    <section id="about" className="bg-white border-b border-ink-100">
      {/* 01 & 02 — About RACKROOT + Company at a Glance */}
      <Container className="py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              index="01"
              eyebrow="About RACKROOT"
              title="An African-born, globally minded technology institution."
            />

            <div className="space-y-4 text-[15.5px] leading-[1.7] text-ink-600 max-w-[62ch]">
              <p>
                RACKROOT is an emerging technology solutions company being built in Kenya with an
                Africa-wide outlook and a global standard of ambition. We bring together expertise
                across information technology, cloud engineering, cybersecurity and the Internet of
                Things (IoT) to help organisations build, operate and protect the digital systems on
                which modern work depends.
              </p>
              <p>
                Our approach is founded on a simple principle: technology should work as one
                connected system. Infrastructure, applications, data, devices and people cannot be
                treated as isolated concerns. RACKROOT approaches them as parts of a wider digital
                environment—designed to work together, remain resilient and support the
                organisation’s objectives.
              </p>
              <p>
                We aim to serve organisations at different stages of digital maturity, from
                businesses modernising essential IT environments to institutions developing
                cloud-first platforms, strengthening cyber resilience or connecting physical
                operations through intelligent devices.
              </p>
              <p className="text-ink-900 font-medium">
                One unified brand across services, solutions and future products—giving clients a
                single technology partner and a coherent platform for growth.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-[13px] font-medium">
                <span className="font-mono tabular-nums text-ink-400">02</span>
                <span className="text-ink-200" aria-hidden="true">·</span>
                <span className="text-ink-900">Company at a Glance</span>
              </div>
              <span className="text-[12px] text-ink-500">Corporate Profile Summary</span>
            </div>
            <FluentDataTable
              keyHeading="Profile area"
              valueHeading="RACKROOT"
              rows={COMPANY_AT_A_GLANCE}
            />
            <p className="mt-3 text-[12px] leading-relaxed text-ink-500">
              Profile note: Formal registered legal name, registration number, physical address,
              directors, tax details and official contact channels are published upon confirmation.
            </p>
          </div>
        </div>
      </Container>

      {/* 03 — Vision, Mission & Values */}
      <div className="bg-ink-50 border-y border-ink-100">
        <Container className="py-20 lg:py-24">
          <SectionHeader
            index="03"
            eyebrow="Vision, Mission & Values"
            title="Clear principles built for long-term institutional trust."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <FluentSurface variant="flat" className="p-8">
              <div className="text-[13px] font-medium text-brand-600 mb-3">Our Vision</div>
              <p className="font-display text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-ink-900">
                {VISION_AND_MISSION.vision}
              </p>
            </FluentSurface>

            <FluentSurface variant="flat" className="p-8">
              <div className="text-[13px] font-medium text-teal-700 mb-3">Our Mission</div>
              <p className="font-display text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-ink-900">
                {VISION_AND_MISSION.mission}
              </p>
            </FluentSurface>
          </div>

          <div className="mt-12">
            <h3 className="text-[14px] font-semibold text-ink-900 mb-6">Core Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink-150 bg-white">
              {CORE_VALUES.map((val, idx) => (
                <div
                  key={val.title}
                  className="p-6 border-r border-b border-ink-150 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="font-mono text-[11px] tabular-nums text-ink-400 mb-2">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h4 className="font-display text-[15px] font-semibold text-ink-900 leading-snug">
                      {val.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-600">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* 04 — Why RACKROOT */}
      <Container className="py-20 lg:py-24">
        <SectionHeader
          index="04"
          eyebrow="Why RACKROOT"
          title="Systems designed to fit together—and evolve without unnecessary complexity."
          description="Clients need more than disconnected technology products. RACKROOT is built around end-to-end accountability across architecture, security, integration and lifecycle support."
          align="split"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {WHY_RACKROOT.map((item) => (
            <div key={item.index} className="pt-5 border-t border-ink-200">
              <div className="font-mono text-[12px] tabular-nums text-brand-600 mb-2">
                {item.index}
              </div>
              <h3 className="font-display text-[17px] font-semibold text-ink-900 leading-snug">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-ink-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 pt-6 border-t border-ink-100 text-[12.5px] leading-relaxed text-ink-500 max-w-[78ch]">
          Profile note: These are RACKROOT’s intended differentiators and operating principles, to
          be supported by delivery evidence, case studies and measurable service standards as the
          company establishes its track record.
        </p>
      </Container>
    </section>
  );
}
