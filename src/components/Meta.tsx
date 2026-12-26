type EyebrowProps = {
  index: string;
  label: string;
  meta?: string;
  dark?: boolean;
};

export const SectionEyebrow = ({ index, label, meta, dark }: EyebrowProps) => (
  <div
    className={`mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b-2 pb-2.5 text-[14px] font-bold tracking-[0.08em] uppercase phone:mb-3 phone:pb-2 phone:text-[11px] ${
      dark ? "border-white/35 text-white/90" : "border-black text-black"
    }`}
  >
    <span className="flex items-center gap-3">
      <span
        className={`inline-block px-2 py-0.5 text-[12px] font-bold ${
          dark ? "bg-white text-black" : "bg-black text-white"
        }`}
      >
        {index}
      </span>
      <span>{label}</span>
    </span>
    {meta && (
      <span className={`font-semibold tracking-[0.04em] normal-case ${dark ? "text-white/80" : "text-note"}`}>
        {meta}
      </span>
    )}
  </div>
);

type TagListProps = {
  items: string[];
  dark?: boolean;
  className?: string;
};

export const TagList = ({ items, dark, className = "" }: TagListProps) => (
  <ul className={`flex flex-wrap gap-1.5 ${className}`}>
    {items.map((item) => (
      <li
        key={item}
        className={`border-2 px-2 py-0.5 text-[13px] leading-tight font-semibold phone:text-[12px] ${
          dark ? "border-white/35 bg-white/10 text-white" : "border-black bg-white text-black"
        }`}
      >
        {item}
      </li>
    ))}
  </ul>
);

type StatItem = {
  value: string;
  label: string;
  accent?: string;
};

type StatStripProps = {
  items: StatItem[];
  dark?: boolean;
  className?: string;
};

export const StatStrip = ({ items, dark, className = "" }: StatStripProps) => (
  <dl
    className={`grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] border-2 phone:grid-cols-3 ${
      dark ? "border-white/40 bg-white/5" : "border-black bg-white"
    } ${className}`}
  >
    {items.map((item, i) => (
      <div
        key={item.label}
        className={`px-4 py-3.5 phone:px-2.5 phone:py-2.5 ${
          i > 0
            ? dark
              ? "border-t-2 border-white/25 desktop:border-t-0 desktop:border-l-2 phone:border-t-0 phone:border-l-2"
              : "border-t-2 border-black desktop:border-t-0 desktop:border-l-2 phone:border-t-0 phone:border-l-2"
            : ""
        }`}
      >
        <dt className={`text-[13px] font-semibold phone:text-[11px] phone:leading-[1.2] ${dark ? "text-white/75" : "text-note"}`}>
          {item.label}
        </dt>
        <dd className={`narrow mt-1 text-[clamp(26px,2.4vw,34px)] leading-none phone:text-[22px] ${item.accent ?? ""}`}>
          {item.value}
        </dd>
      </div>
    ))}
  </dl>
);
