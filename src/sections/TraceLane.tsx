import { useState } from "react";
import masks from "../data/road-masks.json";
import { ScoreBar } from "../components/ScoreBar";
import { TextLinks } from "../components/TextLinks";

const frames = [
  {
    file: "street-market",
    name: "Market street",
    alt: "A street of colourful flats and parked autos, with no lane markings",
  },
  {
    file: "street-bend",
    name: "Unmarked bend",
    alt: "A bare road curving past trees and a low concrete divider",
  },
  { file: "street-highway", name: "Highway", alt: "A marked highway cut through red rock" },
] as const;

export const TraceLane = () => {
  const [index, setIndex] = useState(0);
  const [road, setRoad] = useState(true);
  const [lane, setLane] = useState(true);
  const frame = frames[index];
  const mask = masks.files[frame.file];

  return (
    <section id="work" className="page section-space desktop:py-20">
      <div className="flex flex-wrap items-end justify-between gap-x-[72px] gap-y-6">
        <h2 id="trace-lane" className="section-title flex-[1_1_340px] desktop:text-[72px]">
          Finding the lane when nobody painted one
        </h2>
        <p className="max-w-[540px] flex-[1_1_340px]">
          On many Indian roads the lane markings have faded, or were never there. trace-lane works from one idea:{" "}
          <strong>the path a car drove is its lane, and ground that looks like that path is road.</strong>
          <span className="phone:hidden">
            {" "}
            That rule labelled 49,182 dashcam frames, with no hand-drawn training masks. A small model learned the rest.
          </span>
        </p>
      </div>

      <div className="relative mt-14 aspect-[960/544] desktop:mt-12 desktop:aspect-[7/2] phone:mt-5 overflow-hidden bg-black">
        <img src={`/images/${frame.file}.jpg`} alt={frame.alt} className="h-full w-full object-cover object-bottom" />
        <svg viewBox={masks.viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
          {road && <path d={mask.road} className="fill-cobalt" fillOpacity="0.42" />}
          {lane && <path d={mask.lane} className="fill-tomato" fillOpacity="0.92" />}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-4 phone:mt-2 phone:gap-y-2">
        <div role="group" aria-label="Choose a street" className="flex flex-wrap gap-2 phone:gap-1.5">
          {frames.map((f, i) => (
            <button
              key={f.file}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className="toggle aria-pressed:bg-black aria-pressed:text-white"
            >
              {f.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Choose what the model shows" className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setRoad((v) => !v)} aria-pressed={road} className="toggle flex items-center gap-2.5">
            <span aria-hidden="true" className={`h-[18px] w-[18px] border-2 border-cobalt ${road ? "bg-cobalt" : "bg-white"}`} />
            Road
          </button>
          <button type="button" onClick={() => setLane((v) => !v)} aria-pressed={lane} className="toggle flex items-center gap-2.5">
            <span aria-hidden="true" className={`h-[18px] w-[18px] border-2 border-tomato ${lane ? "bg-tomato" : "bg-white"}`} />
            My lane
          </button>
        </div>
      </div>

      <div className="mt-[72px] desktop:mt-14 phone:mt-7 phone:gap-y-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-x-[72px] gap-y-[clamp(36px,4vw,56px)]">
        <div>
          <h3 className="block-title mb-5 phone:mb-3">How well it finds the road</h3>
          <div className="flex flex-col gap-3.5">
            <ScoreBar label="trace-lane, automatic labels" value="0.794" width={79.4} fill="bg-cobalt" track="bg-track" strong />
            <ScoreBar label="Trained on 6,993 hand-labelled Indian images" value="0.783" width={78.3} fill="bg-bar" track="bg-track" />
            <ScoreBar label="Trained on European streets" value="0.602" width={60.2} fill="bg-bar" track="bg-track" />
          </div>
          <p className="mt-4 text-[17px] text-note phone:hidden">
            Road IoU on 197 test frames, same network each time.
          </p>
        </div>
        <div className="phone:hidden">
          <h3 className="block-title mb-3">Built for the edge</h3>
          <p>
            No server and no GPU. On my laptop’s processor each frame takes about <strong>44 milliseconds</strong>, so it
            reads the road live at 22.8 frames a second. A small embedded board is next.
          </p>
        </div>
        <div>
          <h3 className="block-title mb-3 phone:hidden">Try it</h3>
          <TextLinks
            className="flex-col items-start phone:flex-row phone:gap-x-5"
            links={[
              ["Code on GitHub", "https://github.com/ragav2005/trace-lane"],
              ["Model on Hugging Face", "https://huggingface.co/ragavvignes/trace-lane"],
              ["The automatic labels", "https://huggingface.co/datasets/ragavvignes/trace-lane-labels"],
            ]}
          />
        </div>
      </div>
    </section>
  );
};
