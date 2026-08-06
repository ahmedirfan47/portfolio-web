// Small, tasteful marker shown on entries that still need your real data.
export function PlaceholderTag() {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-amber/40 bg-amber/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
      needs your input
    </span>
  )
}