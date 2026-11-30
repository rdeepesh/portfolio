import { Icon } from '@/components/ui/Icon';
import { resume } from '@/config/resume';
import { siteConfig } from '@/config/site';

export function ResumeSection() {
  return (
    <section id="resume" className="shell mt-28 scroll-mt-24 sm:mt-36" aria-labelledby="resume-title">
      <div className="reveal">
        <p className="eyebrow">{resume.eyebrow}</p>
        <h2 id="resume-title" className="mt-6 max-w-[20ch] text-headline">
          {resume.title} <span className="serif">{resume.highlight}</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lead text-body">{resume.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {siteConfig.resumePdf && (
            <a className="btn btn-primary" href={siteConfig.resumePdf} target="_blank" rel="noopener noreferrer">
              <Icon name="arrow-up-right" className="icon-nudge-diagonal size-4" />
              View résumé
            </a>
          )}
          <a
            className={`btn ${siteConfig.resumePdf ? 'btn-ghost' : 'btn-primary'}`}
            href={`mailto:${siteConfig.author.email}`}
          >
            {siteConfig.author.email}
            <Icon name="arrow-up-right" className="icon-nudge-diagonal size-4" />
          </a>
        </div>
      </div>

      <div className="mt-16 sm:mt-20">
        <div className="resume-row reveal">
          <h3 id="snapshot-title" className="eyebrow self-start">
            Snapshot
          </h3>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {resume.snapshot.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="mt-1 text-lg font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="resume-row reveal">
          <h3 id="capabilities-title" className="eyebrow self-start">
            Capabilities
          </h3>
          <ul className="grid gap-8 sm:grid-cols-3">
            {resume.capabilities.map((item) => (
              <li key={item.title}>
                <h4 className="font-semibold">{item.title}</h4>
                <p className="mt-2 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
