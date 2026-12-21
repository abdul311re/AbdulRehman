import React, { useEffect, useMemo, useRef, useState } from "react";
import Lilen from "../../Assets/Selected/form-shirt.jpg";
import Elena from "../../Assets/Selected/avatar-elena.jpg";
import Daniel from "../../Assets/Selected/avatar-daniel.jpg";
import Aisha from "../../Assets/Selected/avatar-aisha.jpg";
import Omar from "../../Assets/Selected/avatar-omar.jpg";

const PLUM = "#673753";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#673753] focus-visible:ring-offset-2";

/* Purple scrollbar for the team directory only (no up/down arrow buttons).
   Plain CSS is used because the ::-webkit rules must not be mixed with
   scrollbar-color in Chrome: when both exist, Chrome ignores the ::-webkit
   rules and shows its own arrows. Firefox gets the standard properties. */
const scrollbar = "dir-scroll";

const SCROLLBAR_CSS = `
.dir-scroll::-webkit-scrollbar { width: 4px; height: 4px; }
.dir-scroll::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
.dir-scroll::-webkit-scrollbar-track { background: transparent; }
.dir-scroll::-webkit-scrollbar-thumb { background: #673753; border-radius: 9999px; }
.dir-scroll::-webkit-scrollbar-thumb:hover { background: #4a2338; }
@supports not selector(::-webkit-scrollbar) {
  .dir-scroll { scrollbar-width: thin; scrollbar-color: #673753 transparent; }
}
`;

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

const Icon = ({ children, className = "h-[14px] w-[14px]" }) => (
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
    {children}
  </svg>
);

const ArrowUpRight = ({ className = "h-6 w-6" }) => (
  <Icon className={className}>
    <path d="M6 14 14 6M7 6h7v7" />
  </Icon>
);

const SearchIcon = () => (
  <Icon>
    <circle cx="9" cy="9" r="5" />
    <path d="m13 13 4 4" />
  </Icon>
);

const BagIcon = () => (
  <Icon>
    <path d="M4.5 7h11l-1 10h-9l-1-10Z" />
    <path d="M7.5 7V6a2.5 2.5 0 0 1 5 0v1" />
  </Icon>
);

const UsersIcon = () => (
  <Icon>
    <circle cx="8" cy="7" r="3" />
    <path d="M2.5 16c.5-3 3-4.5 5.5-4.5s5 1.5 5.5 4.5" />
    <path d="M13 4.5a2.5 2.5 0 0 1 0 5M14.5 11.8c1.7.5 2.9 1.8 3.2 4.2" />
  </Icon>
);

const UserIcon = () => (
  <Icon>
    <circle cx="10" cy="7" r="3.2" />
    <path d="M4 17c.6-3.4 3-5 6-5s5.4 1.6 6 5" />
  </Icon>
);

const LayersIcon = () => (
  <Icon>
    <path d="m10 3 7 3.5-7 3.5-7-3.5L10 3Z" />
    <path d="m3 10 7 3.5 7-3.5M3 13.5 10 17l7-3.5" />
  </Icon>
);

const GearIcon = () => (
  <Icon>
    <circle cx="10" cy="10" r="3" />
    <path d="M10 2.5v2.2M10 15.3v2.2M2.5 10h2.2M15.3 10h2.2M4.7 4.7l1.6 1.6M13.7 13.7l1.6 1.6M4.7 15.3l1.6-1.6M13.7 6.3l1.6-1.6" />
  </Icon>
);

/* -------------------------------------------------------------------------- */
/*  Project 1: Form (Shopify storefront)                                      */
/*  Nav tabs change the hero copy. The button adds the shirt to the bag.      */
/* -------------------------------------------------------------------------- */

