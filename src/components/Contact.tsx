import { useRef, useState } from "react";
import { profile } from "../data";
import { Arrow } from "./Icon";
import { LinkBtn, btnClass } from "./ui";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const mail = useRef<HTMLDivElement>(null);

  const selectText = () => {
    if (!mail.current) return;
    const range = document.createRange();
    range.selectNodeContents(mail.current);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      selectText(); // clipboard blocked: select the address so it can be copied by hand
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-14 border-t border-line px-8 pb-[90px] pt-[84px] max-sm:px-5 max-sm:pb-16 max-sm:pt-[60px]"
    >
      <h2 className="text-[clamp(1.7rem,3vw,2.2rem)] font-medium tracking-[-.02em]">Ready to build together?</h2>
      <p className="mt-3 max-w-[34em] text-muted [&_b]:font-medium [&_b]:text-fg">
        <b>I'm looking for a Software Engineering Associate role in Cebu.</b> Send me a message and I'll reply.
      </p>
      <div className="mt-[30px] flex flex-wrap gap-2.5">
        <LinkBtn href={`mailto:${profile.email}`} large>
          Email me <Arrow />
        </LinkBtn>
        <button className={btnClass({ variant: "ghost", large: true })} type="button" onClick={copy}>
          {copied ? "Copied" : "Copy email"}
        </button>
        <LinkBtn href={profile.resume} external variant="ghost" large>
          Download Resume
        </LinkBtn>
      </div>
      <div ref={mail} className="mt-[18px] select-all break-words font-mono text-[13px] leading-[1.4] text-muted">
        {profile.email}
      </div>
    </section>
  );
}
