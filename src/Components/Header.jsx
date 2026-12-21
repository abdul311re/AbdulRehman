
import { useState, useEffect } from "react";

import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  PopoverGroup,
} from "@headlessui/react";

import {
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

import {
  ChevronDownIcon,
} from "@heroicons/react/20/solid";

import Sasuke from "../../public/Phone.svg";
import Arlogo from "../Assets/ArLogo.png";

import { FaAngleRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

import Login from "./AdminLogin/Login";

// -------------------- DATA --------------------

const products = [
  {
    name: "Analytics",
    description: "Get a better understanding of your traffic",
    path: "/first",
  },
  {
    name: "Engagement",
    description: "Speak directly to your customers",
    href: "#",
  },
  {
    name: "Security",
    description: "Your customers’ data will be safe and secure",
    href: "#",
  },
  {
    name: "Integrations",
    description: "Connect with third-party tools",
    href: "#",
  },
  {
    name: "Automations",
    description: "Build strategic funnels that will convert",
    Route: "/Get-a-Quote",
  },
  {
    name: "Quotation",
    description: "Get a Quote",
    href: "#",
    Route: "/Get-a-Quote",
  },
];

const Services = [
  {
    name: "Website Development",
    Route: "/Website",
    subServices: [
      { name: "WordPress Development", Route: "/Website" },
      { name: "Ecommerce Website Development", Route: "/Website" },
      { name: "Web Portals", Route: "/Website" },
    ],
  },
  {
    name: "Mobile App Development",
    Route: "/Mobile",
    subServices: [
      { name: "IOS App Development", Route: "/Mobile" },
      { name: "Andriod App Development", Route: "/Mobile" },
      { name: "Cross Platfrom App Development", Route: "/Mobile" },
    ],
  },
  {
    name: "Custom Software Development",
    Route: "/Software",
    subServices: [
      { name: "ERP Solution", Route: "/Software" },
      { name: "CRM Solution", Route: "/Software" },
      { name: "CMS Solution", Route: "/Software" },
    ],
  },
  {
    name: "Game Development",
    Route: "/Game",
    subServices: [
      { name: "2D Game Development", Route: "/Game" },
      { name: "3D Game Development", Route: "/Game" },
      { name: "Web3 Game Development", Route: "/Game" },
    ],
  },
  {
    name: "Artificial Intelligence",
    Route: "/Artificial",
    subServices: [
      { name: "Generative AI", Route: "/Model" },
      { name: "Natural Language Processing", Route: "/Website" },
      { name: "Speech Recognition", Route: "/Website" },
    ],
  },
  {
    name: "Digital Marketing Services",
    Route: "/Website",
    subServices: [
      { name: "Social Media Marketing", Route: "/Mobile" },
      { name: "Search Engine Marketing", Route: "/Mobile" },
      { name: "Search Engine Optimization", Route: "/Website" },
    ],
  },
];


// -------------------- MOBILE SVG ICONS --------------------

const NavIcon = ({ type }) => {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "w-[22px] h-[22px] shrink-0 text-[#000000]",
  };

  const icons = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9" />
        <path d="M9 20v-7h6v7" />
      </>
    ),

    services: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M9 4v6M15 4v6" />
      </>
    ),

    product: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),

    portfolio: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 4v5" />
      </>
    ),

    about: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),

    quote: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),

    contact: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),

    blog: (
      <>
        <path d="M5 3h10l4 4v14H5z" />
        <path d="M15 3v5h4M8 12h8M8 16h8" />
      </>
    ),

    insight: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .9-1.8 1.2-1.8 2.8M12 17h.01" />
      </>
    ),

    login: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
  };

  return <svg {...commonProps}>{icons[type]}</svg>;
};


