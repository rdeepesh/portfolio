import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { Logomark } from '@/components/ui/Logomark';
import { closing } from '@/config/home';
import { navigation, siteConfig } from '@/config/site';
import { scrollToTarget } from '@/lib/scroll';
import { socialIcon } from '@/lib/socials';

interface SiteFooterProps {
  closing?: boolean;
}

export function SiteFooter({ closing: showClosing = true }: SiteFooterProps) {
  const { pathname } = useLocation();
  const { email } = siteConfig.author;
  const year = new Date().getFullYear();

  return (
    <>
      {showClosing && (
        <section id="contact" className="shell mt-24 scroll-mt-24 sm:mt-32" aria-labelledby="closing-title">
          <div className="relative overflow-hidden rounded-[2rem] bg-night px-6 py-14 text-night-ink sm:px-12 sm:py-20 lg:px-20 lg:py-24">
            <div className="closing-grid" aria-hidden="true" />
            <div className="relative">
              <p className="eyebrow text-night-muted">{closing.eyebrow}</p>
              <h2 id="closing-title" className="mt-6 max-w-[18ch] text-headline">
                {closing.title} <span className="serif text-accent">{closing.highlight}</span>
              </h2>
              <p className="mt-6 max-w-xl text-lead text-night-muted">{closing.text}</p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a className="btn btn-accent" href={`mailto:${email}`}>
                  {email}
                  <Icon name="arrow-up-right" className="icon-nudge-diagonal size-4" />
                </a>
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.label}
                    className="btn border-white/20 text-night-ink hover:border-white/50 hover:bg-white/5"
                    href={social.href}
                    rel="me noopener noreferrer"
                    target="_blank"
                  >
                    <Icon name={socialIcon(social.label)} className="size-4" />
                    {social.label}
                  </a>
                ))}
                {siteConfig.resumePdf ? (
                  <a
                    className="btn text-night-ink underline-offset-4 hover:underline"
                    href={siteConfig.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Résumé
                    <Icon name="arrow-up-right" className="icon-nudge-diagonal size-4" />
                  </a>
                ) : (
                  <Link
                    className="btn text-night-ink underline-offset-4 hover:underline"
                    to="/#resume"
                    onClick={() => scrollToTarget('/#resume', pathname)}
                  >
                    Résumé
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="mt-24 border-t border-line sm:mt-32">
        <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              onClick={() => scrollToTarget('/', pathname)}
              className="inline-flex items-center gap-2.5 text-[1.15rem] font-semibold tracking-[-0.03em]"
            >
              <Logomark />
              <span>{siteConfig.name}</span>
              <span className="sr-only">, home</span>
            </Link>
            <p className="mt-5 max-w-xs text-muted">
              {siteConfig.author.name} &middot; {siteConfig.author.role} &middot; {siteConfig.author.location}
            </p>
          </div>

          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages" className="text-sm font-medium text-muted">
              Pages
            </h2>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <Link className="footer-link" to="/" onClick={() => scrollToTarget('/', pathname)}>
                  Home
                </Link>
              </li>
              {navigation.map((link) => (
                <li key={link.href}>
                  <Link className="footer-link" to={link.href} onClick={() => scrollToTarget(link.href, pathname)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-elsewhere">
            <h2 id="footer-elsewhere" className="text-sm font-medium text-muted">
              Elsewhere
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    className="footer-link inline-flex items-center gap-2.5"
                    href={social.href}
                    rel="me noopener noreferrer"
                    target="_blank"
                  >
                    <Icon name={socialIcon(social.label)} className="size-3.5 text-muted" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-muted">
          <p>
            &copy; {year} {siteConfig.author.name}. All rights reserved.
          </p>
          <a href="#content" className="inline-flex items-center gap-1.5 hover:text-ink">
            Back to top
            <Icon name="arrow-up" className="size-3.5" />
          </a>
        </div>
      </footer>
    </>
  );
}
