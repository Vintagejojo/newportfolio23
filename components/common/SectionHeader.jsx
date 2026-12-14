export default function SectionHeader({ label }) {
  return (
    <div className="flex items-center gap-4 mb-16">
      <span className="font-mono text-xs text-text-muted uppercase tracking-widest shrink-0">
        {label}
      </span>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}
