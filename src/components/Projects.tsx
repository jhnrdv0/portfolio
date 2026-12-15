import { projects } from "../data";
import { ProjectLogo } from "./ProjectLogo";
import { Visual } from "./Visuals";
import { Cell, Cells, Mono, SecHead } from "./ui";

export function Projects() {
  return (
    <section className="scroll-mt-14" id="projects">
      <SecHead title="Four academic projects, built end to end.">
        Each one covers the interface, the logic behind it, and where the data lives.
      </SecHead>

      {projects.some((p) => p.activeLink) && (
        <div className="flex items-center gap-2.5 border-b border-line bg-soft px-8 py-3 text-[12.5px] text-muted max-sm:px-5">
          <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <p>Live demos run on free cloud hosting, so the first load may take a few seconds.</p>
        </div>
      )}

      <Cells>
        {projects.map((p) => (
          <Cell as="article" key={p.name}>
            <div id={p.id} className="flex items-center gap-4">
              <ProjectLogo name={p.logo} />
              <div className="min-w-0">
                <h3 className="text-[19px] font-medium leading-tight tracking-[-.01em]">{p.name.replace(/\.$/, "")}</h3>
                <Mono className="mt-1.5 text-muted">{p.kind}</Mono>
              </div>
            </div>

            <p className="mt-5 text-[15.5px] leading-normal text-muted">{p.summary}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded-[5px] border border-line px-2 py-1.25 font-mono text-[11px] font-medium leading-none text-muted">
                  {t}
                </span>
              ))}
            </div>

            <ul className="mt-4.5 p-0 text-[13.5px] text-muted">
              {p.contribution.map((c, i) => (
                <li
                  key={c}
                  className="relative mt-1.5 pl-4 before:absolute before:left-0 before:top-[.7em] before:h-px before:w-1.75 before:bg-muted before:content-['']"
                >
                  {i === 0 ? (
                    <>
                      <b className="font-medium text-fg">My contribution:</b> {c.replace("My contribution: ", "")}
                    </>
                  ) : (
                    c
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-4.5 flex justify-between gap-4 text-[13px]">
              <a className="text-accent hover:underline" href={p.link} target="_blank" rel="noopener">
                GitHub ↗
              </a>
              {p.activeLink && (
                <a className="text-accent hover:underline" href={p.activeLink} target="_blank" rel="noopener">
                  Live demo ↗
                </a>
              )}
            </div>

            <Visual kind={p.viz} />
          </Cell>
        ))}
      </Cells>
    </section>
  );
}