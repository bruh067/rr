import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

/**
 * RACKROOT × Fluent 2 Reusable UI Component Primitives
 * Built with strict single-elevation depth, hairline framing, WCAG AA contrast,
 * and zero decorative pill clutter.
 */

export function BrandMark({
  size = 28,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/assets/rackroot-logo.png"
      alt="RACKROOT logo mark"
      width={size}
      height={Math.round(size * 1.055)}
      referrerPolicy="no-referrer"
      className={`object-contain shrink-0 select-none ${className}`}
      style={{ width: size, height: Math.round(size * 1.055) }}
    />
  );
}

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'inverse' | 'inverse-outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconRight?: 'arrow' | 'external' | 'none';
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = ButtonBaseProps &
  (
    | (React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
  );

const BUTTON_VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 border border-transparent',
  secondary:
    'bg-white text-ink-900 border border-ink-200 hover:bg-ink-50 hover:border-ink-300 active:bg-ink-100',
  subtle:
    'bg-transparent text-ink-700 border border-transparent hover:bg-ink-75 hover:text-ink-900',
  inverse:
    'bg-white text-ink-950 border border-transparent hover:bg-ink-100 active:bg-ink-150',
  'inverse-outline':
    'bg-transparent text-white border border-white/25 hover:border-white/55 hover:bg-white/[0.06]',
};

const BUTTON_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5',
  md: 'h-10 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-[15px] gap-2.5',
};

export function FluentButton(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    iconRight = 'none',
    className = '',
    children,
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center font-medium rounded-[4px]',
    'transition-[background-color,border-color,color,transform] duration-150',
    'whitespace-nowrap shrink-0 cursor-pointer select-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
    'disabled:opacity-50 disabled:pointer-events-none',
    BUTTON_VARIANT_STYLES[variant],
    BUTTON_SIZE_STYLES[size],
    className,
  ].join(' ');

  const icon =
    iconRight === 'arrow' ? (
      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
    ) : iconRight === 'external' ? (
      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    ) : null;

  if ('href' in rest && rest.href !== undefined) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={`group ${classes}`} {...anchorProps}>
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={`group ${classes}`} {...buttonProps}>
      <span>{children}</span>
      {icon}
    </button>
  );
}

export function Container({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  action,
  className = '',
}: {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'split';
  action?: React.ReactNode;
  className?: string;
}) {
  const isDark = tone === 'dark';
  const eyebrowClass = isDark ? 'text-teal-400' : 'text-brand-600';
  const titleClass = isDark ? 'text-white' : 'text-ink-900';
  const descClass = isDark ? 'text-ink-300' : 'text-ink-600';
  const indexClass = isDark ? 'text-ink-400' : 'text-ink-400';

  if (align === 'split') {
    return (
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end ${className}`}>
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2.5 text-[13px] font-medium mb-3">
            {index && (
              <>
                <span className={`font-mono tabular-nums ${indexClass}`}>{index}</span>
                <span className={isDark ? 'text-white/25' : 'text-ink-200'} aria-hidden="true">
                  ·
                </span>
              </>
            )}
            <span className={eyebrowClass}>{eyebrow}</span>
          </div>
          <h2
            className={`font-display text-[clamp(1.75rem,2.75vw,2.375rem)] font-semibold leading-[1.15] tracking-[-0.02em] ${titleClass}`}
          >
            {title}
          </h2>
        </div>
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
          {description && (
            <p className={`text-[15px] leading-[1.65] max-w-[50ch] lg:text-right ${descClass}`}>
              {description}
            </p>
          )}
          {action}
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-3xl ${className}`}>
      <div className="flex items-center gap-2.5 text-[13px] font-medium mb-3">
        {index && (
          <>
            <span className={`font-mono tabular-nums ${indexClass}`}>{index}</span>
            <span className={isDark ? 'text-white/25' : 'text-ink-200'} aria-hidden="true">
              ·
            </span>
          </>
        )}
        <span className={eyebrowClass}>{eyebrow}</span>
      </div>
      <h2
        className={`font-display text-[clamp(1.75rem,2.75vw,2.375rem)] font-semibold leading-[1.15] tracking-[-0.02em] ${titleClass}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[16px] leading-[1.65] max-w-[66ch] ${descClass}`}>{description}</p>
      )}
    </div>
  );
}

