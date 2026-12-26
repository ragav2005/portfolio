import { useState } from "react";
import { SectionEyebrow, TagList } from "../components/Meta";
import { TextLinks } from "../components/TextLinks";

const screens = [
  {
    file: "ziplinks-home",
    name: "Home",
    alt: "ZipLinks home page: a signpost sends visitors from India, Germany and everywhere else to different stores",
  },
  {
    file: "ziplinks-country-rules",
    name: "Country rules",
    alt: "A geo link with separate pages for India, Germany, Japan and everyone else",
  },
  { file: "ziplinks-dashboard", name: "Dashboard", alt: "A dashboard with clicks, unique visitors and devices" },
];

const snippet = `pip install serpy-rest

from serpy import SerPy, Response

app = SerPy()

@app.route("/hello/{name}")
async def hello(request, name):
    return Response({"message": f"Hello, {name}!"})`;

const shot = "aspect-video w-full border-2 border-black object-cover object-left-top";
const bigTitle = "narrow mb-3 text-[clamp(44px,5vw,72px)] leading-[0.95] phone:-order-2 phone:mb-0 phone:text-[34px]";
const split =
  "mt-[clamp(56px,7vw,96px)] flex items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 border-t-2 border-black pt-[clamp(40px,5vw,64px)] phone:mt-9 phone:flex-col phone:flex-nowrap phone:items-stretch phone:gap-y-3 phone:pt-7";

