import { useState, type ReactNode } from "react";
import { SectionEyebrow, TagList } from "../components/Meta";

const sample = {
  problem: "Upload failed",
  details: "File is larger than 5 MB",
  code: "UP-413",
  tender: "SAMPLE/2025/014",
  reply:
    "Your file is over the 5 MB limit. Please compress it or split it into parts, then upload it again from step 3.",
};

const stack = ["Vue.js", "FastAPI", "PostgreSQL", "Computer Vision", "RAG", "GitLab"];

const notes = [
  [
    "Less typing for users",
    "Someone with a problem uploads a screenshot. Computer vision picks out the details and fills in the complaint form for them.",
  ],
  [
    "Faster answers from staff",
    "The system answers support tickets using what it finds in its own knowledge base (RAG), so staff don’t start each reply from nothing.",
  ],
  [
    "My part",
    "The frontend, in Vue.js, as part of the AI team. Behind it sat FastAPI and PostgreSQL. We worked in two-week sprints on GitLab.",
  ],
];

const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div className="text-[16px] font-semibold phone:text-[13px]">{label}</div>
    <div className="min-h-[46px] border-2 border-black bg-white px-3 py-[7px] text-[19px] leading-[1.4] phone:min-h-[38px] phone:px-2.5 phone:py-1 phone:text-[15px]">
      {value}
    </div>
  </div>
);

const Skeleton = ({ width }: { width: string }) => (
  <>
    <div className="h-[9px] bg-skeleton" />
    <div className="mt-3 h-[9px] bg-skeleton" style={{ width }} />
  </>
);

export const Internship = () => {
  const [read, setRead] = useState(true);
  const mark = (children: ReactNode) => (
    <span className={`px-[5px] ${read ? "bg-cobalt text-white" : ""}`}>{children}</span>
  );
  const out = (value: string) => (read ? value : "");

  return (
    <section id="internship" className="bg-pink">
      <div className="page section-space desktop:py-16">
        <SectionEyebrow
          index="01"
          label="Experience · Internship"
          meta="2025 · 4 months · Chennai"
        />

        <div className="flex flex-wrap items-end justify-between gap-x-[72px] gap-y-5">
          <div className="flex-[1_1_360px]">
            <h2 className="section-title desktop:text-[72px]">
              Four months at the National Informatics Centre
            </h2>
            <p className="mt-3 text-[18px] font-bold phone:text-[15px]">
              Software Engineer Intern — eProcurement Team
            </p>
          </div>
          <div className="max-w-[540px] flex-[1_1_340px]">
            <p className="text-[20px] leading-[1.45] phone:text-[16px]">
              I was a software engineer intern in Chennai on eProcurement, the platform government departments use to put
              out tenders. We built the AI support system behind it, frontend included.
            </p>
            <TagList items={stack} className="mt-4 phone:hidden" />
          </div>
        </div>

        <div className="mt-[clamp(40px,5vw,72px)] desktop:mt-9 flex flex-wrap items-stretch gap-x-12 gap-y-8 phone:hidden">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col">
            <h3 className="block-title mb-3.5">A screenshot goes in</h3>
            <div className="flex-1 bg-white text-[18px]">
              <div className="bg-black px-4 py-[9px] text-[16px] text-white">Submit bid, step 3 of 4</div>
              <div className="p-[clamp(18px,2.4vw,32px)]">
                <p className="mb-[18px]">Tender {mark(sample.tender)}</p>
                <Skeleton width="72%" />
                <div className="my-[26px] border-[3px] border-tomato px-[18px] py-4">
                  <p className="mb-1.5 text-[22px] leading-tight font-bold">{mark(sample.problem)}</p>
                  <p>
                    {mark(sample.details)}
                    <br />
                    Error {mark(sample.code)}
                  </p>
                </div>
                <Skeleton width="54%" />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_320px] flex-col">
            <h3 className="block-title mb-3.5">A filled complaint comes out</h3>
            <div className="grid gap-3">
              <Field label="Problem" value={out(sample.problem)} />
              <Field label="Details" value={out(sample.details)} />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Error code" value={out(sample.code)} />
                <Field label="Tender" value={out(sample.tender)} />
              </div>
            </div>
            <div className="mt-4 min-h-[126px] bg-black px-[18px] py-4 text-white">
              <div className="text-[16px] font-semibold">Suggested reply for support staff</div>
              <p className="mt-1.5 text-[19px] leading-[1.4]">{out(sample.reply)}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 phone:hidden">
          <button type="button" onClick={() => setRead((v) => !v)} className="btn">
            {read ? "Clear the form" : "Read the screenshot"}
          </button>
          <span className="text-[17px]">My sketch with made-up data.</span>
        </div>

        <div className="mt-[clamp(48px,6.2vw,88px)] desktop:mt-9 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-16 gap-y-9 phone:mt-6 phone:gap-y-4">
          {notes.map(([title, text]) => (
            <div key={title}>
              <h3 className="block-title mb-2.5 phone:mb-1">{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
