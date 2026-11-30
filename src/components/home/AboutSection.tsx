import portrait from '@/assets/images/deepesh-about.jpg';
import { Icon } from '@/components/ui/Icon';
import { about } from '@/config/about';
import { siteConfig } from '@/config/site';

export function AboutSection() {
  return (
    <section id="about" className="shell mt-28 scroll-mt-24 sm:mt-36" aria-labelledby="about-title">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16">
        <div className="reveal">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-title" className="mt-6 max-w-[20ch] text-headline">
            {about.title} <span className="serif">{about.highlight}</span>
          </h2>
          <div className="mt-6 grid max-w-2xl gap-5 text-lead text-body">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={siteConfig.resumePdf} target="_blank" rel="noopener noreferrer">
              View résumé
              <Icon name="arrow-up-right" className="icon-nudge-diagonal size-4" />
            </a>
            <a className="btn btn-ghost" href={`mailto:${siteConfig.author.email}`}>
              Contact me
            </a>
          </div>
        </div>
        <div className="reveal relative">
          <img
            src={portrait}
            alt={about.portraitAlt}
            loading="lazy"
            className="aspect-4/5 w-full rounded-card object-cover object-top grayscale"
          />
          <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-surface/90 px-3.5 py-1.5 text-sm font-medium backdrop-blur">
            <Icon name="map-pin" className="size-3.5" />
            {siteConfig.author.location}
          </p>
        </div>
      </div>
    </section>
  );
}
