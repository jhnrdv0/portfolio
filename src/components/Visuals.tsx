import type { ReactNode, ReactElement } from "react";
import type { VizKind } from "../data";
import { Icon } from "./Icon";
import { cx } from "./ui";

const menuRow = "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px]";
const menuIcon = "size-[15px] shrink-0";
const menuBadge =
  "grid size-[15px] shrink-0 place-items-center rounded-[3px] border border-current text-[7px] font-bold leading-none";

function StackMenu() {
  return (
    <div className="rounded-[10px] bg-inv p-1.25 text-inv-fg shadow-[0_14px_30px_-14px_rgba(0,0,0,.45)]" aria-label="QuickCart stack">
      <div className={cx(menuRow, "bg-[#1a63ff] text-white")}><Icon name="react" mono className={menuIcon} />React storefront</div>
      <div className={menuRow}><Icon name="dotnet" mono className={menuIcon} />ASP.NET Core Web API</div>
      <div className={menuRow}><span className={menuBadge}>SQL</span>SQL Server database</div>
      <div className={menuRow}><Icon name="jsonwebtokens" mono className={menuIcon} />JWT authentication</div>
      <div className={menuRow}><span className={menuBadge}>Az</span>Azure App Service</div>
    </div>
  );
}

const card = "overflow-hidden rounded-[10px] border border-line bg-bg";

const roles = [
  { a: "G", name: "Guest", sub: "Room booking, service requests", tag: "Web" },
  { a: "F", name: "Front desk", sub: "Stays and payments", tag: "Staff" },
  { a: "A", name: "Administrator", sub: "Seasonal rates and reports", tag: "Staff" },
];

function Roles() {
  return (
    <div className={card} aria-label="StayVia roles">
      {roles.map((r) => (
        <div key={r.name} className="flex items-center gap-2.75 border-t border-line px-3.5 py-2.75 text-[12.5px] first:border-t-0">
          <span className="grid size-6.5 place-items-center rounded-full border border-line bg-soft text-[11px] font-semibold leading-none">{r.a}</span>
          <span>
            <b className="block font-medium">{r.name}</b>
            <i className="text-[11.5px] not-italic text-muted">{r.sub}</i>
          </span>
          <small className="ml-auto font-mono text-[10px] font-medium uppercase leading-none tracking-[.06em] text-muted">{r.tag}</small>
        </div>
      ))}
    </div>
  );
}

function Legend({ children, dashed }: { children: ReactNode; dashed?: boolean }) {
  return (
    <span>
      <i
        className={cx(
          "mr-1.5 inline-block h-0 w-3.5 border-t-2 align-middle",
          dashed ? "border-dashed border-accent" : "border-fg",
        )}
      />
      {children}
    </span>
  );
}

function Chart() {
  return (
    <div className={cx(card, "px-3.5 pb-2.5 pt-3.5")} aria-label="Forecast illustration">
      <div className="mb-1.5 flex justify-between text-[12.5px]">
        <span>Claims forecast</span>
        <span className="font-mono text-[11px] uppercase tracking-[.08em] text-muted">3 months</span>
      </div>
      <svg viewBox="0 0 300 120" role="img" aria-label="A line chart that continues as a dashed forecast" className="block h-auto w-full">
        <g stroke="var(--line)" strokeWidth="1">
          <path d="M0 20H300M0 50H300M0 80H300M0 110H300" />
        </g>
        <path d="M6 92 C34 84 52 88 78 70 S120 62 150 52" fill="none" stroke="var(--fg)" strokeWidth="2" />
        <path d="M150 52 C178 44 200 40 224 30 S268 20 294 14" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="150" cy="52" r="4" fill="var(--bg)" stroke="var(--fg)" strokeWidth="2" />
      </svg>
      <div className="mt-1.5 flex gap-3.5 font-mono text-[10px] font-medium uppercase leading-none tracking-[.06em] text-muted">
        <Legend>Claims</Legend>
        <Legend dashed>Forecast</Legend>
      </div>
    </div>
  );
}

const levels = [
  { t: "Waste Segregation", s: "Bio, recycle, residual", on: true },
  { t: "Residual Waste", s: "Find items, 3 lives", on: true },
  { t: "Carbon Budget", s: "Stay under the CO₂ cap", on: false },
  { t: "Solar Catcher", s: "Charge before sunset", on: false },
];

function Game() {
  return (
    <div className={cx(card, "p-3")} aria-label="EcoQuest challenge selection">
      <div className="mb-2.5 flex items-center justify-between text-[12.5px]">
        <span>Choose a challenge</span>
        <span className="font-mono text-[11px] uppercase tracking-[.08em] text-muted">4 levels each</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {levels.map((l) => (
          <div key={l.t} className={cx("rounded-md border border-line p-2.5", !l.on && "opacity-60")}>
            <div className="text-[12px] font-medium leading-tight">{l.t}</div>
            <div className="mt-1 text-[11px] leading-tight text-muted">{l.s}</div>
            <div className="mt-2.5 flex gap-1">
              {[0, 1, 2, 3].map((n) => (
                <span key={n} className={cx("h-1.5 flex-1 rounded-full", l.on && n < 2 ? "bg-ok" : "bg-line")} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const map: Record<VizKind, () => ReactElement> = {
  stack: StackMenu,
  roles: Roles,
  chart: Chart,
  game: Game
};

export function Visual({ kind }: { kind: VizKind }) {
  const View = map[kind];
  return (
    <div className="mt-auto flex justify-center pt-7.5 *:w-full *:max-w-82.5">
      <View />
    </div>
  );
}
