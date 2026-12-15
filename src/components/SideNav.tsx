import { sections } from "../data";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { cx } from "./ui";

const ids = sections.map((s) => s.id);

export function SideNav() {
  const active = useScrollSpy(ids);
  return (
    <aside className="border-r border-line max-md:hidden">
      <nav aria-label="Sections" className="sticky top-21 mt-18 flex flex-col">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={cx(
              "relative px-5 py-1.75 text-[13px] hover:text-fg",
              active === s.id
                ? "text-fg before:absolute before:inset-y-0.75 before:left-0 before:w-0.5 before:bg-fg before:content-['']"
                : "text-muted",
            )}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
