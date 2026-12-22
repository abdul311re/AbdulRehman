import { useRef, useState } from "react";

const VIEWS = {
  full: { label: "Full view", width: "w-full sm:w-[82%]", radius: 12, border: "transparent", columns: "grid-cols-2 sm:grid-cols-3" },
  tablet: { label: "Tab view", width: "w-[84%] sm:w-[63%]", radius: 18, border: "#000000", columns: "grid-cols-2" },
  mobile: { label: "Mobile view", width: "w-[68%] sm:w-[33%]", radius: 24, border: "#000000", columns: "grid-cols-1" },
};

const PAGES = ["Home", "Projects", "About", "Contact"];

const SERIF = "'Playfair Display', Georgia, serif";

// Free Unsplash photos: replace them with screenshots of your real work
const photo = (id) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=700&auto=format&fit=crop`;

const PROJECTS = [
  { title: "Bloom Store", text: "Online flower shop", type: "Online store", detail: "A shop where customers browse bouquets and order online.", nav: "Shop", img: photo("1573655593636-be331a1d824a") },
  { title: "Fit Track", text: "Gym booking app", type: "Booking app", detail: "Members see the class timetable and book a place.", nav: "Classes", img: photo("1657803778187-187c5f625f4e") },
  { title: "Casa Homes", text: "Property website", type: "Property listings", detail: "Visitors explore homes and ask for a viewing.", nav: "Homes", img: photo("1613490493576-7fde63acd811") },
];

// A small website preview: a simple top bar above a photo
function SitePreview({ title, nav, img, className = "" }) {
  return (
    <div aria-hidden="true" className={`flex flex-col overflow-hidden rounded-md border border-ar-cool-gray-border bg-white ${className}`}>
      <div className="flex shrink-0 items-center justify-between gap-1 px-1.5 py-1 text-[6px]">
        <span className="truncate font-semibold">{title}</span>
        <span className="text-ar-muted">{nav}</span>
      </div>
      {/* The stone colour shows while the photo loads, or if it fails */}
      <div className="min-h-0 flex-1 bg-ar-linen">
        <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
    </div>
  );
}

function ProjectCards({ columns }) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      {PROJECTS.map((project) => (
        <article key={project.title} className="group">
          <div className="rounded-lg bg-ar-linen p-1.5">
            <SitePreview {...project} className="h-20 transition group-hover:shadow-md" />
          </div>
          <h4 className="mt-1.5 text-[9px] font-semibold">{project.title}</h4>
          <p className="text-[8px] text-ar-muted">{project.text}</p>
          <p className="text-[8px] text-ar-accent-muted">{project.type}</p>
        </article>
      ))}
    </div>
  );
}

function PageTitle({ eyebrow, title, text }) {
  return (
    <div className="rounded-lg bg-ar-stone p-3">
      <p className="text-[7px] font-semibold uppercase tracking-[.12em] text-ar-primary">{eyebrow}</p>
      <h3 className="mt-1 text-[18px] leading-[1.15]" style={{ fontFamily: SERIF }}>{title}</h3>
      <p className="mt-1 text-[8px] leading-relaxed text-ar-muted">{text}</p>
    </div>
  );
}

function ContactPrompt({ setPage }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-ar-primary p-3 text-white">
      <p className="text-[12px]" style={{ fontFamily: SERIF }}>Have a project in mind?</p>
      <button type="button" onClick={() => setPage("Contact")} className="rounded bg-white px-2.5 py-1 text-[8px] font-semibold text-ar-dark-aubergine transition hover:bg-ar-stone">
        Start a project {"\u2197\uFE0E"}
      </button>
    </div>
  );
}

function HomePage({ columns, setPage }) {
  const stacked = columns === "grid-cols-1";

  return (
    <>
      {/* Featured project */}
      <div className={`grid gap-3 rounded-lg bg-ar-stone p-3 ${stacked ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-[2fr_3fr] sm:items-center"}`}>
        <div className={stacked ? "order-2" : "order-2 sm:order-none"}>
          <p className="text-[7px] font-semibold uppercase tracking-[.12em] text-ar-primary">Featured project</p>
          <h3 className="mt-1 text-[18px] leading-[1.15]" style={{ fontFamily: SERIF }}>Bloom Store</h3>
          <p className="mt-1 text-[8px] leading-relaxed text-ar-muted">An online shop for a flower studio.</p>
          <button type="button" onClick={() => setPage("Projects")} className="mt-2 rounded bg-ar-primary px-2.5 py-1 text-[8px] font-semibold text-white transition hover:bg-ar-dark-aubergine">
            See projects
          </button>
        </div>
        <SitePreview {...PROJECTS[0]} className="h-32 shadow-md" />
      </div>
      <h4 className="pt-2 text-[10px] font-semibold">Recent work</h4>
      <ProjectCards columns={columns} />
    </>
  );
}

