"use client";

import { useState } from "react";

const MENU = ["Dashboard", "Projects", "Clients", "Invoices", "Settings"];

const DATA = {
  "7 days": { stats: ["6", "5", "$3.1K"], up: "4%", perf: "5.2%", points: [30, 42, 35, 50, 46, 62, 70] },
  "30 days": { stats: ["24", "18", "$12.5K"], up: "10%", perf: "12.5%", points: [18, 38, 25, 48, 57, 40, 69, 55, 80, 86] },
  "90 days": { stats: ["61", "34", "$38.9K"], up: "18%", perf: "21.3%", points: [12, 20, 34, 28, 45, 52, 49, 66, 74, 88] },
};

const LISTS = {
  Projects: [["Website redesign", "Active"], ["Mobile app", "Review"], ["CRM system", "Done"]],
  Clients: [["Northwind", "3 projects"], ["Acme Co", "2 projects"], ["Globex", "1 project"]],
  Invoices: [["INV-104 · $2,400", "Paid"], ["INV-105 · $1,850", "Pending"], ["INV-106 · $3,200", "Paid"]],
};

function Chart({ points }) {
  const [active, setActive] = useState(null);
  const xy = points.map((v, i) => [(i / (points.length - 1)) * 420, 90 - v]);
  const line = xy.map(([x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = xy[i - 1];
    const mid = (px + x) / 2;
    return `C${mid} ${py} ${mid} ${y} ${x} ${y}`;
  }).join(" ");

  return (
    <div className="relative" onPointerLeave={() => setActive(null)}>
      <svg viewBox="0 0 420 90" className="h-[90px] w-full" preserveAspectRatio="none">
        <path d={`${line} L420 90 L0 90Z`} fill="#CBA6BC" opacity=".25" />
        <path d={line} fill="none" stroke="#C4709B" strokeWidth="2" />
      </svg>
      <div className="absolute inset-0 flex">
        {points.map((v, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Point ${i + 1}: ${v}`}
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`flex-1 ${active === i ? "bg-white/10" : ""}`}
          />
        ))}
      </div>
      {active !== null && (
        <span className="pointer-events-none absolute right-0 top-0 rounded bg-white px-2 py-0.5 text-[8px] text-black">
          Point {active + 1}: {points[active]}
        </span>
      )}
    </div>
  );
}

function DashboardPreview() {
  const [page, setPage] = useState("Dashboard");
  const [range, setRange] = useState("30 days");
  const [compact, setCompact] = useState(false);
  const data = DATA[range];

  return (
    <div className="relative mx-auto w-full max-w-[500px] py-5">
      <div className="absolute right-0 top-0 h-[76%] w-[76%] rounded-[22px] bg-[#F2EBE5]" />
      <div className="absolute bottom-1 left-[-10px] h-[60%] w-[78%] rounded-[22px] bg-[#F1E7E0]" />
      <div className="relative z-10 mx-auto w-[88%] -rotate-[2deg]">
        <div className="rounded-t-[14px] border-[7px] border-[#242126] bg-[#111014] p-3 shadow-2xl">
          <div className="flex h-[215px] overflow-hidden rounded bg-[#17151B] text-white">
            <aside className="w-[24%] shrink-0 border-r border-white/10 bg-white/[.03] p-2 text-[9px] text-white/60">
              <div className="mb-5 px-2 pt-1 text-sm font-bold text-white">AR</div>
              {MENU.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPage(item)}
                  className={`mb-1.5 block w-full rounded-md px-2 py-1.5 text-left transition ${page === item ? "bg-[#673753] text-white" : "hover:bg-white/10"}`}
                >
                  {item}
                </button>
              ))}
            </aside>
            <div className="min-w-0 flex-1 overflow-y-auto p-3 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-button]:hidden [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#673753] [@supports(-moz-appearance:none)]:[scrollbar-width:thin] [@supports(-moz-appearance:none)]:[scrollbar-color:#673753_transparent]">
              <div className="flex items-center justify-between gap-2">
                <div><p className="text-[9px] text-white/50">Welcome back</p><h3 className="text-base font-semibold">{page}</h3></div>
                {page === "Dashboard" && (
                  <select
                    aria-label="Date range"
                    value={range}
                    onChange={(e) => setRange(e.target.value)}
                    className="rounded-md border border-white/10 bg-[#2B2930] px-2 py-1 text-[9px] text-white"
                  >
                    {Object.keys(DATA).map((key) => <option key={key} value={key}>Last {key}</option>)}
                  </select>
                )}
              </div>

              {page === "Dashboard" && (
                <>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["Total projects", "Active clients", "Revenue"].map((label, i) => (
                      <div key={label} className="rounded-lg bg-white/[.06] p-2.5">
                        <p className="whitespace-nowrap text-[8px] text-white/55">{label}</p>
                        <p className="mt-1 text-base font-semibold">{data.stats[i]}</p>
                        <p className="text-[8px] text-[#CBA6BC]">↑ {data.up}</p>
                      </div>
                    ))}
                  </div>
                  <div className={`mt-3 rounded-lg bg-white/[.06] ${compact ? "p-2" : "p-3"}`}>
                    <div className="mb-3 flex justify-between text-[9px] text-white/55"><span>Project performance</span><span>{"\u2197\uFE0E"} {data.perf}</span></div>
                    <Chart key={range} points={data.points} />
                  </div>
                </>
              )}

              {LISTS[page] && (
                <ul className="mt-4 space-y-2">
                  {LISTS[page].map(([name, status]) => (
                    <li key={name} className={`flex justify-between rounded-md border border-white/10 bg-white/[.04] text-[8px] ${compact ? "p-1.5" : "p-3"}`}>
                      <span>{name}</span><span className="text-[#CBA6BC]">{status}</span>
                    </li>
                  ))}
                </ul>
              )}

              {page === "Settings" && (
                <label className="mt-4 flex items-center justify-between rounded-md border border-white/10 p-3 text-[8px]">
                  Compact view
                  <input type="checkbox" checked={compact} onChange={(e) => setCompact(e.target.checked)} className="accent-[#673753]" />
                </label>
              )}
            </div>
          </div>
        </div>
        <div className="mx-auto h-4 w-[108%] -translate-x-[4%] rounded-b-[50%] bg-gradient-to-b from-[#777177] to-[#28252A] shadow-xl" />
        <div className="mx-auto h-1 w-[25%] rounded-b-full bg-[#A8A3A5]" />
      </div>
      <div className="pointer-events-none absolute -bottom-4 right-0 z-20 rounded-xl border border-[#E2E2E3] bg-white px-4 py-2.5 shadow-lg">
        <p className="text-[9px] text-[#424040]">Total Users</p>
        <div className="mt-1 flex items-center gap-3"><strong className="text-xl">10.5K</strong><span className="text-sm text-[#5F2648]">{"\u2197\uFE0E"}</span></div>
        <p className="text-[9px] text-[#424040]">↑ 12.5%</p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 py-10 font-sans sm:px-8 md:grid-cols-2 md:gap-4 md:py-12 lg:px-11">
      <div className="relative z-10">
        <div className="mb-4 flex items-center gap-4 text-[10px] font-semibold tracking-[.13em]">
          <span>CUSTOM DEVELOPMENT</span><span className="h-px w-16 bg-[#E2E2E3]" />
        </div>
        <h1 className="max-w-[620px] font-sans text-[clamp(34px,4.2vw,56px)] font-semibold leading-[1.08] tracking-[-1.2px]">
          Custom Website<br />Built for Your <em className="text-[#5F2648]">Vision.</em>
        </h1>
        <p className="mt-5 max-w-[490px] text-[14px] leading-[1.65] text-[#424040]">
          From idea to launch — we build scalable, secure and high-performance web applications tailored to your needs.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <a href="#contact" className="rounded-lg bg-[#62324D] px-5 py-3 text-[14px] font-medium text-white transition hover:bg-[#522640]">Start a project {"\u2197\uFE0E"}</a>
          <a href="#portfolio" className="text-[14px] font-semibold text-[#5F2648] underline underline-offset-4">View our work {"\u2197\uFE0E"}</a>
        </div>
      </div>
      <DashboardPreview />
    </section>
  );
}