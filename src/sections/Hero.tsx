import { CopyEmail } from "../components/CopyEmail";
import { TagList } from "../components/Meta";
import { LetterTiles } from "./hero/LetterTiles";
import { LetterPanel } from "./hero/LetterPanel";
import { useHero } from "./hero/useHero";

const RESUME_URL = "https://drive.google.com/file/d/1pz--RMi6NUh7QNyf8AjPjEOoQGIWewbD/view";

const coreStack = ["Python", "Django", "FastAPI", "PyTorch", "React", "TypeScript", "Vue.js", "PostgreSQL", "Express", "MongoDB"];

const DownArrow = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
    className="flex-none"
  >
    <path d="M6 1.5V10.5M6 10.5L2 6.5M6 10.5L10 6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
  </svg>
);

export const Hero = () => {
  const hero = useHero();

  return (
    <section id="top">
      <LetterTiles hero={hero} />
      <div className="page pt-[clamp(24px,2.8vw,38px)] pb-[clamp(32px,3.8vw,52px)] phone:pt-4 phone:pb-5">
        <div className="flex flex-wrap-reverse items-start gap-x-[64px] gap-y-7 phone:gap-y-5">
          <div className="flex-[1.15_1_340px]">
            <p className="narrow text-[clamp(34px,3.8vw,54px)] leading-[0.98] text-balance phone:text-[28px]">
              I’m Ragav Vignes. I build web apps, the backends behind them, and AI models that run on a laptop.
            </p>
            <p className="mt-3.5 max-w-[560px] text-[18px] leading-[1.45] text-note phone:mt-2.5 phone:text-[15px]">
              Final-year B.E. CS student (2027) at Rajalakshmi Institute of Technology, Chennai.{" "}
              <strong>Press any letter above.</strong> Each one does something I’ve built.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 phone:mt-4 phone:gap-x-4">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-flex items-center no-underline hover:bg-cobalt hover:text-white"
              >
                Résumé
              </a>
              <CopyEmail className="tap text-[16px] text-cobalt underline underline-offset-4 hover:text-black phone:text-[14px]" />
              <a
                href="https://github.com/ragav2005"
                target="_blank"
                rel="noopener noreferrer"
                className="tap text-[16px] underline-offset-4 phone:text-[14px]"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/ragavvignes"
                target="_blank"
                rel="noopener noreferrer"
                className="tap text-[16px] underline-offset-4 phone:text-[14px]"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
          <LetterPanel hero={hero} />
        </div>

        {/* At-a-glance recruiter ledger */}
        <div
          id="glance"
          aria-label="At a glance summary"
          className="mt-[clamp(28px,3.2vw,42px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] border-2 border-black bg-white phone:mt-5"
        >
          <div className="p-4 phone:px-3 phone:py-2.5">
            <div className="text-[12px] font-bold tracking-[0.08em] text-note uppercase phone:text-[11px]">01 · Experience</div>
            <p className="mt-1 text-[16px] leading-[1.35] font-bold phone:text-[15px]">
              SWE Intern, National Informatics Centre
            </p>
            <p className="mt-0.5 text-[14px] text-note phone:text-[13px]">eProcurement team · 4 months (2025)</p>
            <a href="#internship" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold no-underline group phone:mt-1 phone:text-[13px]">
              <span className="underline underline-offset-4 group-hover:no-underline">Jump to NIC</span>
              <DownArrow />
            </a>
          </div>

          <div className="border-t-2 border-black p-4 desktop:border-t-0 desktop:border-l-2 phone:px-3 phone:py-2.5">
            <div className="text-[12px] font-bold tracking-[0.08em] text-note uppercase phone:text-[11px]">02 · Highlight AI Work</div>
            <p className="mt-1 text-[16px] leading-[1.35] font-bold phone:text-[15px]">trace-lane &amp; ternary-tool</p>
            <p className="mt-0.5 text-[14px] text-note phone:text-[13px]">0.794 IoU at 22.8 FPS · −38% size Qwen3</p>
            <a href="#work" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold no-underline group phone:mt-1 phone:text-[13px]">
              <span className="underline underline-offset-4 group-hover:no-underline">Jump to AI / ML</span>
              <DownArrow />
            </a>
          </div>

          <div className="border-t-2 border-black p-4 desktop:border-t-0 desktop:border-l-2 phone:px-3 phone:py-2.5">
            <div className="text-[12px] font-bold tracking-[0.08em] text-note uppercase phone:text-[11px]">03 · Highlight Web &amp; Infra</div>
            <p className="mt-1 text-[16px] leading-[1.35] font-bold phone:text-[15px]">SketchMate, ZipLinks, DevFlow, SerPy</p>
            <p className="mt-0.5 text-[14px] text-note phone:text-[13px]">Full-stack apps + PyPI ASGI framework</p>
            <a href="#web" className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold no-underline group phone:mt-1 phone:text-[13px]">
              <span className="underline underline-offset-4 group-hover:no-underline">Jump to Web</span>
              <DownArrow />
            </a>
          </div>

          <div className="border-t-2 border-black p-4 desktop:border-t-0 desktop:border-l-2 phone:px-3 phone:py-2.5">
            <div className="text-[12px] font-bold tracking-[0.08em] text-note uppercase phone:text-[11px]">Core Stack</div>
            <TagList items={coreStack} className="mt-2 phone:mt-1.5" />
          </div>
        </div>
      </div>
    </section>
  );
};
