import SectionHeader from './common/SectionHeader';

// Update these entries with your actual dates and USAF role details
const experience = [
  {
    period: '20XX – Present',
    role: 'Software Engineering Instructor',
    org: 'Mississippi Coding Academies',
    location: 'Gulf Coast, MS',
    description:
      'Designed and delivered full-stack curriculum for cohort students. Mentored developers through React, Node.js, databases, and version control.',
    stack: ['React', 'Node.js', 'JavaScript', 'Git'],
  },
  {
    period: '20XX – 20XX',
    role: 'Full-Stack Developer',
    org: 'Contract / Freelance',
    location: 'Remote',
    description:
      'Shipped production projects across web and mobile. Work spans ASP.NET backends, WordPress customization, React frontends, and AI integrations.',
    stack: ['ASP.NET', 'React', 'MongoDB', 'MySQL', 'PHP'],
  },
  {
    period: '20XX – 20XX',
    role: '[Your Role / MOS]',
    org: 'U.S. Air Force',
    location: '[Station(s)]',
    description:
      '[Add your role, technical responsibilities, and anything relevant to software or systems work here.]',
    stack: [],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 scroll-mt-16">
      <SectionHeader label="Experience" />

      <div className="space-y-12">
        {experience.map((item) => (
          <div
            key={item.role}
            className="flex flex-col md:flex-row gap-6 md:gap-12"
          >
            <div className="shrink-0 md:w-36">
              <span className="font-mono text-xs text-text-muted whitespace-nowrap">
                {item.period}
              </span>
            </div>

            <div className="flex-1 border-l border-border pl-6">
              <h3 className="text-text-primary font-semibold mb-1">
                {item.role}
              </h3>
              <p className="font-mono text-xs text-text-secondary mb-3">
                {item.org} · {item.location}
              </p>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                {item.description}
              </p>
              {item.stack.length > 0 && (
                <div className="flex flex-wrap gap-4">
                  {item.stack.map((tech) => (
                    <span key={tech} className="font-mono text-xs text-code">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
