import { useEffect, useState } from "react";
import { coreTools, stages } from "../data";
import { Icon } from "./Icon";
import { cx } from "./ui";

const INTERVAL_MS = 7000;
const LABELS = ["Build", "Deploy", "Test"];

export function Stages() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Move to the next tab on a timer until the visitor picks one.
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setCurrent((c) => (c + 1) % stages.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [auto, current]);

  return (
    <>
      <div className="grid grid-cols-3 border-b border-line" role="tablist" aria-label="How I work on a project">
        {stages.map((_, i) => {
          const selected = current === i;
          return (
            <button
              key={i}
              id={`t${i}`}
              role="tab"
              aria-selected={selected}
              aria-controls={`s${i}`}
              onClick={() => {
                setAuto(false);
                setCurrent(i);
              }}
              className={cx(
                "relative cursor-pointer border-l border-line bg-transparent px-8 py-4.25 text-left font-mono text-[11.5px] font-medium uppercase leading-none tracking-[.08em] first:border-l-0 max-sm:px-3.5 max-sm:py-3.75 max-sm:text-[10.5px]",
                "after:absolute after:-bottom-px after:left-0 after:h-0.5 after:bg-accent after:content-['']",
                selected ? "text-fg" : "text-muted",
                selected && !auto ? "after:w-full" : "after:w-0",
                selected && auto && "after:animate-[fill_7s_linear_forwards]",
              )}
            >
              <span className="mr-2 opacity-70 max-sm:hidden">0{i + 1}</span>
              {LABELS[i]}
            </button>
          );
        })}
      </div>

      <div className="border-b border-line px-8 pb-10 pt-7 max-sm:px-3.5 max-sm:pb-7 max-sm:pt-5">
        {stages.map((st, i) => (
          <div
            key={st.title}
            id={`s${i}`}
            role="tabpanel"
            aria-labelledby={`t${i}`}
            hidden={current !== i}
            className="overflow-hidden rounded-xl border border-line bg-bg"
          >
            <div className="flex items-center gap-3 border-b border-line px-4.5 py-3.25 text-[13.5px]">
              <span className="grid size-6.5 place-items-center text-fg">
                <Icon name={st.icon} className="size-5" />
              </span>
              {st.title}
              <span className="rounded-[5px] border border-line bg-soft px-1.75 py-1 font-mono text-[11px] font-medium leading-none text-muted">
                {st.chip}
              </span>
              <span className="ml-auto grid size-6.5 place-items-center rounded-full border border-line bg-soft text-[11px] font-semibold leading-none text-accent">
                J
              </span>
            </div>
            <ol className="mx-auto max-w-130 px-6 pb-12 pt-11 max-sm:px-1.5 max-sm:pb-8.5 max-sm:pt-7.5">
              {st.steps.map((step, n) => (
                <li
                  key={step.title}
                  className="relative flex items-start gap-3.5 pb-5 text-[13.5px] text-muted before:absolute before:-bottom-0.5 before:left-2 before:top-5.5 before:w-px before:bg-line before:content-[''] last:pb-0 last:before:hidden"
                >
                  <span className="mt-0.5 grid size-4.25 shrink-0 place-items-center rounded-full bg-ok">
                    <svg viewBox="0 0 10 10" className="size-2.25 fill-none stroke-white stroke-[2.4]">
                      <path d="M2 5.2l2 2L8 3" />
                    </svg>
                  </span>
                  <span>
                    <b className="font-medium text-fg">
                      Step {n + 1} of {st.steps.length} · {step.title}
                    </b>
                    <span className="mt-0.5 block text-[12.5px]">{step.sub}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1.1fr_repeat(4,1fr)] border-b border-line max-md:grid-cols-2" aria-label="Core tools">
        <div className="flex items-center justify-start gap-2.5 py-6.5 pl-8 pr-6 text-[12.5px] leading-[1.45] text-muted max-md:col-span-full max-md:border-b max-md:border-line">
          The tools I build with every day.
        </div>
        {coreTools.map((t, i) => (
          <div
            key={t.label}
            className={cx(
              "flex items-center justify-center gap-2.5 border-l border-line px-6 py-6.5 text-base font-semibold tracking-[-.01em]",
              i % 2 === 0 && "max-md:border-l-0",
              i >= 2 && "max-md:border-t",
            )}
          >
            <Icon name={t.icon} className="size-6" />
            {t.label}
          </div>
        ))}
      </div>
    </>
  );
}
