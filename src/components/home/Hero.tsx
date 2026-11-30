import { Link, useLocation } from 'react-router-dom';
import portrait from '@/assets/images/deepesh.jpg';
import { Icon } from '@/components/ui/Icon';
import { hero } from '@/config/home';
import { siteConfig } from '@/config/site';
import { scrollToTarget } from '@/lib/scroll';

export function Hero() {
  const { pathname } = useLocation();

  return (
    <section className="shell pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24" aria-labelledby="hero-title">
      {siteConfig.availability.enabled && (
        <div>
          <p className="rise inline-flex items-center gap-3 rounded-full border border-line bg-surface py-1.5 pr-4 pl-1.5 text-sm text-body shadow-[0_1px_2px_rgb(18_18_17/0.04)]">
            <img
              src={portrait}
              alt=""
              width={56}
              height={56}
              loading="eager"
              className="size-7 rounded-full object-cover object-top"
            />
            <span className="availability-dot" aria-hidden="true" />
            {siteConfig.availability.label}
          </p>
        </div>
      )}

      <div className="mt-8">
        <p className="rise eyebrow" style={{ '--rise-step': 1 } as React.CSSProperties}>
          {hero.role}
        </p>
      </div>

      <h1
        id="hero-title"
        className="rise mt-5 max-w-[17ch] text-display"
        style={{ '--rise-step': 2 } as React.CSSProperties}
      >
        {hero.greeting} <span className="serif">{hero.highlight}</span>
      </h1>

      <div className="rise mt-8 max-w-2xl" style={{ '--rise-step': 3 } as React.CSSProperties}>
        <p className="text-lead text-body">{hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="btn btn-primary"
            to={hero.primary.href}
            onClick={() => scrollToTarget(hero.primary.href, pathname)}
          >
            {hero.primary.label}
            <Icon name="arrow-right" className="icon-nudge size-4" />
          </Link>
          {siteConfig.resumePdf ? (
            <a className="btn btn-ghost" href={siteConfig.resumePdf} target="_blank" rel="noopener noreferrer">
              <Icon name="download" className="size-4" />
              {hero.resume.label}
            </a>
          ) : (
            <Link
              className="btn btn-ghost"
              to={hero.resume.href}
              onClick={() => scrollToTarget(hero.resume.href, pathname)}
            >
              <Icon name="download" className="size-4" />
              {hero.resume.label}
            </Link>
          )}
          <a className="btn btn-ghost" href={`mailto:${siteConfig.author.email}`}>
            {hero.contact.label}
            <Icon name="arrow-up-right" className="icon-nudge-diagonal size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
