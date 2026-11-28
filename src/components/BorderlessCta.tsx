import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export type CtaTone = 'primer' | 'pvc' | 'light' | 'charcoal';

interface BorderlessCtaProps {
  children: ReactNode;
  tone?: CtaTone;
  to?: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function BorderlessCta({
  children,
  tone = 'primer',
  to,
  href,
  external = false,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
}: BorderlessCtaProps) {
  const toneClass = `ob-cta ob-cta--${tone} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      <span className="ob-cta-arrow" aria-hidden="true">
        <ArrowRight className="w-4 h-4 stroke-[2.25]" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={toneClass} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={toneClass}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${toneClass} disabled:opacity-40 disabled:cursor-not-allowed`}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
