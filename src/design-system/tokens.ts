/**
 * RACKROOT Enterprise Design System — Fluent 2 Token Registry
 * Single source of truth for colors, typography, spacing, elevation, and motion.
 */

export interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  role: string;
  contrastNote: string;
}

export const BRAND_COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Brand 950',
    variable: '--color-brand-950',
    hex: '#081533',
    role: 'Deep institutional indigo surface',
    contrastNote: 'AAA with white',
  },
  {
    name: 'Brand 800',
    variable: '--color-brand-800',
    hex: '#113182',
    role: 'Pressed primary actions & deep accents',
    contrastNote: 'AAA with white',
  },
  {
    name: 'Brand 600',
    variable: '--color-brand-600',
    hex: '#1848D8',
    role: 'Primary action, active focus ring, key emphasis',
    contrastNote: '7.1:1 on white',
  },
  {
    name: 'Brand 500',
    variable: '--color-brand-500',
    hex: '#2162EC',
    role: 'Interactive hover & highlight strokes',
    contrastNote: '4.9:1 on white',
  },
  {
    name: 'Brand 50',
    variable: '--color-brand-50',
    hex: '#EFF4FF',
    role: 'Subtle tinted selection surface',
    contrastNote: 'Base for Brand 800',
  },
  {
    name: 'Teal 600',
    variable: '--color-teal-600',
    hex: '#0891B2',
    role: 'Accessible secondary signal on light surfaces',
    contrastNote: '3.7:1 large / icon',
  },
  {
    name: 'Teal 500',
    variable: '--color-teal-500',
    hex: '#08A8D0',
    role: 'RACKROOT monogram & cover cyan highlight',
    contrastNote: '6.8:1 on Obsidian',
  },
  {
    name: 'Teal 50',
    variable: '--color-teal-50',
    hex: '#EDFBFD',
    role: 'Quiet cyan tint for architectural callouts',
    contrastNote: 'Base for Ink 900',
  },
];

export const NEUTRAL_COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Obsidian 950',
    variable: '--color-ink-950',
    hex: '#0B1219',
    role: 'Hero canvas, footer anchor, PDF cover ground',
    contrastNote: '18.6:1 with white',
  },
  {
    name: 'Ink 900',
    variable: '--color-ink-900',
    hex: '#0F1722',
    role: 'Primary headings & high-contrast body text',
    contrastNote: '17.8:1 on white',
  },
  {
    name: 'Ink 700',
    variable: '--color-ink-700',
    hex: '#2B394D',
    role: 'Strong subheadings & table keys',
    contrastNote: '11.4:1 on white',
  },
  {
    name: 'Ink 600',
    variable: '--color-ink-600',
    hex: '#425166',
    role: 'Default enterprise body copy',
    contrastNote: '7.9:1 on white',
  },
  {
    name: 'Ink 500',
    variable: '--color-ink-500',
    hex: '#5B6B80',
    role: 'Captions, metadata & secondary labels',
    contrastNote: '5.4:1 on white',
  },
  {
    name: 'Ink 200',
    variable: '--color-ink-200',
    hex: '#CBD4E0',
    role: 'Strong input & control borders',
    contrastNote: 'Control outline',
  },
  {
    name: 'Ink 100',
    variable: '--color-ink-100',
    hex: '#E9EDF2',
    role: 'Hairline dividers & structural frames',
    contrastNote: 'Surface rule',
  },
  {
    name: 'Ink 50',
    variable: '--color-ink-50',
    hex: '#F6F8FA',
    role: 'Alternate band & subtle Fluent layer',
    contrastNote: 'Canvas tint',
  },
];

export const SEMANTIC_COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Success',
    variable: '--color-success-600',
    hex: '#0E7044',
    role: 'Validated form submissions & confirmations',
    contrastNote: '6.1:1 on white',
  },
  {
    name: 'Warning',
    variable: '--color-warning-600',
    hex: '#9E5E00',
    role: 'Governance notes & profile disclaimers',
    contrastNote: '5.2:1 on white',
  },
  {
    name: 'Danger',
    variable: '--color-danger-600',
    hex: '#B4232C',
    role: 'Field validation errors & destructive actions',
    contrastNote: '6.2:1 on white',
  },
];

export interface TypeSpec {
  level: string;
  family: string;
  size: string;
  weight: string;
  lineHeight: string;
  tracking: string;
  usage: string;
  sample: string;
}

