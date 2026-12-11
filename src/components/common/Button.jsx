import { Link } from 'react-router-dom';
import { sanitizeUrl } from '../../utils/url';

const VARIANT_CLASSES = {
  primary:
    'bg-[#224229] text-white hover:bg-[#19321F] border border-[#224229] shadow-sm',
  secondary:
    'bg-white text-[#224229] hover:bg-[#F8F4E3] hover:border-[#FF6F61]/60 border border-[#224229]/30',
  cream:
    'bg-[#F8F4E3] text-[#224229] hover:bg-white border border-[#F8F4E3]',
  beige:
    'bg-[#F8F4E3] text-[#224229] hover:bg-white border border-[#F8F4E3]',
  outlineLight:
    'bg-transparent text-white hover:bg-white/10 hover:border-[#FF6F61] border border-white/40',
  ghost:
    'bg-transparent text-[#224229] hover:bg-[#224229]/8 border border-transparent',
};

const SIZE_CLASSES = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:px-6 sm:text-base',
  lg: 'min-h-[48px] px-6 py-3 text-base sm:px-7',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  external = false,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold text-center leading-snug sm:whitespace-nowrap transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none cursor-pointer';
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;
  const combinedClassName = `${baseClasses} ${variantClass} ${sizeClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    const safeHref = sanitizeUrl(href);
    if (!safeHref) return null;
    return (
      <a
        href={safeHref}
        className={combinedClassName}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
