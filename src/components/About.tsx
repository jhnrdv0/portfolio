import { Cell, CellText, Cells, Mono, SecHead } from "./ui";

export function About() {
  return (
    <section className="scroll-mt-14" id="about">
      <SecHead title="Built to take an idea from database to deployment.">
        I'm a Bachelor of Science in Information Technology student in Cebu. My academic projects cover REST APIs, SQL databases, web interfaces in React, Vue, and Blazor, and cloud deployment.
      </SecHead>
      <Cells>
        <Cell>
          <Mono className="mb-3 text-muted">Looking for</Mono>
          <CellText>
            <b>A Software Engineering Associate role in application development.</b> I want to work on real applications with an experienced team, and I'm happy to work from the Cebu office.
          </CellText>
        </Cell>
        <Cell>
          <Mono className="mb-3 text-muted">Currently exploring</Mono>
          <CellText>
            <b>Docker, CI/CD, and cloud.</b> I'm improving how I containerize apps with Docker, automate builds with GitHub Actions, and deploy to Azure and Railway.
          </CellText>
        </Cell>
      </Cells>
    </section>
  );
}
