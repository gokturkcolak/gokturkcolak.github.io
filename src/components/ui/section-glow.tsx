import { cn } from "@/lib/utils";

type Side = "left" | "right" | "center";

const glowPosition: Record<Side, string> = {
  left: "-left-40 top-1/4",
  right: "-right-40 top-1/3",
  center: "left-1/2 -translate-x-1/2 top-1/4",
};

/**
 * Background for a homepage section: a brand-colored glow, dark mode only.
 * The dot pattern is on <body> (globals.css), so it covers every page.
 * The parent <section> needs `relative isolate overflow-hidden`.
 */
export function SectionGlow({ side = "left" }: { side?: Side }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className={cn(
          "hidden dark:block absolute h-[520px] w-[680px] max-w-[120vw] rounded-full bg-brand opacity-[0.22] blur-[140px] motion-safe:animate-drift-slow",
          glowPosition[side]
        )}
      />
    </div>
  );
}
