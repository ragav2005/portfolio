type Props = {
  links: [label: string, href: string][];
  className?: string;
};

export const TextLinks = ({ links, className = "mt-2" }: Props) => (
  <div className={`flex flex-wrap gap-x-7 ${className}`}>
    {links.map(([label, href]) => (
      <a key={href} href={href} className="tap">
        {label}
      </a>
    ))}
  </div>
);
