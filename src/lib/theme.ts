const STORAGE_KEY = 'deepesh-theme';

type Point = { x: number; y: number };

export function getStoredTheme(): 'light' | 'dark' | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch {
    return null;
  }
}

export function getIsDark(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function applyTheme(isDark: boolean): void {
  document.documentElement.classList.toggle('dark', isDark);
}

export function setThemePreference(isDark: boolean, origin?: Point): void {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors in restricted environments.
  }

  if (origin) {
    root.style.setProperty('--theme-reveal-x', `${origin.x}px`);
    root.style.setProperty('--theme-reveal-y', `${origin.y}px`);
  }

  if (reduceMotion || !origin || typeof document.startViewTransition === 'function') {
    // Use the native transition when supported; otherwise change immediately.
    if (typeof document.startViewTransition === 'function' && !reduceMotion && origin) {
      const transition = document.startViewTransition(() => applyTheme(isDark));
      // The CSS view-transition rule below supplies a circular reveal.
      void transition;
    } else {
      applyTheme(isDark);
    }
    return;
  }

  // Fallback for browsers without the View Transition API.
  const overlay = document.createElement('div');
  overlay.className = 'theme-circle-reveal';
  overlay.style.setProperty('--reveal-x', `${origin.x}px`);
  overlay.style.setProperty('--reveal-y', `${origin.y}px`);
  overlay.style.backgroundColor = isDark ? '#111111' : '#ffffff';
  document.body.appendChild(overlay);

  const farthestX = Math.max(origin.x, window.innerWidth - origin.x);
  const farthestY = Math.max(origin.y, window.innerHeight - origin.y);
  const radius = Math.hypot(farthestX, farthestY) + 24;

  requestAnimationFrame(() => {
    overlay.style.clipPath = `circle(${radius}px at ${origin.x}px ${origin.y}px)`;
  });

  window.setTimeout(() => {
    applyTheme(isDark);
    overlay.remove();
  }, 650);
}
