const rows = [
  ["Email", "ragavvignesviswanathan@gmail.com", "mailto:ragavvignesviswanathan@gmail.com"],
  ["LinkedIn", "in/ragavvignes", "https://www.linkedin.com/in/ragavvignes"],
  ["GitHub", "ragav2005", "https://github.com/ragav2005"],
  ["Résumé", "PDF, one page", "https://drive.google.com/file/d/1pz--RMi6NUh7QNyf8AjPjEOoQGIWewbD/view"],
];

export const Contact = () => (
  <footer id="contact" className="on-dark bg-cobalt text-white">
    <div className="page pt-[clamp(56px,7vw,96px)] pb-10 phone:pt-9 phone:pb-6">
      <h2 className="section-title desktop:text-[84px]">Hiring? Let’s talk.</h2>
      <p className="mt-4 mb-8 max-w-[640px] text-[21px] leading-[1.45] phone:mt-3 phone:mb-4 phone:text-[16px]">
        I graduate in 2027 and I’m looking for ML systems and full-stack engineering roles or internships. Chennai-based,
        open to relocation and remote teams.
      </p>

      {rows.map(([label, detail, href]) => {
        const external = href.startsWith("http");
        return (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="flex min-h-[96px] flex-wrap items-center justify-between gap-x-8 border-t-[3px] border-white py-2.5 no-underline hover:bg-black phone:min-h-16 phone:py-1.5"
          >
            <span className="narrow text-[clamp(30px,3.6vw,48px)] leading-[1.05] phone:text-[24px]">{label}</span>
            <span className="text-[19px] break-all phone:text-[14px]">{detail}</span>
          </a>
        );
      })}
      <p className="mt-10 max-w-[760px] text-[15px] text-white/85 phone:mt-5 phone:text-[12px]">
        Street footage in the lane project is from the{" "}
        <a href="https://huggingface.co/datasets/XijunWang/METEOR" target="_blank" rel="noopener noreferrer">
          METEOR dataset
        </a>
        , CC BY-NC-SA 4.0. Lane and road masks by trace-lane. Number plates blurred.
      </p>
    </div>
  </footer>
);