// -------------------- HEADER --------------------

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const location = useLocation();

  const [mobileTimeout, setMobileTimeout] = useState(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [location]);

  const handleMouseEnter = (dropdown) => {
    if (mobileTimeout) {
      clearTimeout(mobileTimeout);
      setMobileTimeout(null);
    }

    setOpenDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setOpenDropdown(null);
    }, 300);

    setMobileTimeout(timeout);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  const navLinkClass =
    "text-[15px] font-medium leading-6 text-[#060505] hover:text-[#5F2648] transition-colors";

  const mobileLinkClass =
    "flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium text-[#060505] hover:bg-[#F1E7E0] hover:text-[#5F2648] transition-colors";

  const dropdownLinkClass =
    "block rounded-lg px-4 py-2.5 text-[13px] text-[#424040] hover:bg-[#F1E7E0] hover:text-[#5F2648] transition-colors";


  return (
    <header className="bg-ar-background sticky top-0 z-50 mx-5 md:mx-0">

      <nav
        aria-label="Global"
        className="flex items-center justify-between py-1 md:py-4 lg:px-0 md:mx-16 mx-0 md:px-10 border-b border-ar-border"
      >

        {/* LOGO */}

        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Artistic Rule</span>

            <img
              alt="Artistic Rule"
              src={Arlogo}
              className="h-14 lg:h-18 w-auto absolute top-0 md:top-2"
            />
          </Link>
        </div>


        {/* MOBILE MENU BUTTON */}

        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-md px-2 py-3 text-[#000000] hover:text-[#5F2648] transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>
        </div>


        {/* DESKTOP NAVIGATION */}

        <PopoverGroup className="hidden lg:flex lg:items-center lg:gap-x-8">

          <Link to="/" className={navLinkClass}>
            Home
          </Link>


          {/* SERVICES DESKTOP DROPDOWN */}

          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("services")}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center gap-x-1 cursor-pointer py-2">
              <span className={navLinkClass}>Services</span>

              <ChevronDownIcon
                className={`h-5 w-5 text-[#5F2648] transition-transform duration-300 ${
                  openDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </div>

            {openDropdown === "services" && (
              <div
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
                className="fixed top-15 left-0 z-50 mt-3 w-screen bg-[#FEFDFD] shadow-lg border-t border-[#E2E2E3]"
              >
                <div className="px-10 flex">

                  <div className="w-[35%] py-5">
                    <h3 className="font-bold xl:text-[16px] text-xs text-[#060505]">
                      Designed For Victory
                    </h3>

                    <p className="xl:text-sm text-xs pt-2 text-[#424040]">
                      Empowering businesses with innovative, future-focused
                      technology. We deliver tailored solutions to drive rapid
                      digital growth across global industries.
                    </p>

                    <div className="flex items-center justify-center">
                      <img
                        alt="Technology illustration"
                        src={Sasuke}
                        className="xl:w-56 w-40"
                      />
                    </div>
                  </div>


                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:gap-x-6 gap-y-4 lg:w-full h-full xl:mx-5 mb-5 divide-y divide-[#E2E2E3]">

                    {Services.map((item, index) => (
                      <div key={index} className="group pt-5 px-4">

                        <Link
                          to={item.Route}
                          className="block font-bold text-[#060505] text-xs xl:text-[16px] hover:text-[#5F2648]"
                        >
                          {item.name}
                        </Link>

                        {item.subServices && (
                          <ul className="list-none pl-0 mt-2 space-y-1">
                            {item.subServices.map((sub, subIndex) => (
                              <li
                                key={subIndex}
                                className="xl:text-sm text-xs text-[#424040] hover:text-[#5F2648]"
                              >
                                <Link
                                  to={sub.Route}
                                  className="flex items-center"
                                >
                                  <FaAngleRight className="text-[#5F2648] mr-2" />
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}

                      </div>
                    ))}

                  </div>
                </div>
              </div>
            )}
          </div>


          <Link to="/Aboutus" className={navLinkClass}>
            About Us
          </Link>

          <Link to="/Portfolio" className={navLinkClass}>
            Portfolio
          </Link>

          <Link to="/Blog" className={navLinkClass}>
            Blog
          </Link>


          {/* INSIGHT DESKTOP DROPDOWN */}

          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("insight")}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex items-center gap-x-1 cursor-pointer py-2">
              <span className={navLinkClass}>Insight</span>

              <ChevronDownIcon
                className={`h-5 w-5 text-[#5F2648] transition-transform duration-300 ${
                  openDropdown === "insight" ? "rotate-180" : ""
                }`}
              />
            </div>

            {openDropdown === "insight" && (
              <div
                onMouseEnter={() => handleMouseEnter("insight")}
                onMouseLeave={handleMouseLeave}
                className="fixed top-15 left-0 z-50 mt-3 w-screen bg-[#FEFDFD] shadow-lg border-t border-[#E2E2E3]"
              >
                <div className="px-10 flex">

                  <div className="w-[35%] py-6">
                    <h3 className="font-bold xl:text-[16px] text-xs text-[#060505]">
                      Designed For Victory
                    </h3>

                    <p className="xl:text-sm text-xs pt-1 text-[#424040]">
                      Empowering businesses with innovative, future-focused
                      technology. We deliver tailored solutions to drive rapid
                      digital growth across global industries.
                    </p>

                    <div className="flex items-center justify-center">
                      <img
                        alt="Technology illustration"
                        src={Sasuke}
                        className="xl:w-56 w-40"
                      />
                    </div>
                  </div>


                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 lg:w-full h-full xl:mx-5 mb-5 divide-y divide-[#E2E2E3]">

                    {products.map((item, index) => (
                      <div key={index} className="group pt-5 px-4">

                        <Link
                          to={item.Route || item.path || item.href || "#"}
                          className="block font-bold text-[#060505] text-xs xl:text-[16px] hover:text-[#5F2648]"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-2 text-sm text-[#424040]">
                          {item.description}
                        </p>

                      </div>
                    ))}

                  </div>
                </div>
              </div>
            )}
          </div>

          <Login />

        </PopoverGroup>

      </nav>


      {/* ---------------- MOBILE MENU ---------------- */}

      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="relative z-50 lg:hidden"
      >

        {/* Overlay */}

        <div
          className="fixed inset-0 top-[60px] bg-black/20"
          aria-hidden="true"
        />


        {/* Menu Panel */}

        <DialogPanel className="fixed right-0 top-[61px] bottom-0 w-[85%] max-w-[380px] overflow-y-auto bg-[#FEFDFD] border-l border-[#E2E2E3] shadow-xl ">

          <div className="px-2 pt-2 pb-8">

            <nav className="space-y-1">

              {/* HOME */}

              <Link
                to="/"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                <NavIcon type="home" />
                <span>Home</span>
              </Link>


              {/* SERVICES ACCORDION */}

              <Disclosure as="div" className="w-full">

                {({ open }) => (
                  <>
                    <DisclosureButton
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                        open
                          ? "bg-[#F1E7E0] text-[#5F2648]"
                          : "text-[#060505] hover:bg-[#F1E7E0]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <NavIcon type="services" />
                        Services
                      </span>

                      <ChevronDownIcon
                        className={`w-5 h-5 text-[#5F2648] transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </DisclosureButton>


                    <DisclosurePanel className="ml-6 mt-1 border-l border-[#E2E2E3] pl-0 space-y-1">

                      {Services.map((item) => (
                        <div key={item.name}>

                          <Link
                            to={item.Route}
                            onClick={closeMenu}
                            className="block rounded-lg px-3 py-2.5 text-[13px] font-semibold text-[#060505] hover:text-[#5F2648] hover:bg-[#F1E7E0] transition-colors"
                          >
                            {item.name}
                          </Link>

                          {item.subServices && (
                            <div className="ml-3 mb-2 space-y-1">

                              {item.subServices.map((sub) => (
                                <Link
                                  key={sub.name}
                                  to={sub.Route}
                                  onClick={closeMenu}
                                  className="flex items-center gap-2 px-2 py-2 text-[12px] text-[#424040] hover:text-[#5F2648] transition-colors"
                                >
                                  <FaAngleRight className="text-[#5F2648] shrink-0" />
                                  {sub.name}
                                </Link>
                              ))}

                            </div>
                          )}

                        </div>
                      ))}

                    </DisclosurePanel>
                  </>
                )}

              </Disclosure>


              {/* INSIGHT / PRODUCT ACCORDION */}

              <Disclosure as="div" className="w-full">

                {({ open }) => (
                  <>
                    <DisclosureButton
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                        open
                          ? "bg-[#F1E7E0] text-[#5F2648]"
                          : "text-[#060505] hover:bg-[#F1E7E0]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <NavIcon type="product" />
                        Insight
                      </span>

                      <ChevronDownIcon
                        className={`w-5 h-5 text-[#5F2648] transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </DisclosureButton>


                    <DisclosurePanel className="ml-6 mt-1 border-l border-[#E2E2E3] pl-0 space-y-1">

                      {products.map((item) => (
                        <Link
                          key={item.name}
                          to={item.Route || item.path || item.href || "#"}
                          onClick={closeMenu}
                          className="block rounded-lg px-3 py-2.5 text-[13px] font-medium text-[#424040] hover:bg-[#F1E7E0] hover:text-[#5F2648] transition-colors"
                        >
                          {item.name}

                          {item.description && (
                            <span className="block mt-1 text-[11px] font-normal text-[#88817D]">
                              {item.description}
                            </span>
                          )}
                        </Link>
                      ))}

                    </DisclosurePanel>
                  </>
                )}

              </Disclosure>


              {/* PORTFOLIO */}

              <Link
                to="/Portfolio"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                <NavIcon type="portfolio" />
                <span>Portfolio</span>
              </Link>


              {/* ABOUT */}

              <Link
                to="/Aboutus"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                <NavIcon type="about" />
                <span>About Us</span>
              </Link>


              {/* BLOG */}

              <Link
                to="/Blog"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                <NavIcon type="blog" />
                <span>Blog</span>
              </Link>


              {/* CONTACT */}

              <Link
                to="/Get-a-Quote"
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                <NavIcon type="contact" />
                <span>Contact Us</span>
              </Link>

            </nav>


            {/* LOGIN */}

            <div className="mt-6 border-t border-[#E2E2E3] pt-5">

              <Link
                to="/AdminLogin"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-[14px] font-medium text-[#060505] hover:bg-[#F1E7E0] hover:text-[#5F2648] transition-colors"
              >
                <NavIcon type="login" />
                Log in
              </Link>

            </div>


            {/* BOTTOM CTA */}

            <div className="mt-5">

              <Link
                to="/Get-a-Quote"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-[#62324D] px-5 py-3 text-sm font-medium text-white hover:bg-[#522640] transition-colors"
              >
                Get a Quote

                <svg
                  className="w-4 h-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M4 12L12 4M5 4h7v7" />
                </svg>

              </Link>

            </div>

          </div>

        </DialogPanel>

      </Dialog>

    </header>
  );
}
