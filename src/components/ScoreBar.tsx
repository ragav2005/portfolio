type Props = {
  label: string;
  value: string;
  width: number;
  fill: string;
  track: string;
  strong?: boolean;
};

export const ScoreBar = ({ label, value, width, fill, track, strong }: Props) => (
  <div>
    <div className={`flex justify-between gap-4 ${strong ? "font-bold" : ""}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
    <div className={`h-[18px] ${track}`}>
      <div className={`h-full ${fill}`} style={{ width: `${width}%` }} />
    </div>
  </div>
);
