import { useState } from "react";
import { SectionEyebrow, TagList } from "../components/Meta";
import { ScoreBar } from "../components/ScoreBar";
import { TextLinks } from "../components/TextLinks";
import { shade, three, weight } from "../lib/values";

const grid = Array.from({ length: 160 }, (_, i) => ({
  x: (i % 16) * 40 + 2,
  y: Math.floor(i / 16) * 40 + 2,
  v: weight(i),
}));

const columns =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-x-[64px] gap-y-[clamp(32px,4vw,48px)]";

export const TernaryTool = () => {
  const [rounded, setRounded] = useState(true);

  return (
    <section id="ternary-tool" className="on-dark bg-black text-white">
      <div className="page section-space desktop:py-16">
        <SectionEyebrow
          index="03"
          label="ternary-tool · AI / Quantization"
          meta="Qwen3-0.6B · BFCL v4"
          dark
        />

        <div className={`${columns} items-center`}>
          <div>
            <h2 className="section-title desktop:text-[76px]">
              A model made of −1,&nbsp;0&nbsp;and&nbsp;+1
            </h2>
            <p className="mt-5 max-w-[560px] phone:mt-3">
              ternary-tool takes Qwen3-0.6B, squeezes the weights in its layers down to three values, and trains it to
              call tools. The file comes out <strong>38% smaller</strong> than the usual 4-bit version and writes{" "}
              <strong>1.43 times as fast</strong> on four laptop threads.
            </p>
            <TagList
              dark
              items={["Python", "PyTorch", "Ternary Quantization", "Grammar Decoding", "BFCL v4"]}
              className="mt-4 phone:hidden"
            />
          </div>
          <div>
            <svg
              viewBox="0 0 640 400"
              role="img"
              aria-label="A grid of weights. Rounded, every square is black, white or empty."
              className="h-auto w-full border-2 border-white/25"
            >
              {grid.map((c) => (
                <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="36" height="36" fill={rounded ? three(c.v, "#1F1F1F") : shade(c.v)} />
              ))}
            </svg>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="button" onClick={() => setRounded((v) => !v)} className="btn bg-white text-black hover:bg-pink hover:text-black">
                {rounded ? "Show them before rounding" : "Round to three values"}
              </button>
              <span className="text-[14px] text-white/75">
                {rounded ? "Showing rounded ternary weights (−1, 0, +1)." : "Showing continuous weights before rounding."}
              </span>
            </div>
          </div>
        </div>

        <div className={`${columns} mt-12 border-t-2 border-white/30 pt-9 phone:mt-6 phone:border-t-0 phone:pt-0 phone:gap-y-4`}>
          <div className="phone:contents">
            <h3 className="block-title mb-3 phone:hidden">Wrong tool names: from 148 to 0</h3>
            <p className="max-w-[560px] phone:hidden">
              A model squeezed this small can garble a name, writing{" "}
              <code className="font-code text-[0.88em]">calculatearea</code> for{" "}
              <code className="font-code text-[0.88em]">calculate_triangle_area</code>. I turned each request’s tool list
              into a grammar it has to follow, and on the simple test set every wrong name disappeared.
            </p>
            <TextLinks
              className="mt-5 phone:order-last phone:mt-0"
              links={[
                ["Code and full results", "https://github.com/ragav2005/ternary-tool"],
                ["Model on Hugging Face", "https://huggingface.co/ragavvignes/qwen3-0.6b-ternary-tool-calling"],
              ]}
            />
          </div>
          <div>
            <div className="flex flex-col gap-3.5 phone:gap-2.5">
              <ScoreBar label="Ternary, on its own" value="33.0%" width={33} fill="bg-line" track="bg-cell" />
              <ScoreBar label="Ternary + grammar (+19.2 pts)" value="52.2%" width={52.2} fill="bg-tomato" track="bg-cell" strong />
              <ScoreBar label="4-bit version, for comparison" value="75.5%" width={75.5} fill="bg-line" track="bg-cell" />
            </div>
            <p className="mt-4 text-[15px] text-white/80 phone:mt-3 phone:text-[13px]">
              BFCL v4, 1,040 prompts. Grammar decoding lifted accuracy <strong>+19.2 pts</strong> (33.0% → 52.2%) while
              keeping the model <strong>38% smaller</strong> and <strong>1.43× faster</strong> than 4-bit (75.5%).
              Remaining errors are mostly wrong argument values — a capacity limit a grammar can’t fix.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
