import { professionalSkills, profile, skillGroups, type Tile } from "../data";
import { Icon } from "./Icon";
import { LinkBtn, Mono, SecHead, cx } from "./ui";

function TileView({ tile }: { tile: Tile }) {
  return (
    <div className="relative flex flex-col items-center gap-1.75 text-center text-[11.5px] leading-tight text-muted">
      {tile.exploring && (
        <span className="absolute -top-0.5 right-[calc(50%-26px)] size-1.75 rounded-full bg-accent ring-2 ring-bg" aria-label="Currently exploring" />
      )}
      <span className="grid size-10 place-items-center text-tile">
        {tile.image ? (
          <img
            src={tile.image}
            alt={tile.label}
            className="size-8.5 object-contain"
          />
        ) : tile.icon ? (
          <Icon name={tile.icon} className="size-8.5" />
        ) : (
          <span
            className={cx(
              "grid size-9.5 place-items-center rounded-md bg-tile font-bold leading-none tracking-[-.02em] text-bg",
              tile.small ? "text-xs" : "text-[15px]",
            )}
          >
            {tile.badge}
          </span>
        )}
      </span>
      {tile.label}
    </div>
  );
}

export function Skills() {
  return (
    <section className="scroll-mt-14" id="skills">
      <SecHead title="Languages, frameworks, and tools I work with.">
        Everything here comes from the projects below. The{" "}
        <span className="mb-px ml-0.5 mr-1 inline-block size-1.75 rounded-full bg-accent" aria-hidden="true" /> marks what I'm improving right now.
      </SecHead>

      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] border-b border-line max-md:grid-cols-1">
        <div className="px-8 pb-4.5 pt-2 max-sm:px-5 max-sm:pb-3.5 max-sm:pt-1">
          {skillGroups.map((g, i) => (
            <div key={g.title} className={cx("pb-2 pt-5.5", i > 0 && "mt-3.5 border-t border-line")}>
              <Mono className="mb-4 font-medium tracking-[.12em] text-tile">{g.title}</Mono>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-x-1.5 gap-y-3.5">
                {g.tiles.map((t) => (
                  <TileView key={t.label} tile={t} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-l border-line px-8 pb-8.5 pt-7.5 text-[15px] text-muted max-md:border-l-0 max-md:border-t max-sm:px-5 max-sm:pb-7.5 max-sm:pt-6.5">
          <Mono>How I work</Mono>
          <p className="mt-3.5">
            I work across the stack: REST APIs and databases on the back end, React, Vue, and Blazor on the front end, and Docker and Azure for deployment.
          </p>
          <p className="mt-3.5">I use AI tools such as Claude, OpenAI, DeepSeek, and Antigravity to speed up development.</p>
          <p className="mt-3.5">
            Next on my list: containerizing more of my projects, running tests in CI/CD pipelines, and deploying to the cloud.
          </p>
          <hr className="my-6.5 border-line" />
          <Mono>Professional skills</Mono>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {professionalSkills.map((s) => (
              <span key={s} className="rounded-full border border-line bg-soft px-2.75 py-1.5 text-[12.5px] text-fg">
                {s}
              </span>
            ))}
          </div>
          <hr className="my-6.5 border-line" />
          <Mono className="mb-3.5 text-muted">Resume</Mono>
          <LinkBtn href={profile.resume} external large>
            Download Resume
          </LinkBtn>
        </div>
      </div>
    </section>
  );
}
