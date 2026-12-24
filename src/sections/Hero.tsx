import { LetterTiles } from "./hero/LetterTiles";
import { LetterPanel } from "./hero/LetterPanel";
import { useHero } from "./hero/useHero";

export const Hero = () => {
  const hero = useHero();

  return (
    <section id="top">
      <LetterTiles hero={hero} />
      <div className="page flex flex-wrap-reverse items-end gap-x-[72px] gap-y-8 pt-[clamp(28px,3vw,44px)] pb-[clamp(48px,5vw,72px)] phone:gap-y-5 phone:pt-4 phone:pb-7">
        <div className="flex-[1.15_1_320px]">
          <p className="narrow text-[clamp(36px,4.2vw,60px)] leading-none text-balance phone:text-[28px]">
            I’m Ragav Vignes. I build web apps, the backends behind them, and AI models that run on a laptop.
          </p>
          <p className="mt-[18px] max-w-[560px] phone:mt-2.5">
            Final-year computer science student in Chennai, India. <strong>Press any letter above.</strong> Each one does
            something I’ve built.
          </p>
        </div>
        <LetterPanel hero={hero} />
      </div>
    </section>
  );
};
