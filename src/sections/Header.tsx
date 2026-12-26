import { useEffect, useState } from "react";
import letters from "../data/letters.json";

const links = [
  ["Experience", "#internship"],
  ["AI / ML", "#work"],
  ["Web", "#web"],
  ["Résumé", "https://drive.google.com/file/d/1pz--RMi6NUh7QNyf8AjPjEOoQGIWewbD/view"],
  ["Contact", "#contact"],
];

const bar = "absolute left-0 h-[3px] w-full bg-black";

export const Header = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 px-[clamp(20px,5vw,72px)] py-3 phone:relative phone:z-50 phone:flex-nowrap phone:bg-white phone:px-4 phone:py-1.5">
      <a
        href="#top"
        aria-label="Ragav Vignes, back to top"
        className="flex min-h-11 items-center gap-3 text-[22px] font-bold text-black no-underline hover:text-black"
      >
        <svg width="32" height="38" viewBox="0 0 100 120" role="img" aria-label="Ragav Vignes logo" className="flex-none">
          <rect width="100" height="120" className="fill-pink" />
          <g transform="translate(14 12) scale(0.72 0.48)">
            <path d={letters.paths.R} className="fill-cobalt" />
          </g>
        </svg>
      </a>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="hidden h-11 w-11 cursor-pointer items-center justify-center phone:flex"
      >
        <span aria-hidden="true" className="relative block h-[17px] w-6">
          <span className={`${bar} ${open ? "top-[7px] rotate-45" : "top-0"}`} />
          <span className={`${bar} top-[7px] ${open ? "opacity-0" : ""}`} />
          <span className={`${bar} ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
        </span>
      </button>
      <nav
        id="main-nav"
        aria-label="Main"
        className={`flex flex-wrap gap-x-[clamp(16px,2vw,28px)] font-medium phone:absolute phone:inset-x-0 phone:top-full phone:z-50 phone:flex-col phone:border-b-4 phone:border-black phone:bg-white phone:px-4 phone:text-[20px] ${
          open ? "" : "phone:hidden"
        }`}
      >
        {links.map(([label, href]) => {
          const external = href.startsWith("http");
          return (
            <a
              key={href}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center text-black hover:text-black phone:min-h-13 phone:border-t-2 phone:border-line phone:font-semibold phone:no-underline"
            >
              {label}
            </a>
          );
        })}
      </nav>
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-[56px] z-40 hidden bg-black/45 phone:block"
        />
      )}
    </header>
  );
};
