export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="fixed left-4 top-4 z-[100] -translate-y-20 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground opacity-0 transition-all duration-150 focus:translate-y-0 focus:opacity-100 motion-reduce:transition-none"
    >
      Skip to content
    </a>
  );
}
