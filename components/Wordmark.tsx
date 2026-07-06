export default function Wordmark({ tag = "v2.0" }: { tag?: string }) {
  return (
    <span className="flex items-baseline gap-2">
      <span
        aria-hidden
        className="size-2 self-center rounded-full bg-accent shadow-[0_0_10px_var(--accent-glow),0_0_4px_var(--accent)] motion-safe:animate-pulse"
      />
      <span className="text-lg font-semibold tracking-wide text-ink">
        pager
      </span>
      <span className="font-mono text-[11px] text-ink-faint">{tag}</span>
    </span>
  );
}
