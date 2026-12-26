type Props = {
  links: [label: string, href: string][];
  className?: string;
};

export const TextLinks = ({ links, className = "mt-2" }: Props) => (
  <div className={`flex flex-wrap gap-x-7 ${className}`}>
    {links.map(([label, href]) => {
      const external = href.startsWith("http");
      return (
        <a
          key={href}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="tap"
        >
          {label}
        </a>
      );
    })}
  </div>
);
