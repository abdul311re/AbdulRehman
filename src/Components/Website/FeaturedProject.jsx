function MiniDashboard() {
  return (
    <div className="flex min-h-[190px] overflow-hidden rounded-t-xl border border-[#E2E2E3] bg-white shadow-sm">
      <aside className="w-[17%] bg-[#673753] p-3 text-[8px] text-white">
        <div className="mb-7 font-serif text-lg">AR</div>
        {["⌂ Dashboard", "▣ Projects", "♙ Clients", "▤ Invoices", "⚙ Settings"].map((x) => <p key={x} className="mb-4">{x}</p>)}
      </aside>
      <div className="flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between"><strong className="text-[12px]">Dashboard</strong><span className="rounded-full bg-[#F7F5F4] px-3 py-1 text-[8px] text-[#777]">⌕ Search...</span></div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[["Total Projects", "24"], ["Active Clients", "18"], ["Revenue", "$12.5K"]].map(([a,b]) => <div key={a} className="rounded-md border border-[#EAEAEA] p-2"><p className="text-[8px] text-[#777]">{a}</p><p className="mt-1 text-sm font-semibold">{b}</p><p className="text-[7px] text-[#5D2543]">↑ 10%</p></div>)}
        </div>
        <div className="mt-4">
          <svg viewBox="0 0 450 90" className="h-[70px] w-full" preserveAspectRatio="none">
            <path d="M0 70 L45 52 L90 63 L140 34 L190 58 L240 39 L290 48 L340 18 L390 33 L450 8 L450 90 L0 90Z" fill="#CBA6BC" opacity=".25"/>
            <path d="M0 70 L45 52 L90 63 L140 34 L190 58 L240 39 L290 48 L340 18 L390 33 L450 8" fill="none" stroke="#681747" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProject() {
  return (
    <section id="portfolio" className="mx-auto max-w-[1440px] px-5 pb-8 sm:px-8 lg:px-11">
      <div className="grid overflow-hidden rounded-xl bg-[#F1EDE7] md:grid-cols-[1.25fr_.9fr]">
        <div className="self-end pl-5 pt-5 sm:pl-8 sm:pt-8"><MiniDashboard /></div>
        <div className="flex flex-col justify-center px-6 py-8 sm:px-10">
          <p className="text-[10px] font-semibold tracking-[.1em]">FEATURED PROJECT</p>
          <h2 className="mt-2 font-serif text-[32px] leading-[1.02] tracking-[-1px]">Project Management<br />Dashboard</h2>
          <p className="mt-3 max-w-[340px] text-[13px] leading-[1.5] text-[#424040]">A custom task and project management system built for modern teams.</p>
          <a href="#contact" className="mt-4 text-[13px] font-semibold text-[#5F2648] underline underline-offset-4">View case study ↗</a>
        </div>
      </div>
    </section>
  );
}