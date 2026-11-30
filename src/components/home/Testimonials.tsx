import { Icon } from '@/components/ui/Icon';
import { SectionHead } from '@/components/ui/SectionHead';
import { testimonials } from '@/config/home';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

export function Testimonials() {
  return (
    <section className="shell mt-28 sm:mt-36" aria-labelledby="testimonials-title">
      <SectionHead id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
      <ul className="mt-12 grid gap-5 lg:grid-cols-3">
        {testimonials.items.map((item) => (
          <li key={item.name} className="reveal">
            <figure className="flex h-full flex-col rounded-card border border-line bg-surface p-7 sm:p-8">
              <Icon name="quote" className="size-6 text-muted" />
              <blockquote className="mt-6 flex-1 text-[1.15rem] leading-relaxed text-ink">
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <span
                  className="grid size-10 place-items-center rounded-full bg-sunken text-sm font-semibold text-body"
                  aria-hidden="true"
                >
                  {initials(item.name)}
                </span>
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="block text-sm text-muted">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
