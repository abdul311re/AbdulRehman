const technologies = ["⚛ React", "◉ Next.js", "⬡ Node.js", "EX Express", "⌁ MySQL", "▣ PostgreSQL", "≋ Tailwind CSS", "◈ Docker", "◉ AWS"];

export default function TechnologyStack() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-7 border-b border-[#E2E2E3] px-5 py-9 sm:px-8 md:grid-cols-[1fr_1.2fr_1fr] lg:px-11">
      <div>
        <p className="mb-2 text-[10px] font-semibold tracking-[.12em]">TECHNOLOGY STACK</p>
        <h2 className="font-serif text-[27px] leading-[1.02] tracking-[-.8px]">Modern Tools for<br />Modern Solutions.</h2>
        <p className="mt-3 max-w-[270px] text-[11px] leading-[1.5] text-[#424040]">We use the latest technologies to build fast, secure and scalable products.</p>
      </div>
      <div className="grid grid-cols-2 content-center gap-2 border-[#E2E2E3] sm:grid-cols-3 md:border-x md:px-6">
        {technologies.map((tech) => <span key={tech} className="rounded-full border border-[#EAEAEA] bg-white px-3 py-2 text-center text-[10px] font-medium shadow-[0_2px_8px_rgba(0,0,0,.025)]">{tech}</span>)}
      </div>
      <div className="flex flex-col justify-center">
        <p className="mb-2 text-[10px] font-semibold tracking-[.12em]">REAL RESULTS</p>
        <div className="grid grid-cols-2 gap-3">
          <div><h2 className="font-serif text-[27px] leading-none">Turning Ideas<br />into Impact.</h2><p className="mt-3 text-[11px] leading-[1.5] text-[#424040]">Trusted by businesses to build better and grow faster.</p></div>
          <div className="grid grid-cols-3 self-center rounded-xl bg-[#F1EDE7] p-3 text-center">
            {[["5+", "Production Web Apps"], ["10K+", "Users Worldwide"], ["99%", "Client Satisfaction"]].map(([n,l]) => <div key={l} className="border-l border-[#D8CEC7] first:border-0"><p className="font-serif text-[22px] font-bold">{n}</p><p className="mt-1 text-[8px] leading-[1.3] text-[#424040]">{l}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}