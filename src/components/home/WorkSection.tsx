import { SectionHead } from '@/components/ui/SectionHead';
import { ProjectCard } from '@/components/work/ProjectCard';
import { work } from '@/config/home';
import { getProjects } from '@/data/work';

export function WorkSection() {
  const projects = getProjects();

  return (
    <section id="work" className="shell scroll-mt-24" aria-labelledby="work-title">
      <SectionHead id="work-title" eyebrow={work.eyebrow} title={work.title} text={work.text} />
      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} eager={index < 2} />
        ))}
      </div>
    </section>
  );
}
