import AnimateText from './common/AnimateText';
import SectionHeader from './common/SectionHeader';

const skillCategories = [
  {
    label: 'Languages',
    items: ['JavaScript', 'TypeScript', 'SQL', 'Python', 'Go'],
  },
  {
    label: 'Frameworks',
    items: ['React', 'Next.js', 'Node.js', 'Vue', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    label: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'],
  },
  {
    label: 'Tools',
    items: ['Docker', 'Git', 'Postman', 'Vitest', 'Railway', 'WebSockets'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 scroll-mt-16">
      <SectionHeader label="Skills" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
        {skillCategories.map((category) => (
          <div key={category.label}>
            <h3 className="font-mono text-xs text-text-muted uppercase tracking-widest mb-5">
              {category.label}
            </h3>
            <ul className="space-y-2.5">
              {category.items.map((item) => (
                <li key={item} className="text-sm text-text-secondary">
                  <AnimateText
                    text={item}
                    className="relative block whitespace-nowrap cursor-default hover:text-text-primary transition-colors"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-8">
        <h3 className="font-mono text-xs text-text-muted uppercase tracking-widest mb-3">
          Interests & Side Areas
        </h3>
        <p className="text-sm text-text-secondary">
          Drone systems · Robotics · Embedded systems · AI / ML
        </p>
      </div>
    </section>
  );
}
