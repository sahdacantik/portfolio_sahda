import { toggleTheme } from '../scripts/theme';

interface Props {
  className?: string;
}

// The icons switch through CSS, so the server-rendered markup is right for either theme.
export default function ThemeToggle({ className }: Props) {
  return (
    <button type="button" onClick={toggleTheme} aria-label="Toggle light and dark theme" className={className}>
      <svg className="size-4 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.800 9.800Z" />
      </svg>
      <svg className="hidden size-4 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
      </svg>
    </button>
  );
}
