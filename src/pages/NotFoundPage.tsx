import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { navigation } from '@/config/site';
import { BaseLayout } from '@/layouts/BaseLayout';

export function NotFoundPage() {
  return (
    <BaseLayout
      title="Page not found"
      description="The page you were looking for could not be found."
      closing={false}
    >
      <section className="shell grid min-h-[70vh] place-items-center py-20 text-center">
        <div>
          <p className="rise font-serif text-[clamp(6rem,4rem+10vw,12rem)] leading-none text-muted italic">404</p>
          <h1 className="rise mt-4 text-section" style={{ '--rise-step': 1 } as React.CSSProperties}>
            This page took a different path.
          </h1>
          <p
            className="rise mx-auto mt-5 max-w-md text-lead text-muted"
            style={{ '--rise-step': 2 } as React.CSSProperties}
          >
            The link may be outdated, or the page may have moved. Try one of these instead.
          </p>
          <div
            className="rise mt-10 flex flex-wrap justify-center gap-3"
            style={{ '--rise-step': 3 } as React.CSSProperties}
          >
            <Link className="btn btn-primary" to="/">
              <Icon name="arrow-left" className="size-4" />
              Back home
            </Link>
            {navigation.map((link) => (
              <Link key={link.href} className="btn btn-ghost" to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </BaseLayout>
  );
}
