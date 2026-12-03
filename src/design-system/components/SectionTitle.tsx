import type { ReactNode } from "react";
import { cx } from "../cx";

type Props = {
  eyebrow?: string;
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

/** Swiss title: Inter semibold, tight tracking, an accent dot; optional mono eyebrow. */
export default function SectionTitle({ eyebrow, children, as: Heading = "h2", id, className }: Props) {
  return (
    <div className={cx("flex flex-col gap-3", className)}>
      {eyebrow && (
        <p className="font-[family-name:var(--jv-font-mono)] text-xs tracking-[0.18em] text-[var(--jv-muted)] uppercase">
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className="font-[family-name:var(--jv-font-display)] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-[var(--jv-fg)] text-balance"
      >
        {children}
        <span aria-hidden="true" className="text-[var(--jv-accent)]">
          .
        </span>
      </Heading>
    </div>
  );
}
