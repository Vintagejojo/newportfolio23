import SectionHeader from './common/SectionHeader';

const experience = [
  {
    period: '2023 – Present',
    role: 'Head Programmer and Technical Advisor (Equity Holder)',
    org: 'Routefire',
    link: 'https://routefire.co',
    highlights: [
      'Led architecture and full-stack implementation of a production sales intelligence platform combining Twilio call recording, automated transcription, and LLM-driven analysis to surface next-best-action recommendations for field sales teams.',
      'Designed backend data pipelines that ingest raw call audio, run sentiment analysis, and pass structured output to OpenAI APIs, returning ranked follow-up priorities to sales reps in real time.',
      'Built CRM-ready data pipelines with extensible Salesforce integration hooks and route optimization logic supporting field operations at scale.',
      'Hold an equity stake in the company, reflecting founder-level ownership over product architecture, technical roadmap, and engineering decisions.',
    ],
    stack: [  'React','TypeScript','Tailwind CSS','Node.js','Supabase','Redis','Twilio','Rust','Docker','Azure'],
  },
  {
    period: 'May 2021 – Present',
    role: 'Software Engineer',
    org: 'Innovate Mississippi',
    highlights: [
      'Built and maintained production single-page applications in React and TypeScript for multiple clients, delivering responsive, accessible interfaces with cross-browser and cross-device compatibility.',
      'Developed reusable React component libraries and internal UI systems that cut repeated development effort across client projects by standardizing patterns and reducing build time.',
      'Designed and integrated RESTful APIs connecting frontend clients to Node.js backends backed by PostgreSQL and MongoDB, with a consistent focus on data integrity and query performance.',
      'Managed containerized development and staging environments with Docker, reducing environment-related bugs and streamlining handoffs between development and production.',
      'Conducted code reviews and established team-wide coding standards, improving codebase consistency and reducing review turnaround time across active projects.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Docker'],
  },
  {
    period: 'Jan 2022 – Aug 2023',
    role: 'Disaster Reservist / MITS Programmer Intern',
    org: 'Mississippi Emergency Management Agency (MEMA)',
    highlights: [
      "Co-developed MEMA's disaster relief mobile application, enabling thousands of storm victims to access over $2M in federal FEMA aid by reducing friction in reporting and eligibility workflows.",
      "Rebuilt the Mississippi Department of Health's immunization recordkeeping system, migrating paper records into a Django and PostgreSQL backend with admin tooling that reduced data entry time by 70%.",
      'Authored Python automation scripts that eliminated repetitive data-processing tasks, freeing agency staff from manual workflows and improving throughput across departments.',
      'Implemented infrastructure improvements that reduced network downtime by 30% and improved backend system throughput by 25% during active disaster declaration periods.',
    ],
    stack: ['Python', 'Django', 'PostgreSQL'],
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
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-text-primary transition-colors"
                  >
                    {item.org}
                  </a>
                ) : (
                  item.org
                )}
              </p>
              <ul className="list-disc pl-4 space-y-2 text-text-secondary text-sm leading-relaxed mb-4">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {item.stack.length > 0 && (
                <div className="flex flex-wrap gap-x-4 gap-y-2">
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
