import letters from "../data/letters.json";

type Digit = "0" | "2" | "3" | "4" | "5" | "6" | "7";

const years = [
  {
    year: "2023",
    title: "Started my B.E.",
    text: "Computer science at Rajalakshmi Institute of Technology, Chennai.",
    block: "h-[80px] bg-pink",
    ink: "fill-cobalt",
    width: "tablet:w-[44%]",
  },
  {
    year: "2024",
    title: "Went full stack",
    text: "Took web apps from the first React screen to the API and database behind it.",
    block: "h-[140px] bg-tomato",
    ink: "fill-black",
    width: "tablet:w-[56%]",
  },
  {
    year: "2025",
    title: "National Informatics Centre",
    text: "Intern on the eProcurement team.",
    block: "h-[210px] bg-mint",
    ink: "fill-black",
    width: "tablet:w-[68%]",
  },
  {
    year: "2026",
    title: "Went deep on AI",
    text: "Learned how models work by training and shrinking my own, then released them.",
    block: "h-[295px] bg-cobalt",
    ink: "fill-white",
    width: "tablet:w-[84%]",
  },
  {
    year: "2027",
    title: "Graduating",
    text: "Still being built.",
    block: "h-[400px] border-4 border-dashed border-black",
    ink: "fill-black",
    width: "tablet:w-full",
  },
];

export const Timeline = () => (
  <section id="so-far" className="page pb-[clamp(56px,7vw,96px)] phone:pb-10">
    <h2 className="section-title desktop:text-[64px]">So far</h2>
    <div className="mt-[clamp(28px,3vw,40px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] items-end gap-x-[clamp(12px,1.2vw,18px)] gap-y-12 tablet:grid-cols-1 tablet:gap-[30px] phone:mt-4 phone:gap-4">
      {years.map((y) => (
        <div key={y.year} className="flex min-w-0 flex-col justify-end">
          <h3 className="mb-1.5 text-[26px] leading-[1.15] font-bold phone:mb-0.5 phone:text-[18px]">{y.title}</h3>
          <p className="mb-[18px] max-w-[290px] text-[18px] phone:mb-1.5 phone:max-w-none phone:text-[14px]">{y.text}</p>
          <div
            role="img"
            aria-label={y.year}
            className={`flex gap-[5px] p-3.5 tablet:h-[92px] phone:h-11 phone:p-1.5 ${y.block} ${y.width}`}
          >
            {[...y.year].map((digit, i) => (
              <svg
                key={i}
                viewBox="0 0 100 200"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full min-w-0 flex-1"
              >
                <path d={letters.paths[digit as Digit]} className={y.ink} />
              </svg>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);
