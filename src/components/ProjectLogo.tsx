import type { JSX } from "react/jsx-runtime";
import type { Project } from "../data";
import markUrl from "../assets/mark.png";
import stayviaUrl from "../assets/favicon_1.svg";
import ecoUrl from "../assets/eco-fav-icon.png";
import qcUrl from "../assets/quickcart-logo.svg"
type ImageLogo = { src: string; mode: "mask" | "color" };

/** Logos that are image files. "mask" follows the tile's text color; "color" keeps the original colors. */
const images: Partial<Record<Project["logo"], ImageLogo>> = {
  cart: { src: qcUrl, mode: "color" },
  warranty: { src: markUrl, mode: "color" },
  hotel: { src: stayviaUrl, mode: "color" },
  leaf: { src: ecoUrl, mode: "color" },
};

/** Logos drawn as inline SVG. */
const paths: Partial<Record<Project["logo"], JSX.Element>> = {
  cart: (
    <>  
      <path d="M3 4h2.2l1.9 9.2h9.2l1.7-6.7H6.1" />
      <circle cx="9" cy="18" r="1.4" />
      <circle cx="15.5" cy="18" r="1.4" />
    </>
  ),
};

export function ProjectLogo({ name }: { name: Project["logo"] }) {
  const img = images[name];

  // Full-color logo: light tile so dark and colored parts stay visible in both themes
  if (img?.mode === "color") {
    return (
      <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-line bg-white max-sm:size-12">
        <img src={img.src} alt="" aria-hidden="true" className="block size-9 object-contain" />
      </span>
    );
  }

  return (
    <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-inv text-inv-fg max-sm:size-12">
      {img ? (
        <span
          aria-hidden="true"
          className="block size-6 bg-current"
          style={{
            maskImage: `url(${img.src})`,
            WebkitMaskImage: `url(${img.src})`,
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskSize: "contain",
            WebkitMaskSize: "contain",
          }}
        />
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="block size-7">
          {paths[name]}
        </svg>
      )}
    </span>
  );
}