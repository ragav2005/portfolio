export const Band = ({ src, label }: { src: string; label: string }) => (
  <div className="h-[clamp(170px,19vw,280px)] overflow-hidden desktop:h-52 phone:h-16">
    <img src={src} alt={label} className="h-full w-full object-cover" />
  </div>
);
