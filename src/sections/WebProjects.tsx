import { useState } from "react";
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

const shot = "aspect-video w-full object-cover object-left-top";
const bigTitle = "narrow mb-3 text-[clamp(44px,5vw,72px)] leading-[0.95] phone:-order-2 phone:mb-0 phone:text-[34px]";
const split = "mt-[clamp(64px,8vw,120px)] flex items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 phone:mt-9 phone:gap-y-3 phone:flex-col phone:flex-nowrap phone:items-stretch";

export const WebProjects = () => {
  const [index, setIndex] = useState(0);
  const screen = screens[index];

  return (
    <section className="page section-space">
      <h2 className="section-title">Things I’ve built for the web</h2>

      <article id="sketchmate" className="mt-16 phone:mt-5 phone:flex phone:flex-col phone:gap-y-3">
        <img
          src="/images/sketchmate.jpg"
          alt="A SketchMate board with a login flowchart, a house, sticky notes and a teammate’s cursor"
          className="aspect-video w-full border-2 border-black object-cover object-top phone:-order-1"
        />
        <div className="mt-6 flex flex-wrap gap-x-[72px] gap-y-3 phone:contents">
          <h3 className="flex-[1_1_300px] text-[40px] leading-[1.1] font-bold phone:-order-2 phone:flex-none phone:text-[28px]">SketchMate</h3>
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
            <TextLinks
              links={[
                ["Open SketchMate", "https://thesketchmate.vercel.app/"],
                ["Code", "https://github.com/ragav2005/SketchMate"],
              ]}
            />
          </div>
        </div>
      </article>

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
          <h3 className={bigTitle}>ZipLinks</h3>
          <p className="mb-[18px] phone:mb-0">
            One short link that opens a different page in each country. Visitors from India land on the .in store,
            Germany on the .de store, and everyone else on .com.
          </p>
          <p className="phone:hidden">
            It sends visitors on first and counts the click afterwards. If finding the country takes over two seconds,
            they get the default page. A link pasted before signing up is still there afterwards.
          </p>
          <p className="mt-[18px] text-[18px] phone:hidden">React and TypeScript, with an Express and MongoDB API.</p>
          <TextLinks
            links={[
              ["Open ZipLinks", "https://zip-links.vercel.app/"],
              ["Code", "https://github.com/ragav2005/zip-links"],
            ]}
          />
        </div>
      </article>

      <article id="devflow" className={`${split} flex-wrap-reverse`}>
        <div className="min-w-0 flex-[1_1_320px] phone:contents">
          <h3 className={bigTitle}>DevFlow</h3>
          <p className="mb-3 phone:mb-0">
            Write and run code in 10 languages without installing anything, then share it in a snippet library where
            people can star and discuss it.
          </p>
          <p className="phone:hidden">
            JavaScript runs in a sealed-off frame in your own browser. An endless loop is stopped after five seconds, and
            the page never freezes.
          </p>
          <TextLinks
            links={[
              ["Open DevFlow", "https://devflow-editor.vercel.app/"],
              ["Code", "https://github.com/ragav2005/dev-flow"],
            ]}
          />
        </div>
        <div className="min-w-0 flex-[1.45_1_340px] phone:-order-1 phone:flex-none">
          <img src="/images/devflow.jpg" alt="DevFlow editor with JavaScript on the left and its output on the right" className={shot} />
        </div>
      </article>

      <article className="mt-[clamp(48px,6.2vw,88px)] phone:mt-9 flex flex-row-reverse flex-wrap items-center gap-x-[72px] gap-y-8 phone:gap-y-3 phone:flex-col phone:flex-nowrap phone:items-stretch">
        <div className="flex-[1_1_340px] phone:contents">
          <h3 className="mb-2 text-[40px] leading-[1.1] font-bold phone:-order-2 phone:mb-0 phone:text-[28px]">SerPy</h3>
          <p>
            A Python web framework I built from scratch, in under 200 lines. I wrote the routing, path parameters and
            middleware myself, and it runs on any ASGI server such as Uvicorn.
          </p>
          <p className="mt-3 phone:hidden">
            It’s on PyPI as serpy-rest, so one install gets you started. Routers keep bigger apps tidy.
          </p>
          <TextLinks
            links={[
              ["PyPI", "https://pypi.org/project/serpy-rest/"],
              ["Code", "https://github.com/ragav2005/SerPy"],
            ]}
          />
        </div>
        <pre className="min-w-0 flex-[1_1_340px] overflow-x-auto bg-mint p-7 font-code text-[16px] leading-[1.6] phone:-order-1 phone:flex-none phone:p-4 phone:text-[12px] phone:whitespace-pre-wrap">
          {snippet}
        </pre>
      </article>
    </section>
  );
};
