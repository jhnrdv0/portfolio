import type { ReactNode } from "react";

/** Join class names, skipping falsy values. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/** Small uppercase label. Pass `className` to change its color or spacing. */
export function Mono({ children, className = "text-muted" }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("font-mono text-sm uppercase tracking-[.08em]", className)}>{children}</div>
  );
}

const btnBase =
  "inline-flex h-9 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[5px] border px-[15px] text-[13px] font-medium leading-none";
const btnSolid = "border-fg bg-fg text-bg";
const btnGhost = "border-line bg-transparent text-fg hover:border-fg";

interface BtnProps {
  children: ReactNode;
  variant?: "solid" | "ghost";
  large?: boolean;
  className?: string;
}

export function btnClass({ variant = "solid", large, className }: Omit<BtnProps, "children">) {
  return cx(btnBase, variant === "solid" ? btnSolid : btnGhost, large && "h-10 px-[18px] text-[13.5px]", className);
}

export function LinkBtn({
  children,
  href,
  external,
  ...rest
}: BtnProps & { href: string; external?: boolean }) {
  return (
    <a
      href={href}
      className={btnClass(rest)}
      {...(external ? { target: "download", rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}

/** Page section heading with a bottom rule. */
export function SecHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-b border-line px-8 pb-10 pt-19 max-sm:px-5 max-sm:pb-7.5 max-sm:pt-14">
      <h2 className="max-w-[22em] text-balance text-[clamp(1.55rem,2.6vw,2rem)] font-medium leading-[1.2] tracking-[-.02em]">
        {title}
      </h2>
      <p className="mt-3.5 max-w-[40em] text-[15.5px] text-muted">{children}</p>
    </div>
  );
}

/** Two-column grid of ruled cells (one column on phones). */
export function Cells({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 max-sm:grid-cols-1">{children}</div>;
}

export function Cell({
  children,
  as: Tag = "div",
}: {
  children: ReactNode;
  as?: "div" | "article";
}) {
  return (
    <Tag className="flex min-w-0 flex-col border-b border-line px-8 pb-8.5 pt-7.5 even:border-l max-sm:px-5 max-sm:pb-7.5 max-sm:pt-6.5 max-sm:even:border-l-0">
      {children}
    </Tag>
  );
}

/** Body text where <b> is the strong, full-contrast lead-in. */
export function CellText({ children }: { children: ReactNode }) {
  return <p className="text-[15px] text-muted [&_b]:font-medium [&_b]:text-fg">{children}</p>;
}