export const TYPOGRAPHY_SCALE: TypeSpec[] = [
  {
    level: 'Display Hero',
    family: 'Plus Jakarta Sans',
    size: 'clamp(2.5rem, 4.2vw, 3.75rem)',
    weight: '600',
    lineHeight: '1.08',
    tracking: '-0.028em',
    usage: 'Primary hero statement (max 2–3 lines)',
    sample: 'Intelligence in Every Connection.',
  },
  {
    level: 'Page Title / H2',
    family: 'Plus Jakarta Sans',
    size: 'clamp(1.75rem, 2.8vw, 2.375rem)',
    weight: '600',
    lineHeight: '1.16',
    tracking: '-0.02em',
    usage: 'Section anchors and major bands',
    sample: 'Four connected service pillars built to work as one.',
  },
  {
    level: 'Subtitle / H3',
    family: 'Plus Jakarta Sans',
    size: '1.25rem (20px)',
    weight: '600',
    lineHeight: '1.3',
    tracking: '-0.012em',
    usage: 'Service pillar headers and major panels',
    sample: 'Cloud & Platform Engineering',
  },
  {
    level: 'Body Large',
    family: 'Public Sans',
    size: '1.0625rem (17px)',
    weight: '400',
    lineHeight: '1.6',
    tracking: '0em',
    usage: 'Lead statements and executive summaries',
    sample: 'An African-born, globally minded technology institution engineering intelligent infrastructure, secure digital ecosystems, and connected systems.',
  },
  {
    level: 'Body Standard',
    family: 'Public Sans',
    size: '0.9375rem (15px)',
    weight: '400',
    lineHeight: '1.6',
    tracking: '0em',
    usage: 'Core corporate prose (65–72ch measure)',
    sample: 'Infrastructure, applications, data, devices, and people cannot be treated as isolated concerns.',
  },
  {
    level: 'Caption / Data',
    family: 'IBM Plex Mono',
    size: '0.75rem (12px)',
    weight: '500',
    lineHeight: '1.4',
    tracking: '0.02em',
    usage: 'Tabular indices, token values, and section numbers',
    sample: '01 · 02 · 03 · #1848D8 · #08A8D0',
  },
];

export const SPACING_TOKENS = [
  { token: 'space-1', value: '4px', rem: '0.25rem', use: 'Micro icon-to-label gaps' },
  { token: 'space-2', value: '8px', rem: '0.5rem', use: 'Compact inline controls & form hints' },
  { token: 'space-3', value: '12px', rem: '0.75rem', use: 'Tight stack & button row rhythm' },
  { token: 'space-4', value: '16px', rem: '1rem', use: 'Default control padding & list spacing' },
  { token: 'space-6', value: '24px', rem: '1.5rem', use: 'Standard card inner padding' },
  { token: 'space-8', value: '32px', rem: '2rem', use: 'Column gutters & panel separation' },
  { token: 'space-16', value: '64px', rem: '4rem', use: 'Compact section vertical rhythm' },
  { token: 'space-24', value: '96px', rem: '6rem', use: 'Enterprise desktop section band padding' },
];

export const ELEVATION_TOKENS = [
  {
    name: 'Flat / Ground',
    className: 'border border-ink-100 bg-white',
    spec: '1px solid #E9EDF2, zero shadow',
    use: 'Default Fluent 2 content containers, tables, and structured bands',
  },
  {
    name: 'Elevation 2 (Subtle)',
    className: 'fluent-shadow-xs bg-white',
    spec: '0 1px 2px rgba(11,18,25,0.04)',
    use: 'Interactive tiles, segmented controls, and rest-state cards',
  },
  {
    name: 'Elevation 4 (Raised)',
    className: 'fluent-shadow-sm bg-white',
    spec: '0 2px 6px rgba(11,18,25,0.05)',
    use: 'Hovered interactive cards and active navigation surfaces',
  },
  {
    name: 'Elevation 8 (Overlay)',
    className: 'fluent-shadow-md bg-white',
    spec: '0 8px 24px rgba(11,18,25,0.08)',
    use: 'Drawers, dropdown menus, and contextual dialogs',
  },
];

export const MOTION_TOKENS = {
  curve: 'cubic-bezier(0.16, 1, 0.3, 1)',
  fast: '140ms',
  standard: '200ms',
  panel: '280ms',
};
