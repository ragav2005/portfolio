import { SectionEyebrow } from "../components/Meta";

const projects: {
  title: string;
  swatch: string;
  category: string;
  text: string;
  links: [string, string][];
}[] = [
  {
    title: "SkillScan",
    swatch: "bg-cobalt",
    category: "Web App",
    text: "Drop in your résumé and the job you want. It scores the match on five things, from ATS fit to tone, and gives tips for each one.",
    links: [
      ["Live", "https://skill-scan-resume.vercel.app/"],
      ["Code", "https://github.com/ragav2005/resume-analyzer-ai"],
    ],
  },
  {
    title: "Bus tracking",
    swatch: "bg-mint border border-black",
    category: "Backend API",
    text: "Built for a college bus fleet. Each bus reports its position, and the API works out its next stop, average speed, and arrival time. Django REST, made for a Flutter app.",
    links: [["Code", "https://github.com/ragav2005/drf-api"]],
  },
  {
    title: "eCourts Case Insight",
    swatch: "bg-pink border border-black",
    category: "Full-Stack",
    text: "Looks up public Indian court cases and turns the messy pages into one clean record, with a dashboard on top. FastAPI and React.",
    links: [["Code", "https://github.com/ragav2005/ECourt-Scraper"]],
  },
  {
    title: "Drive on WhatsApp",
    swatch: "bg-black",
    category: "Automation",
    text: "Send “LIST /Invoices” on WhatsApp and get your Google Drive files back. It can move, rename, upload, and summarise them too. Built in n8n.",
    links: [["Workflow", "https://github.com/ragav2005/Google-Drive-Assistant"]],
  },
];

export const MoreProjects = () => (
  <section id="more">
    <div className="page pb-[clamp(56px,7vw,96px)] phone:pb-10">
      <SectionEyebrow
        index="05"
        label="Archives"
        meta="Earlier work"
      />
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 phone:flex-nowrap">
        <h2 className="section-title desktop:text-[60px] phone:text-[32px]">More things I’ve made</h2>
        <a
          href="https://github.com/ragav2005?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="tap flex-none text-[17px] whitespace-nowrap phone:text-[13px]"
        >
          <span className="phone:hidden">Browse all repos on GitHub →</span>
          <span className="hidden phone:inline">All repos →</span>
        </a>
      </div>

      <div className="border-t-2 border-black">
        {projects.map((p) => (
          <article
            key={p.title}
            className="grid grid-cols-1 items-center gap-x-6 gap-y-2.5 border-b-2 border-black py-5 transition-colors hover:bg-track/45 desktop:grid-cols-[minmax(0,260px)_minmax(0,1fr)_auto] phone:py-4"
          >
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className={`mt-1.5 h-4 w-4 flex-none ${p.swatch}`} />
              <div>
                <h3 className="text-[22px] leading-[1.15] font-bold phone:text-[19px]">{p.title}</h3>
                <span className="text-[13px] font-semibold tracking-[0.04em] text-note uppercase">
                  {p.category}
                </span>
              </div>
            </div>

            <p className="max-w-[600px] text-[17px] leading-[1.45] phone:text-[15px]">{p.text}</p>

            <div className="flex flex-wrap gap-x-5 desktop:justify-end">
              {p.links.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap text-[16px]"
                >
                  {label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
