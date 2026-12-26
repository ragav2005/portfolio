import type { ReactNode } from "react";
import { squares } from "./squares";
import type { Destination, HeroState } from "./useHero";

const addresses: Record<Destination, string> = {
  India: "From India it opens store.example.in",
  Germany: "From Germany it opens store.example.de",
  "Anywhere else": "From anywhere else it opens store.example.com",
};

type PanelProps = {
  title: string;
  text: ReactNode;
  children: ReactNode;
  link: [label: string, href: string];
};

const Panel = ({ title, text, children, link }: PanelProps) => (
  <div>
    <h2 className="mb-1.5 text-[26px] leading-[1.15] font-bold phone:text-[20px]">{title}</h2>
    <p className="mb-3.5 max-w-[520px] phone:mb-2">{text}</p>
    <div className="flex min-h-12 flex-wrap items-center gap-x-6 gap-y-2.5 phone:gap-x-4 phone:gap-y-1.5">
      {children}
      <a href={link[1]} className="tap">
        {link[0]}
      </a>
    </div>
  </div>
);

export const LetterPanel = ({ hero }: { hero: HeroState }) => {
  const { output } = squares(hero.nums);

  const panels = [
    <Panel
      title="This one reads documents"
      text={
        <>
          As an intern I built screens that pull the key details out of whatever people upload.{" "}
          <strong>{hero.reading ? "Reading." : "It found four details."}</strong>
        </>
      }
      link={["See the internship", "#internship"]}
    >
      <button type="button" onClick={hero.read} className="btn">
        Read it again
      </button>
    </Panel>,
    <Panel
      title="This one is made of three values"
      text={
        hero.rounded
          ? "Every square is −1, 0 or +1. I squeezed a language model the same way, so it fits on a laptop."
          : "These are the smooth values, before rounding. They look richer, and take far more space."
      }
      link={["See the model", "#ternary-tool"]}
    >
      <button type="button" onClick={hero.toggleRounded} className="btn">
        {hero.rounded ? "Show it before rounding" : "Round it"}
      </button>
    </Panel>,
    <Panel
      title="This one answers a request"
      text={
        <>
          One short link, opened from a different country each time.{" "}
          <strong>{hero.sending ? "Sending." : `${addresses[hero.go]}.`}</strong>
        </>
      }
      link={["See ZipLinks", "#ziplinks"]}
    >
      {(Object.keys(addresses) as Destination[]).map((to) => (
        <button key={to} type="button" onClick={() => hero.send(to)} className="btn">
          {to}
        </button>
      ))}
    </Panel>,
    <Panel
      title="This one is a whiteboard"
      text="Draw on the letter with your mouse or finger. I built a shared one that a whole team can use at once."
      link={["See SketchMate", "#sketchmate"]}
    >
      <button type="button" onClick={hero.wipe} className="btn">
        Wipe it clean
      </button>
    </Panel>,
    <Panel
      title="This one runs code"
      text="Change the numbers. The stripes in the letter are the results, drawn to scale."
      link={["See DevFlow", "#devflow"]}
    >
      <label className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-code text-[17px]">
        [
        <input
          type="text"
          value={hero.nums}
          onChange={(e) => hero.setNums(e.target.value)}
          aria-label="Numbers, separated by commas"
          className="min-h-11 w-[190px] border-2 border-black px-2.5"
        />
        ].map(n =&gt; n * n)
      </label>
      <span className="font-code text-[17px] font-bold">{output}</span>
    </Panel>,
  ];

  return (
    <div aria-live="polite" className="min-h-[210px] flex-[1_1_320px] border-t-[6px] border-black pt-[18px] phone:min-h-[148px] phone:border-t-4 phone:pt-2.5">
      {panels[hero.active]}
    </div>
  );
};
