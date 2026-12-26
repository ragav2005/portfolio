export const Band = ({ src, label }: { src: string; label: string }) => (
  <div className="h-[clamp(56px,6.5vw,92px)] overflow-hidden border-y-2 border-black phone:h-[62px]">
    <img src={src} alt={label} className="h-full w-full object-cover" />
  </div>
);
