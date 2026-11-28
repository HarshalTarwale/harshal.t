import type { CSSProperties, ReactNode } from 'react';

// The signature .btn (hero.css): label split into letters for the roll-up hover, two arrows that swap.
// The design split the label in app.js; here it's rendered directly so there's no flash of unsplit text.

const ARROWS = {
  diag: 'M7 17 17 7M8 7h9v9',
  right: 'M5 12h14m-6-6 6 6-6 6',
} as const;

type Props = {
  label: string;
  className?: string;
  icon?: keyof typeof ARROWS;
  /** Rendered before the label (e.g. the header's glass layer). */
  before?: ReactNode;
  /** Rendered between label and arrow (e.g. the "11" count). */
  after?: ReactNode;
} & ({ href: string; external?: boolean; type?: never } | { href?: never; external?: never; type: 'submit' | 'button' });

export function Btn({ label, className = '', icon = 'diag', before, after, ...rest }: Props) {
  const content = (
    <>
      {before}
      <span className="btn-text" aria-hidden="true">
        {[...label].map((ch, i) => (
          <span key={i} className="c" style={{ '--i': i } as CSSProperties}>
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </span>
      {after}
      <span className="btn-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d={ARROWS[icon]} /></svg>
        <svg viewBox="0 0 24 24"><path d={ARROWS[icon]} /></svg>
      </span>
    </>
  );
  const cls = `btn ${className}`.trim();

  if (rest.type) {
    return <button type={rest.type} className={cls} aria-label={label}>{content}</button>;
  }
  return (
    <a
      className={cls}
      href={rest.href}
      aria-label={label}
      {...(rest.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  );
}