const FORM_TABS = [
  {
    id: "shop",
    label: "Shop",
    lines: ["Refined", "menswear", "for everyday."],
    sub: "Timeless pieces in natural fabrics.",
  },
  {
    id: "collections",
    label: "Collections",
    lines: ["Linen,", "cotton and", "wool."],
    sub: "Three fabrics, cut to last.",
  },
  {
    id: "about",
    label: "About",
    lines: ["Made slowly,", "worn for", "years."],
    sub: "A small label with simple standards.",
  },
];

const FormPreview = () => {
  const [tab, setTab] = useState("shop");
  const [bag, setBag] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const current = FORM_TABS.find((t) => t.id === tab);

  const addToBag = () => {
    setBag((n) => n + 1);
    setJustAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg bg-[#E4DDD7]">
      {/* Store nav */}
      <div className="flex h-10 shrink-0 items-center justify-between bg-[#F1EDE9] px-4 sm:h-11 sm:px-5">
        <span
          aria-hidden="true"
          className="font-serif text-[15px] tracking-[0.3em] text-black sm:text-base"
        >
          FORM
        </span>

        <div
          role="group"
          aria-label="Store sections"
          className="hidden items-center gap-3 text-[11px] text-black min-[380px]:flex sm:gap-4"
        >
          {FORM_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-pressed={tab === t.id}
              className={`border-b py-1 transition-colors motion-reduce:transition-none ${focusRing} ${
                tab === t.id
                  ? "border-black"
                  : "border-transparent text-black/70 hover:text-black"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-black">
          <SearchIcon />
          <span
            role="img"
            aria-label={`Bag, ${bag} ${bag === 1 ? "item" : "items"}`}
            className="relative"
          >
            <BagIcon />
            {bag > 0 && (
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-semibold text-white"
                style={{ backgroundColor: PLUM }}
              >
                {bag}
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Hero */}
      <div className="relative min-h-0 flex-1">
        <img
          src={Lilen}
          alt=""
          loading="lazy"
          className="absolute inset-y-0 right-0 h-full w-[68%] object-cover object-right [mask-image:linear-gradient(to_right,transparent,#000_32%)]"
        />

        <div className="relative z-10 flex h-full max-w-[58%] flex-col justify-center pl-4 sm:pl-5">
          <p
            key={current.id}
            aria-live="polite"
            className="font-serif text-[22px] font-medium leading-[1.05] tracking-[-0.01em] text-[#1B1B1B] min-[480px]:text-[28px] md:text-[21px] lg:text-[25px] xl:text-[28px]"
          >
            {current.lines.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
          <p className="mt-2 hidden text-[10px] leading-snug text-[#2B2B2B] min-[480px]:block sm:text-[11px]">
            {current.sub}
          </p>
          <button
            type="button"
            onClick={addToBag}
            className={`mt-3 inline-flex min-h-8 w-fit items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[10px] font-medium text-white transition-[background-color,transform] duration-200 hover:brightness-110 active:scale-[0.97] motion-reduce:transition-none sm:text-[11px] ${focusRing}`}
            style={{ backgroundColor: PLUM }}
          >
            {justAdded ? "Added to bag ✓" : "Shop the collection"}
            {!justAdded && (
              <Icon className="h-3 w-3">
                <path d="M6 14 14 6M7 6h7v7" />
              </Icon>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Project 2: Team directory (HR software)                                   */
/*  Sidebar tabs: Team (search + sort), People (details + filter),            */
/*  Roles (access groups), Settings (toggles that change the other tabs).     */
/* -------------------------------------------------------------------------- */

const PEOPLE = [
  {
    name: "Elena Morris",
    role: "Product Designer",
    dept: "Product",
    image: Elena,
    email: "elena.morris@company.com",
    location: "Lahore",
    status: "In office",
    access: "Member",
  },
  {
    name: "Daniel Park",
    role: "Engineering Lead",
    dept: "Engineering",
    image: Daniel,
    email: "daniel.park@company.com",
    location: "Karachi",
    status: "Remote",
    access: "Admin",
  },
  {
    name: "Aisha Khan",
    role: "Product Manager",
    dept: "Product",
    image: Aisha,
    email: "aisha.khan@company.com",
    location: "Islamabad",
    status: "In office",
    access: "Manager",
  },
  {
    name: "Omar Latif",
    role: "People Operations",
    dept: "People",
    image: Omar,
    email: "omar.latif@company.com",
    location: "Lahore",
    status: "In office",
    access: "Admin",
  },
  {
    name: "Sara Malik",
    role: "Data Analyst",
    dept: "Engineering",
    email: "sara.malik@company.com",
    location: "Lahore",
    status: "Remote",
    access: "Member",
  },
  {
    name: "Zain Iqbal",
    role: "Support Lead",
    dept: "People",
    email: "zain.iqbal@company.com",
    location: "Karachi",
    status: "On leave",
    access: "Viewer",
  },
];

const ACCESS_ROLES = [
  { name: "Admin", desc: "Full access, billing and settings" },
  { name: "Manager", desc: "Edit people and approve changes" },
  { name: "Member", desc: "View the directory, edit own profile" },
  { name: "Viewer", desc: "View the directory only" },
];

const STATUS_STYLE = {
  "In office": "bg-[#E6F2EA] text-[#2F6B45]",
  Remote: "bg-[#E8EEF7] text-[#2F4F7F]",
  "On leave": "bg-[#F6EBDD] text-[#8A5A1E]",
};

const DEFAULT_SETTINGS = { showEmail: true, sortAZ: false, notify: true };

const VIEWS = [
  { id: "team", label: "Team", title: "Team directory", Icon: UsersIcon },
  { id: "people", label: "People", title: "People", Icon: UserIcon },
  { id: "roles", label: "Roles", title: "Roles", Icon: LayersIcon },
  { id: "settings", label: "Settings", title: "Settings", Icon: GearIcon },
];

/* Wide cards show the sidebar and extra columns; narrow cards show the tab row.
   The two sets of classes are exact opposites. */
const wideOnly = "hidden min-[480px]:flex md:hidden lg:flex";
const narrowOnly = "flex min-[480px]:hidden md:flex lg:hidden";

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const Avatar = ({ person, size = "h-7 w-7" }) =>
  person.image ? (
    <img
      src={person.image}
      alt=""
      loading="lazy"
      className={`${size} shrink-0 rounded-full bg-[#E4E4E4] object-cover`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`${size} flex shrink-0 items-center justify-center rounded-full bg-[#E9DDE4] text-[10px] font-semibold text-[#673753]`}
    >
      {initials(person.name)}
    </span>
  );

const StatusPill = ({ status }) => (
  <span
    className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-medium ${STATUS_STYLE[status]}`}
  >
    {status}
  </span>
);

const Switch = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-200 motion-reduce:transition-none ${focusRing} ${
      checked ? "bg-[#673753]" : "bg-[#CFCFCF]"
    }`}
  >
    <span
      aria-hidden="true"
      className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 motion-reduce:transition-none ${
        checked ? "translate-x-4" : "translate-x-0"
      }`}
    />
  </button>
);

/* ---- Team view ---------------------------------------------------------- */

const COLUMNS = [
  { key: "name", label: "Name", cell: "w-[42%]" },
  { key: "role", label: "Role", cell: "flex-1" },
  { key: "dept", label: "Department", cell: `${wideOnly} w-[28%] shrink-0` },
];

const TeamView = ({ query, sortAZ }) => {
  const [sort, setSort] = useState(null); // { key, dir } or null
  const activeSort = sort || (sortAZ ? { key: "name", dir: "asc" } : null);

  const people = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PEOPLE.filter((p) =>
      [p.name, p.role, p.dept].some((v) => v.toLowerCase().includes(q))
    );
    if (activeSort) {
      list = [...list].sort((a, b) => {
        const r = a[activeSort.key].localeCompare(b[activeSort.key]);
        return activeSort.dir === "asc" ? r : -r;
      });
    }
    return list;
  }, [query, activeSort]);

  const toggleSort = (key) =>
    setSort(
      activeSort && activeSort.key === key
        ? { key, dir: activeSort.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" }
    );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mt-3 flex items-center text-[10px] font-semibold text-black">
        {COLUMNS.map((c) => {
          const active = activeSort && activeSort.key === c.key;
          return (
            <span key={c.key} className={c.cell}>
              <button
                type="button"
                onClick={() => toggleSort(c.key)}
                aria-label={`Sort by ${c.label.toLowerCase()}${
                  active
                    ? `, currently ${activeSort.dir === "asc" ? "ascending" : "descending"}`
                    : ""
                }`}
                className={`inline-flex items-center gap-0.5 rounded px-0.5 hover:text-[#673753] ${focusRing}`}
              >
                {c.label}
                <span aria-hidden="true" className="w-2 text-[9px]">
                  {active ? (activeSort.dir === "asc" ? "↑" : "↓") : ""}
                </span>
              </button>
            </span>
          );
        })}
      </div>

      <ul className={`mt-1.5 min-h-0 flex-1 overflow-y-auto pb-2 ${scrollbar}`}>
        {people.map((p) => (
          <li
            key={p.name}
            className="flex items-center border-t border-[#E6E6E6] py-1 text-[10px] text-[#222]"
          >
            <span className="flex w-[42%] min-w-0 items-center gap-2">
              <Avatar person={p} />
              <b className="truncate font-semibold text-black">{p.name}</b>
            </span>
            <span className="min-w-0 flex-1 truncate pr-2">{p.role}</span>
            <span className={`${wideOnly} w-[28%] shrink-0`}>{p.dept}</span>
          </li>
        ))}

        {people.length === 0 && (
          <li className="border-t border-[#E6E6E6] py-6 text-center text-[11px] text-gray-600">
            No one matches “{query.trim()}”.
          </li>
        )}
      </ul>

      <span className="sr-only" aria-live="polite">
        {people.length} {people.length === 1 ? "person" : "people"} shown
      </span>
    </div>
  );
};

