import { useState } from "react";
import { ScoreBar } from "../components/ScoreBar";
import { TextLinks } from "../components/TextLinks";
import { shade, three, weight } from "../lib/values";

const grid = Array.from({ length: 160 }, (_, i) => ({
  x: (i % 16) * 40 + 2,
  y: Math.floor(i / 16) * 40 + 2,
  v: weight(i),
}));

const columns =
  "grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-x-[72px] gap-y-[clamp(36px,4vw,56px)]";

export const TernaryTool = () => {
  const [rounded, setRounded] = useState(true);

  return (
    <section className="on-dark bg-black text-white">
      <div className="page section-space">
        <div className={`${columns} items-center`}>
          <div>
            <h2 id="ternary-tool" className="section-title">
              A model made of −1,&nbsp;0&nbsp;and&nbsp;+1
            </h2>
            <p className="mt-7 max-w-[560px] phone:mt-3">
              ternary-tool takes Qwen3-0.6B, squeezes the weights in its layers down to three values, and trains it to
              call tools. The file comes out <strong>38% smaller</strong> than the usual 4-bit version and writes{" "}
              <strong>1.43 times as fast</strong> on four laptop threads.
            </p>
          </div>
          <div>
            <svg
              viewBox="0 0 640 400"
              role="img"
              aria-label="A grid of weights. Rounded, every square is black, white or empty."
              className="h-auto w-full"
            >
              {grid.map((c) => (
                <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="36" height="36" fill={rounded ? three(c.v, "#1F1F1F") : shade(c.v)} />
              ))}
            </svg>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="button" onClick={() => setRounded((v) => !v)} className="btn bg-white text-black">
                {rounded ? "Show them before rounding" : "Round to three values"}
              </button>
            </div>
          </div>
        </div>

        <div className={`${columns} mt-[clamp(48px,6.2vw,88px)] phone:mt-7 phone:gap-y-4`}>
          <div className="phone:contents">
            <h3 className="block-title mb-3 phone:hidden">Wrong tool names: from 148 to 0</h3>
            <p className="max-w-[560px] phone:hidden">
              A model squeezed this small can garble a name, writing{" "}
              <code className="font-code text-[17px]">calculatearea</code> for{" "}
              <code className="font-code text-[17px]">calculate_triangle_area</code>. I turned each request’s tool list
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
            <div className="flex flex-col gap-3.5">
              <ScoreBar label="Ternary, on its own" value="33.0%" width={33} fill="bg-line" track="bg-cell" />
              <ScoreBar label="Ternary, with the grammar" value="52.2%" width={52.2} fill="bg-tomato" track="bg-cell" strong />
              <ScoreBar label="4-bit version, for comparison" value="75.5%" width={75.5} fill="bg-line" track="bg-cell" />
            </div>
            <p className="mt-4 text-[17px] phone:mt-3 phone:text-[13px]">
              Tool calls answered correctly, BFCL v4, 1,040 prompts. The 4-bit model still leads on accuracy. What’s left
              is mostly wrong argument values, which a grammar can’t fix.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
