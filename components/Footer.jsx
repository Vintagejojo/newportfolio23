export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-content mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-text-muted">
          © 2025 Jordan Roland
        </p>
        <a
          href="#"
          className="font-mono text-xs text-text-muted hover:text-text-primary transition-colors uppercase tracking-widest"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
