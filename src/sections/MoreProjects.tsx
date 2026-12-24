import busTracking from "../assets/project-bus-tracking.svg";
import driveOnWhatsapp from "../assets/project-drive-on-whatsapp.svg";
import ecourts from "../assets/project-ecourts.svg";
import skillScan from "../assets/project-skillscan.svg";
import { TextLinks } from "../components/TextLinks";

const projects: {
  title: string;
  art: string;
  color: string;
  text: string;
  links: [string, string][];
}[] = [
  {
    title: "SkillScan",
    art: skillScan,
    color: "on-dark bg-cobalt text-white [&_a]:text-white",
    text: "Drop in your résumé and the job you want. It scores the match on five things, from ATS fit to tone, and gives tips for each one.",
    links: [
      ["Open SkillScan", "https://skill-scan-resume.vercel.app/"],
      ["Code", "https://github.com/ragav2005/resume-analyzer-ai"],
    ],
  },
  {
    title: "Bus tracking",
    art: busTracking,
    color: "bg-mint text-black [&_a]:text-black",
    text: "Built for a college bus fleet. Each bus reports its position, and the API works out its next stop, average speed and arrival time. Django REST, made for a Flutter app.",
    links: [["Code", "https://github.com/ragav2005/drf-api"]],
  },
  {
    title: "Drive on WhatsApp",
    art: driveOnWhatsapp,
    color: "on-dark bg-black text-white [&_a]:text-white",
    text: "Send “LIST /Invoices” on WhatsApp and get your Google Drive files back. It can move, rename, upload and summarise them too. Built in n8n.",
    links: [["Workflow", "https://github.com/ragav2005/Google-Drive-Assistant"]],
  },
  {
    title: "eCourts Case Insight",
    art: ecourts,
    color: "bg-pink text-black [&_a]:text-black",
    text: "Looks up public Indian court cases and turns the messy pages into one clean record, with a dashboard on top. FastAPI and React.",
    links: [["Code", "https://github.com/ragav2005/ECourt-Scraper"]],
  },
];

export const MoreProjects = () => (
  <section id="more">
    <div className="page pb-[clamp(60px,8.4vw,120px)] phone:pb-10">
      <h2 className="section-title">More things I’ve made</h2>
      <div className="mt-[clamp(36px,4.4vw,64px)] phone:mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]">
        {projects.map((p) => (
          <article key={p.title} className={`flex min-w-0 flex-col ${p.color}`}>
            <img src={p.art} alt="" className="h-auto w-full phone:hidden" />
            <div className="flex flex-1 flex-col px-[clamp(20px,2.6vw,36px)] pt-1 pb-[clamp(20px,2.6vw,32px)] phone:pt-4 phone:pb-1.5">
              <h3 className="narrow mb-3 text-[clamp(38px,4vw,56px)] leading-[0.95] phone:mb-1.5 phone:text-[28px]">{p.title}</h3>
              <p className="mb-2.5 max-w-[540px] phone:mb-0">{p.text}</p>
              <TextLinks links={p.links} className="mt-auto" />
            </div>
          </article>
        ))}
      </div>
      <p className="mt-7 phone:mt-4">
        Everything else is{" "}
        <a href="https://github.com/ragav2005?tab=repositories" className="font-semibold">
          on GitHub
        </a>
        .
      </p>
    </div>
  </section>
);
