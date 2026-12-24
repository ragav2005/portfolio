const rows = [
  ["Email", "ragavvignesviswanathan@gmail.com", "mailto:ragavvignesviswanathan@gmail.com"],
  ["LinkedIn", "in/ragavvignes", "https://www.linkedin.com/in/ragavvignes"],
  ["GitHub", "ragav2005", "https://github.com/ragav2005"],
  ["Résumé", "PDF, one page", "https://drive.google.com/file/d/1pz--RMi6NUh7QNyf8AjPjEOoQGIWewbD/view"],
];

export const Contact = () => (
  <footer id="contact" className="on-dark bg-cobalt text-white">
    <div className="page pt-[clamp(56px,8vw,112px)] pb-10 phone:pt-9 phone:pb-6">
      <h2 className="section-title">Hiring? Let’s talk.</h2>
      <p className="mt-5 mb-9 max-w-[620px] text-[22px] phone:mt-3 phone:mb-4 phone:text-[16px]">
        I graduate in 2027 and I’m looking for full-time roles and internships, in machine learning or full-stack web.
      </p>
      {rows.map(([label, detail, href]) => (
        <a
          key={label}
          href={href}
          className="flex min-h-[103px] flex-wrap items-center justify-between gap-x-8 border-t-[3px] border-white py-2.5 no-underline hover:bg-black phone:min-h-16 phone:py-1.5"
        >
          <span className="narrow text-[clamp(32px,3.8vw,52px)] leading-[1.05] phone:text-[24px]">{label}</span>
          <span className="text-[19px] wrap-anywhere phone:text-[14px]">{detail}</span>
        </a>
      ))}
      <p className="mt-12 max-w-[760px] text-[16px] phone:mt-5 phone:text-[12px]">
        Street footage in the lane project is from the{" "}
        <a href="https://huggingface.co/datasets/XijunWang/METEOR">METEOR dataset</a>, CC BY-NC-SA 4.0. Lane and road
        masks by trace-lane. Number plates blurred.
      </p>
    </div>
  </footer>
);
