import React, { useEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  Shared bits                                                               */
/* -------------------------------------------------------------------------- */

const ArrowUpRight = ({ className = "" }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 14 14 6M7 6h7v7" />
  </svg>
);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62304D] focus-visible:ring-offset-2";

const roundBtn = `flex h-8 w-8 items-center justify-center rounded-full bg-white text-base shadow-sm transition active:scale-95 hover:bg-[#F6EEE8] motion-reduce:transition-none ${focusRing}`;

/* -------------------------------------------------------------------------- */
/*  1. Web development: project slider                                        */
/* -------------------------------------------------------------------------- */

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    alt: "Modern architectural house",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
    alt: "Contemporary house with a pool at dusk",
  },
  {
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900",
    alt: "Large modern house with glass walls",
  },
];

const WebPreview = () => {
  const [index, setIndex] = useState(0);
  const go = (step) =>
    setIndex((i) => (i + step + SLIDES.length) % SLIDES.length);

  return (
    <div className="h-full overflow-hidden rounded-lg bg-white">
      <div
        aria-hidden="true"
        className="flex h-8 items-center justify-between px-4 text-[12px]"
      >
        <span className="font-serif text-sm">Studio North</span>
        <div className="flex items-center gap-3 text-[8px]">
          <span>Projects</span>
          <span>About</span>
          <span>Contact</span>
          <span className="text-base">☰</span>
        </div>
      </div>

      <div className="relative h-[calc(100%-32px)] bg-[#E9DED5]">
        <img
          src={SLIDES[index].src}
          alt={SLIDES[index].alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className="absolute left-5 top-12 font-serif text-3xl leading-[0.95] text-[#542C3D]"
        >
          Studio
          <br />
          North
        </div>

        <div className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium tabular-nums">
          {index + 1} / {SLIDES.length}
        </div>

        <div className="absolute bottom-2 right-2 flex gap-1">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project image"
            className={roundBtn}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project image"
            className={roundBtn}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <span className="sr-only" aria-live="polite">
          Showing image {index + 1} of {SLIDES.length}
        </span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  2. Custom software: revenue dashboard with Week / Month toggle           */
/* -------------------------------------------------------------------------- */

const PERIODS = {
  week: {
    label: "Week",
    total: "$24,800",
    delta: "+12.6%",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [38, 52, 45, 64, 58, 79, 92],
  },
  month: {
    label: "Month",
    total: "$98,400",
    delta: "+8.2%",
    labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    values: [48, 55, 52, 68, 74, 91],
  },
};

const CHART_W = 300;
const CHART_H = 110;

const buildChart = (values) => {
  const lo = Math.min(...values) * 0.7;
  const hi = Math.max(...values);
  const step = (CHART_W - 12) / (values.length - 1);
  const pts = values.map((v, i) => [
    6 + i * step,
    100 - ((v - lo) / (hi - lo)) * 90,
  ]);

  let line = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    const mid = (px + x) / 2;
    line += ` C${mid} ${py} ${mid} ${y} ${x} ${y}`;
  }
  const last = pts[pts.length - 1];
  const area = `${line} L${last[0]} ${CHART_H} L${pts[0][0]} ${CHART_H} Z`;
  return { line, area, last };
};

const DashboardPreview = () => {
  const [period, setPeriod] = useState("week");
  const data = PERIODS[period];
  const { line, area, last } = buildChart(data.values);

  return (
    <div className="flex h-full overflow-hidden rounded-lg bg-white">
      {/* Sidebar (decorative) */}
      <div
        aria-hidden="true"
        className="flex w-11 shrink-0 flex-col items-center gap-3 border-r border-[#EEEEEE] py-3"
      >
        <span className="font-serif text-lg italic">ℛ</span>
        <span className="h-5 w-5 rounded-md bg-[#673753]" />
        <span className="h-4 w-4 rounded bg-gray-200" />
        <span className="h-4 w-4 rounded bg-gray-200" />
        <span className="h-4 w-4 rounded bg-gray-200" />
        <span className="h-4 w-4 rounded bg-gray-200" />
      </div>

      <div className="min-w-0 flex-1 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold">Revenue</span>
          <div
            role="group"
            aria-label="Time period"
            className="flex rounded-full border border-[#E5DDE2] p-0.5 text-[10px]"
          >
            {Object.entries(PERIODS).map(([key, p]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPeriod(key)}
                aria-pressed={period === key}
                className={`rounded-full px-2.5 py-1 font-medium transition-colors motion-reduce:transition-none ${focusRing} ${
                  period === key
                    ? "bg-[#673753] text-white"
                    : "text-gray-600 hover:bg-[#F4ECF0]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <h3 className="mt-1 text-2xl font-bold tabular-nums" aria-live="polite">
          {data.total}
        </h3>
        <p className="text-xs text-green-700">
          <span aria-hidden="true">↑ </span>
          {data.delta} vs last {data.label.toLowerCase()}
        </p>

        <div className="mt-1 h-[80px] w-full">
          <svg
            viewBox={`0 0 ${CHART_W} ${CHART_H}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`Revenue this ${data.label.toLowerCase()}, trending up`}
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CBA6BC" stopOpacity=".75" />
                <stop offset="100%" stopColor="#F4ECF0" stopOpacity=".1" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#revenueGradient)" />
            <path
              d={line}
              fill="none"
              stroke="#681747"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <ellipse cx={last[0]} cy={last[1]} rx="4" ry="4" fill="#681747" />
          </svg>
        </div>

        <div
          aria-hidden="true"
          className="mt-1 flex justify-between text-[9px] text-gray-500"
        >
          {data.labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  3. Mobile apps: habit tracker you can tick off                           */
/* -------------------------------------------------------------------------- */

const HABITS = [
  { id: "water", label: "Drink water", detail: "8 glasses" },
  { id: "read", label: "Read a book", detail: "30 minutes" },
];

const MobilePreview = () => {
  const [done, setDone] = useState({ water: true });
  const toggle = (id) => setDone((d) => ({ ...d, [id]: !d[id] }));
  const count = HABITS.filter((h) => done[h.id]).length;

  return (
    <div className="relative mx-auto h-[280px] w-[78%] max-w-[260px] rounded-[42px] border-[5px] border-[#242424] bg-[#111] p-[5px] shadow-lg">
      <div className="h-full overflow-hidden rounded-[34px] bg-[#F9F6F9] px-4 pt-4">
        <div
          aria-hidden="true"
          className="flex justify-between text-[10px] font-bold"
        >
          <span>9:41</span>
          <span>● ● ▰</span>
        </div>

        <div className="mt-3 text-sm font-semibold">Habit tracker</div>

        <div className="flex items-baseline justify-between">
          <h3 className="mt-1 text-2xl font-bold">Today</h3>
          <span className="text-[11px] text-gray-600" aria-live="polite">
            {count} of {HABITS.length} done
          </span>
        </div>

        <ul className="mt-2 space-y-1.5">
          {HABITS.map((h) => {
            const isDone = !!done[h.id];
            return (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => toggle(h.id)}
                  aria-pressed={isDone}
                  className={`flex w-full items-center gap-3 rounded-xl bg-white p-2 text-left shadow-sm transition active:scale-[0.98] motion-reduce:transition-none ${focusRing}`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#5D2543] text-xs transition-colors motion-reduce:transition-none ${
                      isDone ? "bg-[#5D2543] text-white" : "bg-transparent"
                    }`}
                  >
                    {isDone ? "✓" : ""}
                  </span>
                  <span className="min-w-0 flex-1 text-xs">
                    <b className={isDone ? "line-through opacity-60" : ""}>
                      {h.label}
                    </b>
                    <span className="block text-gray-500">{h.detail}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  4. WordPress: editable post                                               */
/* -------------------------------------------------------------------------- */

const DEFAULT_TITLE = "A slower morning";

const WordPressPreview = () => {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [published, setPublished] = useState(false);

  const edit = (value) => {
    setTitle(value);
    setPublished(false);
  };

  const toolBtn = (on) =>
    `flex h-6 min-w-6 items-center justify-center rounded px-1.5 text-xs transition-colors motion-reduce:transition-none ${focusRing} ${
      on ? "bg-[#663452] text-white" : "hover:bg-[#F4ECF0]"
    }`;

  return (
    <div className="h-full overflow-hidden rounded-lg bg-white">
      {/* Toolbar */}
      <div className="flex h-9 items-center justify-between gap-2 border-b px-3">
        <span aria-hidden="true" className="text-xl font-bold">
          Ⓦ
        </span>
        <button
          type="button"
          onClick={() => edit(DEFAULT_TITLE)}
          disabled={title === DEFAULT_TITLE}
          aria-label="Undo changes to title"
          className={`ml-1 mr-auto rounded px-2 py-1 text-sm transition-opacity disabled:opacity-30 ${focusRing}`}
        >
          <span aria-hidden="true">↶</span>
        </button>
        <button
          type="button"
          onClick={() => setPublished((p) => !p)}
          aria-pressed={published}
          className={`rounded bg-[#663452] px-3 py-1 text-[10px] font-medium text-white transition-colors hover:bg-[#53283f] motion-reduce:transition-none ${focusRing}`}
        >
          {published ? "Published ✓" : "Publish"}
        </button>
      </div>

      {/* Formatting */}
      <div className="flex h-8 items-center gap-1 border-b px-3 text-xs">
        <span aria-hidden="true" className="mr-2 text-gray-600">
          Heading
        </span>
        <button
          type="button"
          onClick={() => setBold((b) => !b)}
          aria-pressed={bold}
          aria-label="Bold"
          className={toolBtn(bold)}
        >
          <b>B</b>
        </button>
        <button
          type="button"
          onClick={() => setItalic((i) => !i)}
          aria-pressed={italic}
          aria-label="Italic"
          className={toolBtn(italic)}
        >
          <i>I</i>
        </button>
      </div>

      {/* Content */}
      <div className="px-3 pt-2">
        <input
          type="text"
          value={title}
          onChange={(e) => edit(e.target.value)}
          maxLength={40}
          aria-label="Post title"
          className={`w-full rounded bg-transparent font-serif text-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#663452] ${
            bold ? "font-bold" : "font-normal"
          } ${italic ? "italic" : ""}`}
        />
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
          alt="Misty forest landscape"
          loading="lazy"
          className="mt-2 h-[70px] w-full rounded-md bg-[#E9DED5] object-cover"
        />
      </div>
      <span className="sr-only" aria-live="polite">
        {published ? "Post published" : ""}
      </span>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  5. Shopify: product with colour choice and a bag counter                  */
/* -------------------------------------------------------------------------- */

const COLORS = [
  { name: "Tan", hex: "#B3835F", lift: 0, shade: 0 },
  { name: "Walnut", hex: "#7D553A", lift: 0, shade: 0.08 },
  { name: "Espresso", hex: "#482D19", lift: 0, shade: 0.25 },
  { name: "Cream", hex: "#F6EAE0", lift: 0.5, shade: 0 },
];

const ShopPreview = () => {
  const [color, setColor] = useState(0);
  const [bag, setBag] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToBag = () => {
    setBag((n) => n + 1);
    setJustAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div className="h-full overflow-hidden rounded-lg bg-white">
      <div className="flex h-9 items-center justify-between px-3">
        <span aria-hidden="true" className="text-sm font-bold italic">
          shopify
        </span>
        <div
          className="relative"
          role="img"
          aria-label={`Bag, ${bag} ${bag === 1 ? "item" : "items"}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M4.5 7h11l-1 10h-9l-1-10Z" />
            <path d="M7.5 7V6a2.5 2.5 0 0 1 5 0v1" />
          </svg>
          {bag > 0 && (
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#653550] px-1 text-[9px] font-semibold text-white"
            >
              {bag}
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-3 px-2 pb-2">
        <div className="relative h-[160px] w-[52%] overflow-hidden rounded-lg bg-[#E9DED5]">
          <img
            src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"
            alt={`${COLORS[color].name} leather tote bag`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          {/* Recolour: keeps the photo's light and shadow, swaps the hue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-[background-color] duration-300 motion-reduce:transition-none"
            style={{ backgroundColor: COLORS[color].hex, mixBlendMode: "color" }}
          />
          {/* Lighten (for Cream) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white transition-opacity duration-300 motion-reduce:transition-none"
            style={{ opacity: COLORS[color].lift, mixBlendMode: "screen" }}
          />
          {/* Darken (for Walnut and Espresso) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black transition-opacity duration-300 motion-reduce:transition-none"
            style={{ opacity: COLORS[color].shade }}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start pt-1">
          <h3 className="font-serif text-lg">Leather Tote</h3>
          <p className="font-semibold">$85</p>

          <div
            role="radiogroup"
            aria-label="Colour"
            className="mt-2 flex gap-1.5"
          >
            {COLORS.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={color === i}
                aria-label={c.name}
                onClick={() => setColor(i)}
                style={{ backgroundColor: c.hex }}
                className={`h-6 w-6 rounded-full border border-black/10 transition-shadow motion-reduce:transition-none ${focusRing} ${
                  color === i
                    ? "ring-2 ring-[#653550] ring-offset-2"
                    : "hover:ring-2 hover:ring-black/20 hover:ring-offset-1"
                }`}
              />
            ))}
          </div>
          <p className="mt-1 text-[11px] text-gray-600">{COLORS[color].name}</p>

          <button
            type="button"
            onClick={addToBag}
            className={`mt-2 w-full rounded-md bg-[#653550] py-2 text-xs font-medium text-white transition-colors hover:bg-[#53283f] active:scale-[0.98] motion-reduce:transition-none ${focusRing}`}
          >
            {justAdded ? "Added ✓" : "Add to bag"}
          </button>
          <span className="sr-only" aria-live="polite">
            {justAdded ? `${COLORS[color].name} tote added to bag` : ""}
          </span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

/* Change the hrefs to your real routes or anchors. */
const SERVICES = [
  {
    id: "web",
    title: "Web development",
    href: "/services/web-development",
    bg: "bg-[#F1E7DE]",
    previewLabel: "Interactive preview of a website with an image slider",
    Preview: WebPreview,
  },
  {
    id: "software",
    title: "Custom software",
    href: "/services/custom-software",
    bg: "bg-[#F2EBE5]",
    previewLabel: "Interactive preview of a revenue dashboard",
    Preview: DashboardPreview,
  },
  {
    id: "mobile",
    title: "Mobile apps",
    href: "/services/mobile-apps",
    bg: "bg-[#F1E7E0]",
    previewLabel: "Interactive preview of a habit tracking app",
    Preview: MobilePreview,
  },
  {
    id: "wordpress",
    title: "WordPress",
    href: "/services/wordpress",
    bg: "bg-[#F2EAE3]",
    previewLabel: "Interactive preview of the WordPress editor",
    Preview: WordPressPreview,
  },
  {
    id: "shopify",
    title: "Shopify",
    href: "/services/shopify",
    bg: "bg-[#F3E8DF]",
    previewLabel: "Interactive preview of an online store product page",
    Preview: ShopPreview,
  },
];

const ServiceCard = ({ title, href, bg, previewLabel, Preview }) => (
  <article className="group min-w-0">
    <div
      role="group"
      aria-label={previewLabel}
      className={`h-[236px] overflow-hidden rounded-[14px] p-3 ${bg}`}
    >
      <Preview />
    </div>

    <a
      href={href}
      className={`mt-1 flex items-center justify-between rounded-md px-1 pt-1 ${focusRing}`}
    >
      <h3 className="text-[19px] font-semibold tracking-tight text-black md:text-[21px]">
        {title}
      </h3>
      <ArrowUpRight className="h-6 w-6 shrink-0 text-[#131515] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none" />
    </a>
  </article>
);

const ContactCard = () => (
  <div className="flex h-[236px] min-w-0 flex-col justify-center rounded-[14px] bg-[#62304D] px-8 py-6 md:px-14">
    <h3 className="font-serif text-[38px] leading-[0.98] text-[#FDFDFD] md:text-[43px]">
      Have a
      <br />
      project in
      <br />
      mind?
    </h3>

    <a
      href="#contact"
      className="group mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-md bg-[#FEFEFE] px-5 py-2 text-sm font-semibold text-[#522640] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#62304D] motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      Let’s talk
      <ArrowUpRight className="h-5 w-5" />
    </a>
  </div>
);

const ServicesSection = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#FEFDFD] px-5 pt-8 md:px-16 md:pt-10"
    >
      <div className="mx-auto max-w-7xl border-b border-[#E2E2E3] pb-7">
        <h2
          id="services-heading"
          className="mb-5 text-3xl font-semibold tracking-tight text-black md:text-[34px]"
        >
          Our services
        </h2>

        <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} {...s} />
          ))}
          <ContactCard />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;