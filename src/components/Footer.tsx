import type { ReactNode } from "react";
import { profile } from "../data";
import { Icon } from "./Icon";

const link = "block py-1 text-[13px] text-muted hover:text-fg";

function Col({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-3.5 text-[13px] font-medium">{title}</h4>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-8 pb-6.5 pt-11 max-sm:px-5 max-sm:pb-5.5 max-sm:pt-9">
      <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-7 max-md:grid-cols-2">
        <div className="max-md:col-span-full">
          <p className="mt-3 max-w-[16em] text-[13px] text-muted">
            Information Technology student in Cebu, building full-stack applications.
          </p>
        </div>
        <Col title="Portfolio">
          <a className={link} href="#about">About</a>
          <a className={link} href="#skills">Skills</a>
          <a className={link} href="#projects">Projects</a>
          <a className={link} href="#background">Education</a>
        </Col>
        <Col title="Projects">
          <a className={link} href="#projects">QuickCart</a>
          <a className={link} href="#projects">StayVia</a>
          <a className={link} href="#projects">Warranty Monitoring</a>
          <a className={link} href="#projects">Trendora</a>
        </Col>
        <Col title="Profiles">
          <a className={link} href={profile.github} target="_blank" rel="noopener">GitHub</a>
          <a className={link} href={profile.leetcode} target="_blank" rel="noopener">LeetCode</a>
        </Col>
        <Col title="Contact">
          <a className={link} href="#contact">Get in touch</a>
          <a className={link} href={profile.resume} target="_blank" rel="noopener">Download Resume</a>
        </Col>
      </div>
      <div className="mt-11 flex flex-wrap items-center gap-4.5 text-[12.5px] text-muted">
        <span>© 2026 {profile.name}</span>
        <span className="ml-auto flex gap-4">
          <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" mono className="size-4" /></a>
          <a href={profile.leetcode} target="_blank" rel="noopener" aria-label="LeetCode"><Icon name="leetcode" mono className="size-4" /></a>
        </span>
      </div>
    </footer>
  );
}
