import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/ui/SectionHead';
import { services } from '@/config/home';

export function Services() {
  return (
    <section className="shell mt-28 sm:mt-36" aria-labelledby="services-title">
      <SectionHead id="services-title" eyebrow={services.eyebrow} title={services.title} />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {services.items.map((item) => (
          <li key={item.title} className="reveal flex flex-col bg-surface p-7 sm:p-8">
            <span className="grid size-11 place-items-center rounded-xl bg-accent text-on-accent">
              <Icon name={item.icon} className="size-5" />
            </span>
            <h3 className="mt-10 text-title">{item.title}</h3>
            <p className="mt-3 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
