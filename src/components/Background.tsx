import { background } from "../data";
import { Cell, CellText, Cells, Mono, SecHead } from "./ui";

export function Background() {
  return (
    <section className="scroll-mt-14" id="background">
      <SecHead title="Education, experience, and achievements.">
        I'm early in my career, so my experience comes from school projects.
      </SecHead>
      <Cells>
        {background.map((b) => (
          <Cell key={b.label}>
            <Mono className="mb-3 text-muted">{b.label}</Mono>
            <CellText>
              <b>{b.bold}</b>
              {b.text}
              {b.link && (
                <>
                  {" "}
                  <a className="text-accent hover:underline" href={b.link.href} target="_blank" rel="noopener">
                    {b.link.text}
                  </a>
                </>
              )}
            </CellText>
          </Cell>
        ))}
      </Cells>
    </section>
  );
}
