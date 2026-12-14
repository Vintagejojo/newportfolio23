import Image from 'next/image';
import projects from '@/app/data/projectData';
import SectionHeader from './common/SectionHeader';

function ProjectLinks({ github, link }) {
  return (
    <div className="flex gap-4">
      {github ? (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-text-muted hover:text-text-primary transition-colors"
          aria-label="View source code"
        >
          {'</>'}
        </a>
      ) : (
        <span className="font-mono text-xs text-text-muted opacity-30" title="Client work — no public repo">
          {'</>'}
        </span>
      )}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono text-xs text-text-muted hover:text-text-primary transition-colors"
        aria-label="View live site"
      >
        ↗
      </a>
    </div>
  );
}

function ProjectRow({ project }) {
  const hoverBg = project.featured ? 'bg-surface hover:bg-surface-high' : 'bg-transparent hover:bg-surface';
  const py = project.featured ? 'py-8' : 'py-6';

  return (
    <div
      className={`group relative overflow-hidden mb-2 transition-shadow duration-100 [box-shadow:inset_2px_0_0_transparent] hover:[box-shadow:inset_2px_0_0_#6366f1] ${hoverBg} px-6 ${py}`}
    >
      {/* Ghost screenshot — desktop only, fades in on hover */}
      <div
        className="hidden md:block absolute right-0 top-0 h-full w-2/5 opacity-0 group-hover:opacity-30 transition-opacity duration-200 pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src={project.image}
          alt=""
          fill
          className="object-cover object-left"
        />
        {project.featured ? (
          <div className="absolute inset-0 bg-gradient-to-r from-surface-high via-surface-high/70 to-transparent" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/70 to-transparent" />
        )}
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className={`text-text-primary font-medium ${project.featured ? 'text-lg font-semibold' : ''}`}>
              {project.name}
            </h3>
            {project.featured && (
              <span className="font-mono text-xs text-accent border border-accent/40 px-2 py-0.5">
                Featured
              </span>
            )}
          </div>
          <p className="text-text-secondary text-sm leading-relaxed mb-3 max-w-lg">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-4">
            {project.stack.map((tech) => (
              <span key={tech} className="font-mono text-xs text-code">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-3 shrink-0">
          <span className="font-mono text-xs text-text-muted">{project.year}</span>
          <ProjectLinks github={project.github} link={project.link} />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 scroll-mt-16">
      <SectionHeader label="Projects" />
      {projects.map((project) => (
        <ProjectRow key={project.name} project={project} />
      ))}
    </section>
  );
}
