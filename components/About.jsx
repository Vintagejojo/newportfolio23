import SectionHeader from './common/SectionHeader';

export default function About() {
  return (
    <section id="about" className="py-24 scroll-mt-16">
      <SectionHeader label="About" />

      <div className="max-w-xl space-y-6">
        <p className="text-text-secondary leading-relaxed">
          Based in Jackson, MS and working remotely. I bring a systems-minded,
          product-focused approach shaped by U.S. Air Force service, where I was
          a Journeyman Weather Forecaster.
        </p>
        <p className="text-text-secondary leading-relaxed">
          I&apos;ve delivered disaster-response and public-health platforms
          supporting over $2M in aid and improving operational efficiency by
          70%. Outside of work, I tinker with drone and robotics systems.
        </p>
        <p className="text-text-secondary leading-relaxed">
          I&apos;m completing a B.S. in Software Engineering at Western
          Governors University and hold FEMA ICS-100, 200, 700, and 800
          certifications in emergency management and leadership.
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
