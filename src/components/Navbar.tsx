import { useState } from "react";
import { profile, sections } from "../data";
import { useTheme } from "../hooks/useTheme";
import { ThemeIcon } from "./Icon";
import { LinkBtn, cx } from "./ui";

const iconBtn =
  "inline-flex size-9 cursor-pointer items-center justify-center rounded-[5px] border border-line bg-transparent text-fg hover:border-fg";

export function Nav() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header
      id="top"
      className="sticky top-0 z-50 flex h-14 items-center gap-7 border-b border-line bg-bg/90 px-5 backdrop-blur-[10px] max-sm:gap-3 max-sm:px-3.5"
    >
      <a className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold" href="#home" aria-label={`${profile.name}, home`}>
        {profile.name}
      </a>

      <nav
        aria-label="Primary"
        onClick={() => setOpen(false)}
        className={cx(
          "flex gap-5.5 text-[13.5px] text-muted",
          open
            ? "max-md:absolute max-md:inset-x-0 max-md:top-14 max-md:flex-col max-md:gap-0 max-md:border-b max-md:border-line max-md:bg-bg max-md:px-5 max-md:pb-3 max-md:pt-1.5"
            : "max-md:hidden",
        )}
      >
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="hover:text-fg max-md:py-2.5">
            {s.label}
          </a>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2.5">
        <button
          type="button"
          className={iconBtn}
          onClick={toggle}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <ThemeIcon theme={theme} />
        </button>
        <LinkBtn href={profile.resume} external variant="ghost" className="max-md:hidden">
          Download Resume
        </LinkBtn>
        <LinkBtn href="#contact">Contact</LinkBtn>
        <button
          type="button"
          className={cx(iconBtn, "md:hidden")}
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2 4.5h12M2 11.5h12" />
          </svg>
        </button>
      </div>
    </header>
  );
}
