export default function CTA() {
  return (
    <section id="contact" className="mx-auto max-w-[1440px] px-5 pb-8 sm:px-8 lg:px-11">
      <div className="relative flex flex-col gap-6 overflow-hidden rounded-[18px] bg-[#62304D] px-7 py-8 text-[#FDFDFD] sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-9">
        <div className="pointer-events-none absolute -bottom-28 right-20 h-64 w-64 rounded-full border border-white/20" />
        <div className="pointer-events-none absolute -bottom-36 right-[-20px] h-72 w-72 rounded-full border border-white/20" />
        <div className="relative z-10">
          <h2 className="font-serif text-[clamp(27px,3vw,39px)] leading-[1.05]">Have a custom project in mind?</h2>
          <p className="mt-2 text-[13px] text-white/85">Let's build something exceptional together.</p>
        </div>
        <a href="mailto:hello@artisticrule.com" className="relative z-10 inline-flex shrink-0 items-center justify-center rounded-lg bg-[#FEFEFE] px-6 py-3 text-[12px] font-semibold text-[#000000] transition hover:bg-[#F1EDE7]">Get a quote ↗</a>
      </div>
    </section>
  );
}