import { projects } from "../data";
import { Visual } from "./Visuals";
import { Cell, Cells, Mono, SecHead } from "./ui";

export function Projects() {
  return (
    <section className="scroll-mt-14" id="projects">
      <SecHead title="Four academic projects, built end to end.">
        Each one covers the interface, the logic behind it, and where the data lives.
      </SecHead>
      <Cells>
        {projects.map((p) => (
          <Cell as="article" key={p.name}>
            <Mono className="mb-3 text-muted">{p.kind}</Mono>
            <h3 className="text-[15.5px] font-medium leading-normal text-muted [&_b]:font-medium [&_b]:text-fg">
              <b>{p.name}</b> {p.summary}
            </h3>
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
              <a className="text-accent hover:underline" href={p.activeLink} target="_blank" rel="noopener">
                Active Link ↗
              </a>
            </div>
            <Visual kind={p.viz} />
          </Cell>
        ))}
      </Cells>
    </section>
  );
}
