import type { ReactNode } from "react";

type StatItem = { value: ReactNode; label: string };

/** Hero numbers as a description list: the label describes the value. */
export default function StatList({
  items,
  label,
  layout = "column",
}: {
  items: StatItem[];
  label: string;
  /** `row` lays the numbers side by side, for compact heroes. */
  layout?: "column" | "row";
}) {
  if (layout === "row") {
    return (
      <dl aria-label={label} className="grid grid-cols-3 gap-4 border-t border-[var(--jv-border)] pt-5">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse gap-1">
            <dt className="text-xs leading-snug font-bold tracking-[0.06em] text-[var(--jv-muted)] uppercase">{item.label}</dt>
            <dd className="font-[family-name:var(--jv-font-display)] text-4xl leading-none font-semibold tracking-[-0.03em] text-[var(--jv-fg)]">{item.value}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl aria-label={label} className="flex flex-col">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col-reverse gap-1 border-b border-[var(--jv-border)] py-4 first:pt-0 last:border-b-0"
        >
          <dt className="text-xs font-bold tracking-[0.1em] text-[var(--jv-muted)] uppercase">{item.label}</dt>
          <dd className="font-[family-name:var(--jv-font-display)] text-5xl leading-none text-[var(--jv-accent)]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
