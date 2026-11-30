import { Icon } from '@/components/ui/Icon';
import type { Project } from '@/data/work';

interface ProjectCardProps {
  project: Project;
  /** The first cards on a page load eagerly. */
  eager?: boolean;
  headingLevel?: 'h2' | 'h3';
}

export function ProjectCard({ project, eager = false, headingLevel: Heading = 'h3' }: ProjectCardProps) {
  const { title, client, summary, year, services, cover, coverAlt, tint, url } = project.data;

  return (
    <article className="project-card reveal relative" style={{ '--tint': tint } as React.CSSProperties}>
      <div className="tint-panel relative aspect-5/4 overflow-hidden rounded-card">
        <img
          src={cover}
          alt={coverAlt}
          loading={eager ? 'eager' : 'lazy'}
          className="project-shot shot absolute top-[12%] left-[8%] h-[89%] w-[115%] max-w-none object-cover object-left-top"
        />
        {url && (
          <span
            className="project-badge absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-inverse text-on-inverse"
            aria-hidden="true"
          >
            <Icon name="arrow-up-right" className="size-5" />
          </span>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted">
        <span className="font-medium text-ink">{client}</span>
        <span>{year}</span>
      </div>
      <Heading className="mt-2 text-title">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </Heading>
      {summary && <p className="mt-2.5 text-muted">{summary}</p>}
      {services.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {services.map((service) => (
            <li key={service} className="chip">
              {service}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
