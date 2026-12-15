import { profile } from "../data";
import { Arrow } from "./Icon";
import { LinkBtn } from "./ui";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-line px-8 pb-19 pt-26 max-sm:px-5 max-sm:pb-13 max-sm:pt-16"
    >
      {/* grid: fills the hero, curved fade edge, uses the theme border color */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [--cell:52px]
          [background-image:linear-gradient(to_right,var(--color-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-line)_1px,transparent_1px)]
          [background-position:100%_0]
          [background-size:var(--cell)_var(--cell)]
          [-webkit-mask-image:radial-gradient(ellipse_90%_107%_at_100%_0%,#000_30%,transparent_100%)]
          [mask-image:radial-gradient(ellipse_90%_107%_at_100%_0%,#000_30%,transparent_100%)]"
      >
        {/* two filled cells, snapped to the grid */}
        <span className="absolute right-[calc(var(--cell)*3)] top-[calc(var(--cell)*3)] size-[var(--cell)] bg-line/40" />
        <span className="absolute right-[calc(var(--cell)*4)] top-[calc(var(--cell)*4)] size-[var(--cell)] bg-line/40" />
      </div>

      {/* content */}
      <div className="relative z-10">
        <span className="text-3xl font-bold">{profile.name}</span>
        <br />
        <span className="text-neutral-500">{profile.location}</span>

        <h1 className="mt-4.5 max-w-[15em] text-balance text-[clamp(2rem,4.6vw,3.1rem)] font-medium leading-[1.1] tracking-tight">
          Aspiring software engineer building full-stack web apps.
        </h1>
        <p className="mt-5.5 max-w-[36em] text-base text-muted">
          I'm an Information Technology student building full-stack web apps with C#/.NET, React, and Laravel. I work on the API, the database, the interface, and the deployment.
        </p>
        <p className="mt-3 max-w-[36em] text-base text-muted">
          Right now I'm improving my skills in Docker, CI/CD, and cloud deployment. I like turning rough ideas into applications people can use.
        </p>
        <div className="mt-8.5 flex flex-wrap gap-2.5">
          <LinkBtn href="#projects" large>
            View projects <Arrow />
          </LinkBtn>
          <LinkBtn href={profile.resume} external variant="ghost" large>
            Download Resume
          </LinkBtn>
        </div>
      </div>
    </section>
  );
}