const benefits = ["Tailored Solutions", "Clean & Scalable Code", "On-Time Delivery", "Ongoing Support"];
const steps = [
  ["1", "Plan", "Discuss your needs."],
  ["2", "Design", "Craft the solution."],
  ["3", "Develop", "Build with precision."],
  ["4", "Launch", "Go live and grow."],
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="mx-auto grid max-w-[1440px] gap-8 border-b border-[#E2E2E3] px-5 py-9 sm:px-8 lg:grid-cols-[1fr_.8fr_1.8fr] lg:gap-7 lg:px-11">
      <div>
        <p className="mb-3 text-[10px] font-semibold tracking-[.12em]">WHY CHOOSE US</p>
        <h2 className="font-serif text-[29px] leading-[1.02] tracking-[-1px]">Your Success,<br />Our Priority.</h2>
        <p className="mt-3 max-w-[270px] text-[11px] leading-[1.5] text-[#424040]">We focus on quality, performance and long-term partnership to bring your ideas to life.</p>
      </div>
      <ul className="space-y-4 border-[#E2E2E3] lg:border-l lg:pl-7">
        {benefits.map((benefit) => <li key={benefit} className="flex items-center gap-3 text-[12px]"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#673753] text-[10px] text-white">✓</span>{benefit}</li>)}
      </ul>
      <div className="border-[#E2E2E3] lg:border-l lg:pl-7">
        <p className="mb-3 text-[10px] font-semibold tracking-[.12em]">OUR DEVELOPMENT PROCESS</p>
        <div className="grid grid-cols-4 gap-2">
          {steps.map(([num, title, desc], i) => <div key={title} className="relative text-center">
            <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#673753] text-[11px] font-semibold text-white">{num}</div>
            {i < 3 && <span className="absolute left-[65%] top-2 text-[#777]">⟶</span>}
            <h3 className="mt-2 text-[12px] font-semibold">{title}</h3><p className="mx-auto mt-1 max-w-[85px] text-[9px] leading-[1.4] text-[#424040]">{desc}</p>
          </div>)}
        </div>
      </div>
    </section>
  );
}