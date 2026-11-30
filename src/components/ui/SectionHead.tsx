import type { ReactNode } from 'react';

interface SectionHeadProps {
  eyebrow?: string;
  title: string;
  text?: string;
  id?: string;
  children?: ReactNode;
}

export function SectionHead({ eyebrow, title, text, id, children }: SectionHeadProps) {
  return (
    <div className="reveal flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="mt-4 text-section">
          {title}
        </h2>
        {text && <p className="mt-5 text-lead text-muted">{text}</p>}
      </div>
      {children}
    </div>
  );
}