/* ---- People view -------------------------------------------------------- */

const DEPTS = ["All", ...Array.from(new Set(PEOPLE.map((p) => p.dept)))];

const PeopleView = ({ showEmail }) => {
  const [dept, setDept] = useState("All");
  const list = PEOPLE.filter((p) => dept === "All" || p.dept === dept);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        role="group"
        aria-label="Filter by department"
        className={`mt-2 flex gap-1.5 overflow-x-auto pb-0.5 ${scrollbar}`}
      >
        {DEPTS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDept(d)}
            aria-pressed={dept === d}
            className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors motion-reduce:transition-none ${focusRing} ${
              dept === d
                ? "border-[#673753] bg-[#673753] text-white"
                : "border-[#E0E0E0] bg-white text-[#333] hover:border-[#673753]"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <ul className={`mt-2 min-h-0 flex-1 overflow-y-auto pb-2  pr-4 ${scrollbar}`}>
        {list.map((p) => (
          <li
            key={p.name}
            className="flex items-center gap-2 border-t border-[#E6E6E6] py-1.5 text-[10px] text-[#222]"
          >
            <Avatar person={p} size="h-8 w-8" />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[11px] font-semibold text-black">
                {p.name}
              </b>
              <span className="block truncate text-gray-600">
                {showEmail ? p.email : p.role}
              </span>
            </span>
            <span className={`${wideOnly} w-[22%] shrink-0 truncate`}>
              {p.location}
            </span>
            <StatusPill status={p.status} />
          </li>
        ))}
      </ul>

      <span className="sr-only" aria-live="polite">
        {list.length} {list.length === 1 ? "person" : "people"} shown
      </span>
    </div>
  );
};

