import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/chrome/ThemeToggle';
import { Icon } from '@/components/ui/Icon';
import { Logomark } from '@/components/ui/Logomark';
import { navigation, siteConfig } from '@/config/site';

const sectionIds = ['work', 'about', 'resume'] as const;

function detectActiveSection(): string {
  if (window.scrollY < 100) return '';

  const headerBottom = 72;
  const threshold = Math.min(280, Math.max(160, window.innerHeight * 0.38));
  let matched = '';

  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= threshold && rect.bottom > headerBottom + 24) {
      matched = id;
    }
  }

  return matched;
}

export function SiteHeader() {
  const { pathname, hash } = useLocation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollLockUntilRef = useRef<number>(0);
  const [activeSection, setActiveSection] = useState<string>('');

  const isHome = pathname === '/';

  const syncFromScroll = useCallback(() => {
    if (!isHome) return;
    if (Date.now() < scrollLockUntilRef.current) return;
    setActiveSection(detectActiveSection());
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection('');
      return;
    }

    const initialSection = hash.slice(1);
    if (sectionIds.includes(initialSection as (typeof sectionIds)[number])) {
      scrollLockUntilRef.current = Date.now() + 650;
      setActiveSection(initialSection);
    } else {
      syncFromScroll();
    }

    window.addEventListener('scroll', syncFromScroll, { passive: true });
    window.addEventListener('resize', syncFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncFromScroll);
      window.removeEventListener('resize', syncFromScroll);
    };
  }, [isHome, pathname, hash, syncFromScroll]);

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname, hash]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 48rem)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) dialogRef.current?.close();
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  const current = (href: string): 'location' | undefined => {
    const section = href.split('#')[1];
    if (!section) return undefined;
    if (isHome && activeSection === section) return 'location';
    return undefined;
  };

  const handleNavClick = (href: string) => {
    closeMenu();
    const section = href.split('#')[1];
    if (isHome && section) {
      const target = document.getElementById(section);
      if (target) {
        scrollLockUntilRef.current = Date.now() + 650;
        setActiveSection(section);
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleHomeClick = () => {
    closeMenu();
    if (isHome) {
      scrollLockUntilRef.current = Date.now() + 650;
      setActiveSection('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="site-header sticky top-0 z-40 h-(--header-h) border-b border-transparent bg-canvas">
      <div className="shell flex h-full items-center gap-4">
        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex items-center gap-2.5 rounded-lg text-[1.15rem] font-semibold tracking-[-0.03em]"
        >
          <Logomark />
          <span>{siteConfig.name}</span>
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {navigation.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="nav-link"
                  aria-current={current(link.href)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1.5 md:ml-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-sunken md:hidden"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-label="Menu"
          >
            <Icon name="menu" className="size-5" />
          </button>
        </div>
      </div>

      <dialog ref={dialogRef} id="mobile-nav" aria-label="Menu" className="mobile-nav md:hidden">
        <div className="shell flex h-(--header-h) items-center justify-between">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="flex items-center gap-2.5 text-[1.15rem] font-semibold tracking-[-0.03em]"
          >
            <Logomark />
            <span>{siteConfig.name}</span>
            <span className="sr-only">, home</span>
          </Link>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-sunken"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <Icon name="x" className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="shell mt-4">
          <ul className="grid">
            <li>
              <Link
                to="/"
                onClick={handleHomeClick}
                className="mobile-link"
                aria-current={isHome && !activeSection ? 'page' : undefined}
              >
                Home
              </Link>
            </li>
            {navigation.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="mobile-link"
                  aria-current={current(link.href)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