export const WebProjects = () => {
  const [index, setIndex] = useState(0);
  const screen = screens[index];

  return (
    <section id="web" className="page section-space desktop:py-16">
      <SectionEyebrow
        index="04"
        label="Web, Backend & Infrastructure"
      />
      <h2 className="section-title desktop:text-[72px]">Things I’ve built for the web</h2>

      {/* SketchMate — wide lead */}
      <article id="sketchmate" className="mt-12 phone:mt-5 phone:flex phone:flex-col phone:gap-y-3">
        <img
          src="/images/sketchmate.jpg"
          alt="A SketchMate board with a login flowchart, a house, sticky notes and a teammate’s cursor"
          className="aspect-video w-full border-2 border-black object-cover object-top phone:-order-1"
        />
        <div className="mt-6 flex flex-wrap gap-x-[72px] gap-y-3 phone:contents">
          <div className="flex-[1_1_280px] phone:contents">
            <div className="mb-1.5 flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] text-note uppercase phone:-order-3 phone:mb-0">
              <span className="inline-block h-2.5 w-2.5 flex-none bg-tomato" aria-hidden="true" />
              <span>04.1 · Collaborative AI App</span>
            </div>
            <h3 className="text-[40px] leading-[1.1] font-bold phone:-order-2 phone:text-[28px]">SketchMate</h3>
          </div>
          <div className="max-w-[720px] flex-[2_1_340px] phone:flex-none">
            <p>
              A shared whiteboard you can talk to. Type “draw a login flowchart” and one appears, while your team keeps
              drawing.
              <span className="phone:hidden">
                {" "}
                The AI only decides what goes on the board. My code works out where, because language models are poor at
                pixel positions.
              </span>
            </p>
            <TagList items={["Real-time Canvas", "LLM", "Deterministic Layout"]} className="mt-3.5 phone:hidden" />
            <TextLinks
              className="mt-3"
              links={[
                ["Open SketchMate", "https://thesketchmate.vercel.app/"],
                ["Code", "https://github.com/ragav2005/SketchMate"],
              ]}
            />
          </div>
        </div>
      </article>

      {/* ZipLinks — media left, text right */}
      <article id="ziplinks" className={`${split} flex-wrap`}>
        <div className="min-w-0 flex-[1.45_1_340px] phone:-order-1 phone:flex-none">
          <img src={`/images/${screen.file}.jpg`} alt={screen.alt} className={shot} />
          <div role="group" aria-label="Choose a ZipLinks screen" className="mt-3 flex flex-wrap items-center gap-2">
            {screens.map((s, i) => (
              <button
                key={s.file}
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                className="toggle aria-pressed:bg-black aria-pressed:text-white"
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_320px] phone:contents">
          <div className="mb-2 flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] text-note uppercase phone:-order-3 phone:mb-0">
            <span className="inline-block h-2.5 w-2.5 bg-cobalt" aria-hidden="true" />
            <span>04.2 · Geo-Routing URL Shortener</span>
          </div>
          <h3 className={bigTitle}>ZipLinks</h3>
          <p className="mb-[18px] phone:mb-0">
            One short link that opens a different page in each country. Visitors from India land on the .in store,
            Germany on the .de store, and everyone else on .com.
          </p>
          <p className="phone:hidden">
            It sends visitors on first and counts the click afterwards. If finding the country takes over two seconds,
            they get the default page. A link pasted before signing up is still there afterwards.
          </p>
          <TagList items={["React", "TypeScript", "Express", "MongoDB"]} className="mt-4 phone:hidden" />
          <TextLinks
            className="mt-3"
            links={[
              ["Open ZipLinks", "https://zip-links.vercel.app/"],
              ["Code", "https://github.com/ragav2005/zip-links"],
            ]}
          />
        </div>
      </article>

      {/* DevFlow — text left, media right (original opposite layout) */}
      <article id="devflow" className={`${split} flex-wrap-reverse`}>
        <div className="min-w-0 flex-[1_1_320px] phone:contents">
          <div className="mb-2 flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] text-note uppercase phone:-order-3 phone:mb-0">
            <span className="inline-block h-2.5 w-2.5 bg-black" aria-hidden="true" />
            <span>04.3 · Sandboxed Code Runner</span>
          </div>
          <h3 className={bigTitle}>DevFlow</h3>
          <p className="mb-3 phone:mb-0">
            Write and run code in 10 languages without installing anything, then share it in a snippet library where
            people can star and discuss it.
          </p>
          <p className="phone:hidden">
            JavaScript runs in a sealed-off frame in your own browser. An endless loop is stopped after five seconds, and
            the page never freezes.
          </p>
          <TagList items={["10 Languages", "Sandboxed Iframe", "Snippet Library"]} className="mt-4 phone:hidden" />
          <TextLinks
            className="mt-3"
            links={[
              ["Open DevFlow", "https://devflow-editor.vercel.app/"],
              ["Code", "https://github.com/ragav2005/dev-flow"],
            ]}
          />
        </div>
        <div className="min-w-0 flex-[1.45_1_340px] phone:-order-1 phone:flex-none">
          <img
            src="/images/devflow.jpg"
            alt="DevFlow editor with JavaScript on the left and its output on the right"
            className={shot}
          />
        </div>
      </article>

      {/* SerPy — code left, text right (original layout) */}
      <article
        id="serpy"
        className="mt-[clamp(48px,6vw,84px)] flex flex-row-reverse flex-wrap items-center gap-x-[72px] gap-y-8 border-t-2 border-black pt-[clamp(40px,5vw,64px)] phone:mt-9 phone:flex-col phone:flex-nowrap phone:items-stretch phone:gap-y-3 phone:pt-7"
      >
        <div className="flex-[1_1_340px] phone:contents">
          <div className="mb-2 flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] text-note uppercase phone:-order-3 phone:mb-0">
            <span className="inline-block h-2.5 w-2.5 border border-black bg-mint" aria-hidden="true" />
            <span>04.4 · Python ASGI Package (PyPI)</span>
          </div>
          <h3 className="mb-2 text-[40px] leading-[1.1] font-bold phone:-order-2 phone:mb-0 phone:text-[28px]">SerPy</h3>
          <p>
            A Python web framework I built from scratch, in under 200 lines. I wrote the routing, path parameters and
            middleware myself, and it runs on any ASGI server such as Uvicorn.
          </p>
          <p className="mt-3 phone:hidden">
            It’s on PyPI as serpy-rest, so one install gets you started. Routers keep bigger apps tidy.
          </p>
          <TagList items={["Python", "ASGI", "Uvicorn", "PyPI"]} className="mt-4 phone:hidden" />
          <TextLinks
            className="mt-3"
            links={[
              ["PyPI", "https://pypi.org/project/serpy-rest/"],
              ["Code", "https://github.com/ragav2005/SerPy"],
            ]}
          />
        </div>
        <pre className="min-w-0 flex-[1_1_340px] overflow-x-auto border-2 border-black bg-mint p-7 font-code text-[16px] leading-[1.6] phone:-order-1 phone:flex-none phone:p-3.5 phone:text-[11px] phone:leading-[1.55]">
          {snippet}
        </pre>
      </article>
    </section>
  );
};