/* ---- Roles view --------------------------------------------------------- */

const RolesView = () => {
  const [open, setOpen] = useState("Admin");

  return (
    <ul className={`mt-2 min-h-0 flex-1 overflow-y-auto pb-2 ${scrollbar}`}>
      {ACCESS_ROLES.map((r) => {
        const members = PEOPLE.filter((p) => p.access === r.name);
        const isOpen = open === r.name;
        return (
          <li key={r.name} className="border-t border-[#E6E6E6]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : r.name)}
              aria-expanded={isOpen}
              className={`flex w-full items-center gap-2 rounded py-2 text-left ${focusRing}`}
            >
              <span className="min-w-0 flex-1">
                <b className="block text-[11px] font-semibold text-black">
                  {r.name}
                </b>
                <span className="block truncate text-[10px] text-gray-600">
                  {r.desc}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-[#EFE6EB] px-2 py-0.5 text-[10px] font-semibold text-[#673753]">
                {members.length} {members.length === 1 ? "person" : "people"}
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 text-[10px] text-gray-500 transition-transform duration-200 motion-reduce:transition-none ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                ⌄
              </span>
            </button>

            {isOpen && (
              <ul className="mb-2 space-y-1.5 pl-1">
                {members.map((p) => (
                  <li
                    key={p.name}
                    className="flex items-center gap-2 text-[10px] text-[#222]"
                  >
                    <Avatar person={p} size="h-6 w-6" />
                    <b className="font-semibold text-black">{p.name}</b>
                    <span className="truncate text-gray-600">{p.role}</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
};

/* ---- Settings view ------------------------------------------------------ */

const SETTING_ROWS = [
  {
    key: "showEmail",
    label: "Show email addresses",
    desc: "Shows emails instead of job titles on the People tab.",
  },
  {
    key: "sortAZ",
    label: "Sort team A to Z",
    desc: "Lists the Team tab alphabetically by name.",
  },
  {
    key: "notify",
    label: "Email me about new hires",
    desc: "Get a note when someone joins the directory.",
  },
];

const SettingsView = ({ settings, setSettings }) => {
  const isDefault = Object.keys(DEFAULT_SETTINGS).every(
    (k) => settings[k] === DEFAULT_SETTINGS[k]
  );

  return (
    <div className={`mt-2 min-h-0 flex-1 overflow-y-auto pb-2 ${scrollbar}`}>
      {SETTING_ROWS.map((row) => (
        <div
          key={row.key}
          className="flex items-center justify-between gap-3 border-t border-[#E6E6E6] py-2.5"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-black">{row.label}</p>
            <p className="text-[10px] leading-snug text-gray-600">{row.desc}</p>
          </div>
          <Switch
            checked={settings[row.key]}
            label={row.label}
            onChange={(v) => setSettings((s) => ({ ...s, [row.key]: v }))}
          />
        </div>
      ))}

      <div className="border-t border-[#E6E6E6] pt-2.5">
        <button
          type="button"
          onClick={() => setSettings(DEFAULT_SETTINGS)}
          disabled={isDefault}
          className={`rounded text-[11px] font-medium underline underline-offset-2 disabled:no-underline disabled:opacity-40 ${focusRing}`}
          style={{ color: PLUM }}
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
};

/* ---- Card --------------------------------------------------------------- */

const TeamPreview = () => {
  const [view, setView] = useState("team");
  const [query, setQuery] = useState("");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const current = VIEWS.find((v) => v.id === view);

  return (
    <div className="flex h-full overflow-hidden rounded-lg bg-[#F5F5F5]">
      <style>{SCROLLBAR_CSS}</style>
      {/* Sidebar (wide cards) */}
      <nav
        aria-label="Directory sections"
        className={`${wideOnly} w-[26%] max-w-[112px] shrink-0 flex-col gap-1 bg-[#F0F0F0] p-2.5`}
      >
        {VIEWS.map(({ id, label, Icon: NavIcon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setView(id)}
            aria-current={view === id ? "page" : undefined}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11px] text-[#222] transition-colors motion-reduce:transition-none ${focusRing} ${
              view === id ? "bg-white shadow-sm" : "hover:bg-white/60"
            }`}
          >
            <NavIcon />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col border-l border-[#E6E6E6] bg-[#F8F8F8] px-4 pt-3 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <h4 className="truncate text-[15px] font-semibold text-black sm:text-[17px]">
            {current.title}
          </h4>
          {view === "team" && (
            <label className="flex h-7 w-24 shrink-0 items-center gap-1.5 rounded-md border border-[#E3E3E3] bg-white px-2 text-[#333] focus-within:ring-2 focus-within:ring-[#673753] sm:w-32">
              <SearchIcon />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search by name, role or department"
                className="min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-gray-400"
              />
            </label>
          )}
        </div>

        {/* Tab row (narrow cards) */}
        <div
          role="group"
          aria-label="Directory sections"
          className={`${narrowOnly} mt-2 gap-1 overflow-x-auto ${scrollbar}`}
        >
          {VIEWS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              aria-current={view === id ? "page" : undefined}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors motion-reduce:transition-none ${focusRing} ${
                view === id
                  ? "bg-[#673753] text-white"
                  : "bg-white text-[#333] hover:bg-[#EFE6EB]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {view === "team" && <TeamView query={query} sortAZ={settings.sortAZ} />}
        {view === "people" && <PeopleView showEmail={settings.showEmail} />}
        {view === "roles" && <RolesView />}
        {view === "settings" && (
          <SettingsView settings={settings} setSettings={setSettings} />
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

/* Change the hrefs to your real project pages. */
const PROJECTS = [
  {
    id: "form",
    title: "Form",
    type: "Shopify storefront",
    result: "Custom theme & natural-fabric menswear",
    href: "/work/form",
    frameBg: "bg-[#F5EDEA]",
    previewLabel: "Interactive preview of the Form online store",
    Preview: FormPreview,
  },
  {
    id: "team-directory",
    title: "Team directory",
    type: "HR management software",
    result: "Find colleagues by role or department",
    href: "/work/team-directory",
    frameBg: "bg-[#F4F2F3]",
    previewLabel: "Interactive preview of the team directory",
    Preview: TeamPreview,
  },
];

const ProjectCard = ({
  title,
  type,
  result,
  href,
  frameBg,
  previewLabel,
  Preview,
}) => (
  <article className="group min-w-0">
    {/* Interactive demo: controls inside can't sit within a link */}
    <div
      role="group"
      aria-label={previewLabel}
      className={`h-[320px] overflow-hidden rounded-[14px] p-3 sm:h-[360px] sm:p-4 ${frameBg}`}
    >
      <Preview />
    </div>

    {/* Only the text row is the link to the project */}
    <a
      href={href}
      className={`mt-2 flex items-start justify-between gap-4 rounded-md px-1 ${focusRing}`}
    >
      <div className="min-w-0">
        <h3 className="text-[22px] font-semibold leading-tight tracking-tight text-black">
          {title}
        </h3>
        <p className="mt-1 text-[17px] leading-snug text-[#3F3F3F]">{type}</p>
        <p className="text-[17px] leading-snug" style={{ color: PLUM }}>
          {result}
        </p>
      </div>
      <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-[#131515] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none" />
    </a>
  </article>
);

const SelectedWork = () => {
  return (
    <section
      id="portfolio"
      aria-labelledby="work-heading"
      className="w-full bg-[#FEFDFD] px-5 py-8 md:px-16 md:py-10"
    >
      <div className="mx-auto max-w-7xl border-b border-[#E2E2E3] pb-7">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            id="work-heading"
            className="text-3xl font-bold tracking-tight text-black md:text-4xl"
          >
            Selected work
          </h2>

          <a
            href="/work"
            className={`group inline-flex min-h-11 items-center gap-1.5 rounded-md text-base font-medium transition-colors hover:text-[#4a2338] sm:text-lg md:text-xl ${focusRing}`}
            style={{ color: PLUM }}
          >
            All projects
            <ArrowUpRight className="h-[1.1em] w-[1.1em] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-8 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;