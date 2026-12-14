import SectionHeader from './common/SectionHeader';

export default function About() {
  return (
    <section id="about" className="py-24 scroll-mt-16">
      <SectionHeader label="About" />

      <div className="max-w-xl space-y-6">
        <p className="text-text-secondary leading-relaxed">
          Gulf Coast based. USAF veteran who transitioned into software
          engineering and hasn&apos;t stopped building since.
        </p>
        <p className="text-text-secondary leading-relaxed">
          I teach full-stack development, write production code, and spend spare
          time tinkering with drone and robotics systems.
        </p>
        <p className="text-text-secondary leading-relaxed">
          Equal parts technologist and instructor — I build things and teach
          people how to build them.
        </p>

        <div className="flex gap-6 pt-4">
          <a
            href="https://github.com/Vintagejojo"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text-muted hover:text-text-primary transition-colors uppercase tracking-widest"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/jordan-roland-28a28359"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-text-muted hover:text-text-primary transition-colors uppercase tracking-widest"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
