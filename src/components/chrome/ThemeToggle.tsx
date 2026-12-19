import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { applyTheme, getIsDark, getStoredTheme, setThemePreference } from '@/lib/theme';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(() => getIsDark());
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsDark(getIsDark());
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches);
        setIsDark(event.matches);
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const handleToggle = () => {
    const next = !isDark;
    const rect = buttonRef.current?.getBoundingClientRect();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined;
    setThemePreference(next, origin);
    setIsDark(next);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className="grid size-10 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-sunken"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      onClick={handleToggle}
    >
      <Icon name="moon" className="size-[1.15rem] dark:hidden" />
      <Icon name="sun" className="hidden size-[1.15rem] dark:inline-grid" />
    </button>
  );
}
