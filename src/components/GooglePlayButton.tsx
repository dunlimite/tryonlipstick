import { siteConfig } from '../config/site';

interface GooglePlayButtonProps {
  variant?: 'primary' | 'light';
  size?: 'md' | 'lg';
  className?: string;
  label?: string;
}

export function GooglePlayButton({
  variant = 'primary',
  size = 'md',
  className = '',
  label = 'Get it on Google Play',
}: GooglePlayButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-3 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B224B] focus-visible:ring-offset-2 whitespace-nowrap shrink-0';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#3B1224] text-white hover:bg-[#541A34] shadow-sm hover:-translate-y-0.5'
      : 'bg-white text-[#2E0E1C] hover:bg-[#FAF1F4] shadow-sm hover:-translate-y-0.5';

  const sizeStyles = size === 'lg' ? 'px-6 py-3.5 text-sm min-h-[48px]' : 'px-5 py-2.5 text-sm min-h-[44px]';

  return (
    <a
      href={siteConfig.googlePlayUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Tyron Lipstick on Google Play"
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M3.61 1.814L13.793 12 3.61 22.186a1.83 1.83 0 01-.41-1.175V2.989c0-.44.15-.855.41-1.175z" fill="#4FC3F7" />
        <path d="M17.204 8.59L13.793 12l3.411 3.41 3.854-2.184c.742-.42.742-1.48 0-1.901L17.204 8.59z" fill="#FFD54F" />
        <path d="M3.61 22.186L13.793 12l3.411 3.41-12.162 6.89c-.465.264-.987.213-1.432-.114z" fill="#FF7043" />
        <path d="M3.61 1.814c.445-.327.967-.378 1.432-.114l12.162 6.89L13.793 12 3.61 1.814z" fill="#66BB6A" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
