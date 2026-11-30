import { useEffect, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { applyTheme, getIsDark, getStoredTheme, setThemePreference } from '@/lib/theme';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(() => getIsDark());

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
    setThemePreference(next);
    setIsDark(next);
  };

  return (
    <button
      type="button"
      className="grid size-10 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-sunken"
      aria-label="Dark mode"
      aria-pressed={isDark}
      onClick={handleToggle}
    >
      <Icon name="moon" className="size-[1.15rem] dark:hidden" />
      <Icon name="sun" className="hidden size-[1.15rem] dark:inline-grid" />
    </button>
  );
}
