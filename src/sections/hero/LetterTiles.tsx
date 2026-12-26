import type { ComponentProps, ReactNode } from "react";
import letters from "../../data/letters.json";
import { three, shade, weight } from "../../lib/values";
import { squares } from "./squares";
import type { HeroState } from "./useHero";

type TileProps = ComponentProps<"div"> & {
  hero: HeroState;
  index: number;
  color: string;
  label: string;
  art: ReactNode;
};

const Tile = ({ hero, index, color, label, art, children, ...rest }: TileProps) => {
  const active = hero.active === index;
  const whiteboard = index === 3 && active;

  return (
    <div
      {...rest}
      className={`relative min-w-0 shrink basis-0 transition-[flex-grow] duration-[450ms] ease-[cubic-bezier(.3,1.3,.5,1)] motion-reduce:transition-none ${
        active ? "grow-[2.1]" : "grow hover:grow-[1.25]"
      } ${color}`}
    >
      <div className="absolute inset-x-[clamp(5px,1vw,14px)] inset-y-[clamp(10px,1.4vw,20px)]">
        <svg viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          {art}
        </svg>
      </div>
      <button
        type="button"
        onClick={() => hero.pick(index)}
        aria-pressed={active}
        aria-label={label}
        className={`letter-focus absolute inset-0 h-full w-full bg-transparent ${
          whiteboard ? "cursor-crosshair touch-none" : "cursor-pointer"
        }`}
      />
      {children}
    </div>
  );
};

const docLines = [84, 72, 80, 52, 84, 68, 82, 76, 62, 84, 74, 82, 58, 80].map((width, i) => ({
  width,
  y: (8 + i * 13.6).toFixed(1),
  delay: `${[12, 20, 28, 37, 45, 53, 61, 69, 78, 86, 94, 102, 110, 119][i] / 100}s`,
  found: [1, 4, 8, 12].includes(i),
}));

const cells = letters.ternaryLetterA.cells.flatMap((row, r) =>
  [...row].flatMap((on, c) =>
    on === "1"
      ? [{ x: ((c * 100) / 12 + 0.45).toFixed(2), y: ((r * 200) / 24 + 0.45).toFixed(2), v: weight(r * 12 + c) }]
      : [],
  ),
);

const route = "M83 60C83 28 74 14 52 14C27 14 17 40 17 100C17 160 27 186 50 186C70 186 83 172 83 150V113H58";

export const LetterTiles = ({ hero }: { hero: HeroState }) => {
  const { scanRun, sentRun, rounded, strokes } = hero;
  const { stripes } = squares(hero.nums);

  return (
    <h1
      aria-label="Ragav Vignes"
      className="relative z-0 flex h-[clamp(240px,28vw,400px)] overflow-hidden border-y-2 border-black phone:h-[clamp(170px,46vw,220px)]"
    >
      <div className="contents">
        <Tile
          hero={hero}
          index={0}
          color="bg-pink"
          label="R: a letter that reads a document"
          art={
            <>
              <defs>
                <clipPath id="clipR">
                  <path d={letters.paths.R} />
                </clipPath>
              </defs>
              <g clipPath="url(#clipR)">
                <rect width="100" height="200" className="fill-cobalt" />
                {docLines.map((line) => (
                  <rect
                    key={`${line.y}-${line.found ? scanRun : 0}`}
                    x="8"
                    y={line.y}
                    width={line.width}
                    height="5"
                    fill={line.found ? "#FF5533" : "#FFFFFF"}
                    className={line.found && scanRun ? "animate-found motion-reduce:animate-none" : undefined}
                    style={{ animationDelay: line.delay }}
                  />
                ))}
                {scanRun > 0 && (
                  <rect key={scanRun} x="0" y="-30" width="100" height="16" className="animate-sweep fill-mint motion-reduce:animate-none" />
                )}
              </g>
            </>
          }
        />
        <Tile
          hero={hero}
          index={1}
          color="bg-black"
          label="A: a letter rounded to three values"
          art={cells.map((cell) => (
            <rect
              key={`${cell.x}-${cell.y}`}
              x={cell.x}
              y={cell.y}
              width="7.4"
              height="7.4"
              fill={rounded ? three(cell.v) : shade(cell.v)}
            />
          ))}
        />
        <Tile
          hero={hero}
          index={2}
          color="bg-mint"
          label="G: a letter that sends a request"
          art={
            <>
              <path d={letters.paths.G} fill="#000000" />
              <path d={route} fill="none" stroke="#4A4A4A" strokeWidth="4.5" />
              <path
                key={`route-${sentRun}`}
                d={route}
                pathLength="100"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeDasharray="100 100"
                className={sentRun ? "animate-route motion-reduce:animate-none" : undefined}
              />
              <path
                key={`dot-${sentRun}`}
                d={route}
                pathLength="100"
                fill="none"
                stroke="#FF5533"
                strokeWidth="13"
                strokeDasharray="7 200"
                strokeDashoffset="8"
                className={sentRun ? "animate-dot motion-reduce:animate-none" : undefined}
              />
            </>
          }
        />
      </div>
      <div className="contents">
        <Tile
          hero={hero}
          index={3}
          color="bg-tomato"
          label="A: a letter you can draw on"
          onPointerDown={hero.penDown}
          onPointerMove={hero.penMove}
          onPointerUp={hero.penUp}
          onPointerLeave={hero.penUp}
          onPointerCancel={hero.penUp}
          art={
            <>
              <defs>
                <clipPath id="clipA">
                  <path d={letters.paths.A} />
                </clipPath>
              </defs>
              <path d={letters.paths.A} fill="#FFFFFF" />
              <g clipPath="url(#clipA)">
                {strokes.map((stroke, i) => (
                  <path
                    key={i}
                    d={stroke.d}
                    fill="none"
                    stroke={stroke.c}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </g>
            </>
          }
        >
          {hero.active === 3 && !hero.touched && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[7%] left-1/2 z-[1] -translate-x-1/2 -rotate-3 bg-black px-3 py-1.5 text-[clamp(12px,1.5vw,22px)] leading-[1.15] font-bold whitespace-nowrap text-white phone:bottom-[6%] phone:px-2 phone:py-1 phone:text-[11px]"
            >
              Draw on me
            </span>
          )}
        </Tile>
        <Tile
          hero={hero}
          index={4}
          color="bg-cobalt"
          label="V: a letter that runs code"
          art={
            <>
              <defs>
                <clipPath id="clipV">
                  <path d={letters.paths.V} />
                </clipPath>
              </defs>
              <path d={letters.paths.V} fill="#FFB9D8" />
              <g clipPath="url(#clipV)">
                {stripes.map((s, i) => (
                  <rect key={i} x="0" y={s.y} width="100" height={s.h} fill={s.f} />
                ))}
              </g>
            </>
          }
        />
      </div>
    </h1>
  );
};