function ProjectsPage({ columns, setPage }) {
  const stacked = columns === "grid-cols-1";

  return (
    <>
      <PageTitle eyebrow="Selected work" title="Our projects" text="A few sample builds for small and growing businesses." />
      {PROJECTS.map((project, i) => (
        <article key={project.title} className={`grid gap-3 border-b border-ar-border py-2 ${stacked ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 sm:items-center"}`}>
          {/* Every second row puts the preview on the right */}
          <SitePreview {...project} className={`h-24 ${!stacked && i % 2 ? "sm:order-2" : ""}`} />
          <div>
            <p className="text-[7px] font-semibold uppercase tracking-[.12em] text-ar-primary">{project.type}</p>
            <h4 className="mt-1 text-[13px]" style={{ fontFamily: SERIF }}>{project.title}</h4>
            <p className="mt-1 text-[8px] leading-relaxed text-ar-muted">{project.detail}</p>
          </div>
        </article>
      ))}
      <ContactPrompt setPage={setPage} />
    </>
  );
}

const STEPS = [
  { title: "Design", text: "We plan the pages and design for mobile first." },
  { title: "Development", text: "We build a fast site, typically launched in 4–8 weeks." },
  { title: "Support", text: "Care is included after launch." },
];

function AboutPage({ columns, setPage }) {
  return (
    <>
      <PageTitle eyebrow="Our studio" title="About us" text="We are a small team of designers and developers who turn ideas into fast, simple websites and apps." />
      <h4 className="pt-2 text-[10px] font-semibold">How we work</h4>
      <ol className={`grid gap-3 ${columns}`}>
        {STEPS.map(({ title, text }, i) => (
          <li key={title} className="border-t border-ar-primary/30 pt-2">
            <span className="text-[16px] text-ar-primary" style={{ fontFamily: SERIF }}>0{i + 1}</span>
            <h5 className="mt-1 text-[10px] font-semibold">{title}</h5>
            <p className="mt-0.5 text-[8px] leading-relaxed text-ar-muted">{text}</p>
          </li>
        ))}
      </ol>
      <ContactPrompt setPage={setPage} />
    </>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const field = "w-full rounded-md border border-ar-border bg-white px-2 py-1.5 text-[9px]";

  return (
    <>
      <PageTitle eyebrow="Get in touch" title="Contact us" text="Tell us about your project. hello@example.com" />
      {sent ? (
        <p role="status" className="rounded-md bg-ar-linen p-3 text-[10px]">Thanks! This is a demo, so nothing was sent.</p>
      ) : (
        <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <input required aria-label="Name" placeholder="Your name" className={field} />
          <input required type="email" aria-label="Email" placeholder="Email" className={field} />
          <textarea required aria-label="Message" placeholder="Message" rows="3" className={field} />
          <button type="submit" className="rounded-md bg-ar-primary px-3 py-1.5 text-[9px] font-medium text-white transition hover:bg-ar-dark-aubergine">Send message</button>
        </form>
      )}
    </>
  );
}

const PAGE_CONTENT = { Home: HomePage, Projects: ProjectsPage, About: AboutPage, Contact: ContactPage };

function BrowserPreview({ page, setPage }) {
  const [view, setView] = useState("full");
  const [menuOpen, setMenuOpen] = useState(false);
  const { width, radius, border, columns } = VIEWS[view];
  const mobile = view === "mobile";
  const Page = PAGE_CONTENT[page];

  const openPage = (name) => {
    setPage(name);
    setMenuOpen(false);
  };

  return (
    <div className="relative mx-auto w-full max-w-[600px] md:pt-4 pt-8">
      <style>{"@keyframes bp-fade { from { opacity: 0; transform: translateY(6px); } }"}</style>

      <div className="absolute left-1/2 top-4 z-20 -translate-x-1/3 sm:left-auto sm:right-[6%] sm:translate-x-0 md:top-0 flex gap-0.5 whitespace-nowrap rounded-full bg-ar-primary p-1 shadow-md" role="group" aria-label="Preview size">
        {Object.entries(VIEWS).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            onClick={() => { setView(key); setMenuOpen(false); }}
            aria-pressed={view === key}
            className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition ${view === key ? "bg-white text-ar-primary" : "text-white hover:bg-white/15"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Background panel */}
      <div className="rounded-2xl bg-ar-stone px-2 pb-12 pt-7 sm:px-3 sm:pb-10">
        {/* Device screen: change the h- values to make it shorter or taller */}
        <div
          className={`relative mx-auto flex h-[390px] sm:h-[330px] ${width} flex-col overflow-hidden border-[3px] bg-white text-ar-black shadow-lg transition-all duration-500 ease-in-out motion-reduce:transition-none`}
          style={{ borderRadius: radius, borderColor: border }}
        >
          <div className="flex h-6 shrink-0 items-center justify-center gap-2 border-b border-ar-border px-2">
            {mobile ? (
              <span className="h-2.5 w-10 rounded-full bg-ar-black" />
            ) : (
              <>
                <span className="flex gap-1">
                  {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-ar-border" />)}
                </span>
                <span className="flex-1 truncate rounded bg-ar-linen px-2 text-[8px] leading-[14px] text-ar-muted">
                artisticrule.com{page === "Home" ? "" : `/${page.toLowerCase()}`}
                </span>
              </>
            )}
          </div>

          <nav className="relative flex shrink-0 items-center justify-between px-3 py-2">
            <button type="button" onClick={() => openPage("Home")} className="whitespace-nowrap text-[11px]" style={{ fontFamily: SERIF }}>
              Artistic Rule
            </button>
            {mobile ? (
              <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen} className="px-1 text-[13px] leading-none">
                ☰
              </button>
            ) : (
              <div className="flex gap-2.5">
                {PAGES.slice(1).map((name) => (
                  <button key={name} type="button" onClick={() => openPage(name)} aria-current={page === name ? "page" : undefined} className={`text-[8px] ${page === name ? "font-bold text-ar-primary" : "text-ar-muted"}`}>
                    {name}
                  </button>
                ))}
              </div>
            )}
            {mobile && menuOpen && (
              <div className="absolute inset-x-2 top-full z-10 flex flex-col rounded-md border border-ar-border bg-white p-1 shadow-lg">
                {PAGES.map((name) => (
                  <button key={name} type="button" onClick={() => openPage(name)} className={`rounded px-2 py-1.5 text-left text-[10px] ${page === name ? "bg-ar-linen font-semibold" : ""}`}>
                    {name}
                  </button>
                ))}
              </div>
            )}
          </nav>

          {/* The key restarts the fade and scrolls to the top on each page change */}
          <div key={page} className="min-h-0 flex-1 space-y-2 overflow-y-auto px-2.5 pb-4 [scrollbar-width:none] [zoom:1.15] sm:[zoom:1]" style={{ animation: "bp-fade .35s ease" }}>
            <Page columns={columns} setPage={openPage} />
          </div>
        </div>
      </div>

      {/* Floating performance badge */}
      <div className="pointer-events-none absolute bottom-2 left-3 z-10 flex items-center gap-2 whitespace-nowrap rounded-full border border-ar-border bg-ar-background py-1.5 pl-1.5 pr-3.5 shadow-lg">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ar-primary text-[9px] font-bold text-ar-primary">98</span>
        <span className="text-[9px] font-medium text-ar-black">Performance score</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const [page, setPage] = useState("Home");
  const previewRef = useRef(null);

  // On phones the preview sits below the buttons, so bring it into view
  const showPage = (name) => {
    setPage(name);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    previewRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
  };

  return (
    <section className="mx-auto grid max-w-[1310px] items-center gap-8 px-5 pb-10 md:pt-16 pt-10 font-sans text-ar-black sm:px-8 md:grid-cols-2 md:gap-4 md:pb-14 md:pt-14 lg:px-11 [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-ar-accent-muted">
      <div className="relative z-10 min-w-0">
        <div className="mb-4 flex items-center gap-4 text-[10px] font-semibold tracking-[.13em]">
          <span>CUSTOM DEVELOPMENT</span><span className="h-px w-16 bg-ar-border" />
        </div>
        <h1 className="max-w-[620px] font-sans text-[clamp(34px,4.2vw,56px)] font-semibold leading-[1.08] tracking-[-1.2px]">
          Custom Website<br />Built for <em className="text-ar-accent">Your Vision.</em>
        </h1>
        <p className="mt-5 max-w-[490px] text-[14px] leading-[1.65] text-ar-muted">
          From idea to launch — we build scalable, secure and high-performance web applications tailored to your needs.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <button type="button" onClick={() => showPage("Contact")} className="rounded-lg bg-ar-primary px-5 py-3 text-[12px] font-medium text-white transition hover:bg-ar-dark-aubergine">Start a project {"\u2197\uFE0E"}</button>
          <button type="button" onClick={() => showPage("Projects")} className="text-[12px] font-semibold text-ar-accent underline underline-offset-4">View our work {"\u2197\uFE0E"}</button>
        </div>
        <dl className="mt-12 grid max-w-[440px] grid-cols-3 gap-3 border-t border-ar-border pt-5 sm:gap-4 sm:grid-cols-[repeat(3,auto)] sm:justify-between">
          {[
            ["Typical launch", "4–8 weeks"],
            ["Build approach", "Mobile-first"],
            ["After launch", "Care included"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[10px] text-ar-muted">{label}</dt>
              <dd className="mt-1 text-[13px] font-bold text-ar-foreground sm:whitespace-nowrap sm:text-[15px] lg:text-[16px]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div ref={previewRef} className="min-w-0">
        <BrowserPreview page={page} setPage={setPage} />
      </div>
    </section>
  );
}