export function FluentSurface({
  children,
  variant = 'flat',
  className = '',
  interactive = false,
}: {
  children: React.ReactNode;
  variant?: 'flat' | 'tinted' | 'dark' | 'elevated';
  className?: string;
  interactive?: boolean;
}) {
  const styles = {
    flat: 'bg-white border border-ink-150',
    tinted: 'bg-ink-50 border border-ink-100',
    dark: 'bg-ink-900 border border-white/10 text-white',
    elevated: 'bg-white fluent-shadow-sm',
  }[variant];

  const hoverStyles = interactive
    ? variant === 'dark'
      ? 'transition-colors duration-150 hover:border-teal-400/50 hover:bg-[#131D2B]'
      : 'transition-colors duration-150 hover:border-brand-600/40'
    : '';

  return (
    <div className={`rounded-[6px] ${styles} ${hoverStyles} ${className}`}>{children}</div>
  );
}

export interface DataTableRow {
  label: string;
  value: string;
}

export function FluentDataTable({
  keyHeading,
  valueHeading,
  rows,
  tone = 'light',
  className = '',
}: {
  keyHeading: string;
  valueHeading: string;
  rows: DataTableRow[];
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`overflow-x-auto rounded-[6px] border ${
        isDark ? 'border-white/12 bg-ink-900' : 'border-ink-150 bg-white'
      } ${className}`}
    >
      <table className="w-full text-left border-collapse">
        <thead>
          <tr
            className={
              isDark
                ? 'bg-white/[0.04] border-b border-white/12 text-ink-300'
                : 'bg-ink-950 text-white'
            }
          >
            <th className="py-3.5 px-5 text-[13px] font-semibold w-[36%] min-w-[180px]">
              {keyHeading}
            </th>
            <th className="py-3.5 px-5 text-[13px] font-semibold">{valueHeading}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={row.label}
              className={`border-b last:border-b-0 ${
                isDark
                  ? 'border-white/10 hover:bg-white/[0.03]'
                  : `${idx % 2 === 1 ? 'bg-ink-50/70' : 'bg-white'} border-ink-100 hover:bg-brand-50/40`
              } transition-colors duration-150`}
            >
              <td
                className={`py-3.5 px-5 text-[14px] font-medium align-top ${
                  isDark ? 'text-white' : 'text-ink-900'
                }`}
              >
                {row.label}
              </td>
              <td
                className={`py-3.5 px-5 text-[14px] leading-[1.55] align-top ${
                  isDark ? 'text-ink-300' : 'text-ink-600'
                }`}
              >
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FluentInput({
  label,
  error,
  id,
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-ink-900">
        {label}
      </label>
      <input
        id={id}
        className={`h-11 px-3.5 rounded-[4px] bg-white border text-[14px] text-ink-900 placeholder:text-ink-400 transition-colors duration-150 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15 ${
          error ? 'border-danger-600' : 'border-ink-200 hover:border-ink-300'
        } ${className}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && (
        <span className="text-[12px] font-medium text-danger-600" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function FluentSelect({
  label,
  id,
  options,
  className = '',
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-ink-900">
        {label}
      </label>
      <select
        id={id}
        className={`h-11 px-3.5 rounded-[4px] bg-white border border-ink-200 hover:border-ink-300 text-[14px] text-ink-900 transition-colors duration-150 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15 ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FluentTextarea({
  label,
  error,
  id,
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium text-ink-900">
        {label}
      </label>
      <textarea
        id={id}
        className={`min-h-[120px] p-3.5 rounded-[4px] bg-white border text-[14px] text-ink-900 placeholder:text-ink-400 resize-y transition-colors duration-150 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15 ${
          error ? 'border-danger-600' : 'border-ink-200 hover:border-ink-300'
        } ${className}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && (
        <span className="text-[12px] font-medium text-danger-600" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
