import SectionHeader from './common/SectionHeader';

export default function Contact() {
  return (
    <section id="contact" className="py-24 scroll-mt-16">
      <SectionHeader label="Contact" />

      <div className="max-w-lg">
        <p className="text-text-secondary text-lg mb-10">
          Open to full-time roles and consulting.
        </p>

        <a
          href="mailto:jordanroland90@gmail.com"
          className="block font-mono text-xl md:text-2xl text-text-primary hover:text-accent transition-colors mb-12 break-all"
        >
          jordanroland90@gmail.com ↗
        </a>

        <div className="flex gap-6">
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
