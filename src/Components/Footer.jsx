
import React, { useState } from "react";
import ArLogo from "../Assets/ArLogo.png";

const footerLinks = [
  {
    title: "SERVICES",
    links: [
      "Website Development",
      "Software Development",
      "Wordpess Development",
      "Shopify Plus Development",
      "Store Migration & Upgrades",
      "Custom App Development",
    ],
  },
  {
    title: "CASE STUDIES",
    links: [
      "Menswear Refined",
      "Leather & Goods",
      "Fashion & Apparel",
      "B2B Wholesale",
      "Portfolio Archive",
      "Client Testimonials",
    ],
  },
  {
    title: "RESOURCES",
    links: [
      "Insights & Blog",
      "Shopify 2.0 Guides",
      "Liquid & JSON Tutorials",
      "Performance Best Practices",
      "Headless Commerce FAQ",
      "Documentation",
    ],
  },
  {
    title: "COMPANY",
    links: [
      "About Artistic Rule",
      "Our Services",
      "Careers",
      "Contact & Support",
      "Partner Program",
      "Book a Consultation",
    ],
  },
];

const SocialIcon = ({ type, href }) => {
  const icons = {
    linkedin: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.8V9.8h2.5ZM7 8.7a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM18.2 18h-2.5v-4c0-.95-.02-2.18-1.33-2.18-1.34 0-1.55 1.04-1.55 2.11V18h-2.5V9.8h2.4v1.12h.04a2.63 2.63 0 0 1 2.36-1.3c2.53 0 3 1.66 3 3.82Z" />
      </svg>
    ),
    twitter: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.14L5.8 22H2.65l7.25-8.3L2.1 2h6.4l4.43 6.58Zm-1.1 18h1.73L7.55 3.88H5.7Z" />
      </svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
    dribbble: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M7 4.5c4.5 5 7 9.5 8.5 15M3.5 9.5c6 .5 11-1 15.5-4M5 18c3-4 8-6 15.5-5" />
      </svg>
    ),
  };

  return (
    <a
      href={href}
      aria-label={type}
      className="w-5 h-5 text-[#5F2648] hover:text-[#62324D] transition-colors"
    >
      {icons[type]}
    </a>
  );
};

const Footer = () => {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (title) => {
    setOpenSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    // Connect your newsletter API here.
  };

  return (
    <footer className="bg-[#FEFDFD] text-black">

      {/* CTA Section */}
      <section className="bg-[#F1EDE7] border-b border-[#E2E2E3] mx-4 sm:mx-6 lg:mx-16">
        <div className="max-w-[1304px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

            <div className="max-w-[520px]">
              <h2 className="text-[27px] sm:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-1.3px] font-normal">
                Let's engineer your{" "}
                <span className="font-semibold text-[#5F2648]">
                  Shopify store for conversion.
                </span>
              </h2>

              <p className="text-[#424040] text-sm sm:text-[15px] leading-6 mt-3 max-w-[470px]">
                Ready to build a bespoke Shopify 2.0 theme, headless storefront,
                or Shopify Plus integration? Let's talk.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
  <a
    href="#contact"
    className="inline-flex items-center justify-center gap-2 bg-[#62324D] hover:bg-[#522640] text-white px-5 py-3 rounded-lg text-[13px] font-medium transition-colors"
  >
    Get a quote
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12L12 4M5 4h7v7" />
    </svg>
  </a>

  <a
    href="#contact"
    className="inline-flex items-center justify-center gap-2 border border-[#424040] text-[#292323] hover:bg-white px-5 py-3 rounded-lg text-[13px] font-medium transition-colors"
  >
    Schedule a discovery call
    <svg
      className="w-3.5 h-3.5 text-[#5F2648]"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12L12 4M5 4h7v7" />
    </svg>
  </a>
</div>
          </div>
        </div>
      </section>

      {/* Footer Main */}
      <div className="max-w-full mx-auto px-5 sm:px-8 lg:px-16">

        {/* Shopify Partner */}
        <div className="flex justify-end items-center py-5 border-b border-[#E2E2E3]">
          <div className="flex items-center gap-2 text-[#424040]">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <path d="M5 5.5 7 3l2.3 2.5H19l1.5 15H4l1-15Zm3.3-.1L7.5 4 6.7 5.4h1.6Zm4.1 5.1c-.5-.3-1.2-.5-1.8-.5-1.4 0-2.2.9-2.2 2 0 1.2 1 1.7 1.8 2.2.6.4 1.1.7 1.1 1.2 0 .4-.3.7-.9.7-.7 0-1.5-.4-2-.8l-.4 1.3c.5.4 1.5.8 2.4.8 1.5 0 2.4-.8 2.4-2.1 0-1.2-.9-1.8-1.7-2.3-.6-.4-1.1-.7-1.1-1.1 0-.3.3-.6.8-.6.5 0 1 .2 1.4.4Z" />
            </svg>

            <span className="text-[10px] tracking-[0.1em]">
              SHOPIFY PLUS PARTNER
            </span>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr_1fr_1.15fr] gap-x-8 gap-y-2 py-9 lg:py-11">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" className="inline-flex items-center gap-2 mb-4">
              <img
                src={ArLogo}
                alt="Artistic Rule"
                className="w-7 h-7 object-contain"
              />

              <span className="font-semibold text-[16px] tracking-tight">
                Artistic Rule
              </span>
            </a>

            <p className="text-[#424040] text-[13px] leading-[1.65] max-w-[260px] lg:max-w-[205px]">
              We design and build custom Online Store 2.0 themes, headless
              storefronts, and Shopify Plus integrations that turn browsers
              into repeat customers.
            </p>

            <div className="flex items-center gap-4 mt-5">
              <SocialIcon type="linkedin" href="#" />
              <SocialIcon type="twitter" href="#" />
              <SocialIcon type="instagram" href="#" />
              <SocialIcon type="dribbble" href="#" />
            </div>
          </div>

          {/* Accordion Link Sections */}
          {footerLinks.map((column) => (
            <div
              key={column.title}
              className="border-b border-[#E2E2E3] lg:border-0"
            >

              {/* Mobile Accordion Heading */}
              <button
                type="button"
                onClick={() => toggleSection(column.title)}
                aria-expanded={!!openSections[column.title]}
                className="w-full flex items-center justify-between py-4 lg:hidden text-left"
              >
                <span className="text-[13px] font-semibold tracking-[0.08em]">
                  {column.title}
                </span>

                <span
                  className={`text-[#5F2648] text-xl transition-transform duration-300 ${
                    openSections[column.title] ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {/* Desktop Heading */}
              <h3 className="hidden lg:block text-[14px] font-semibold tracking-[0.08em] mb-4 mt-1">
                {column.title}
              </h3>

              {/* Links */}
              <ul
                className={`grid transition-all duration-300 ease-in-out lg:!grid-rows-[1fr] lg:!opacity-100 ${
                  openSections[column.title]
                    ? "grid-rows-[1fr] opacity-100 pb-4"
                    : "grid-rows-[0fr] opacity-0 lg:pb-0"
                }`}
              >
                <div className="overflow-hidden">
                  {column.links.map((link) => (
                    <li key={link} className="mb-[11px] last:mb-0">
                      <a
                        href="#"
                        className="text-[12px] text-[#292725] hover:text-[#5F2648] transition-colors leading-5"
                      >
                        {link}
                      </a>

                      {link === "Careers" && (
                        <span className="ml-2 text-[9px] bg-[#F1E7E0] text-[#62324D] px-2 py-1 rounded-full">
                          We're hiring
                        </span>
                      )}
                    </li>
                  ))}
                </div>
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="bg-[#F9F8F6] border border-[#E2E2E3] rounded-lg p-4 mt-6 md:mt-0 h-fit sm:col-span-2 lg:col-span-1">
            <h3 className="text-[14px] font-semibold tracking-[0.06em] mb-1">
              STAY UPDATED
            </h3>

            <p className="text-[12px] text-[#424040] mb-4">
              Join our insights newsletter
            </p>

            <form
              onSubmit={handleNewsletter}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="w-full border border-[#E2E2E3] bg-white rounded-md px-3 py-2.5 outline-none text-[11px] text-[#424040] placeholder:text-[#999] focus:border-[#62324D]"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center bg-[#62324D] hover:bg-[#522640] text-white rounded-md transition-colors py-2 text-[12px]"
              >
                Subscribe <span className="pl-2">→</span>
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-[#E2E2E3] py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-[11px] sm:text-[12px] text-[#424040]">
              <span>© 2026 Artistic Rule. All rights reserved.</span>

              <a href="#privacy" className="hover:text-[#5F2648]">
                Privacy Policy
              </a>

              <span className="text-[#B8B3B0]">·</span>

              <a href="#terms" className="hover:text-[#5F2648]">
                Terms of Service
              </a>

              <span className="text-[#B8B3B0]">·</span>

              <a href="#cookies" className="hover:text-[#5F2648]">
                Cookies
              </a>

              <span className="text-[#B8B3B0]">·</span>

              <a href="#sitemap" className="hover:text-[#5F2648]">
                Sitemap
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-3 text-[11px] sm:text-[12px] text-[#424040]">
              <span className="flex items-center gap-1">
                <span>♙</span>
                Verified Shopify Plus Partner
              </span>

              <span className="text-[#B8B3B0]">·</span>

              <span>Built on Liquid & JSON</span>

              <span className="text-[#B8B3B0]">·</span>

              <a
                href="#top"
                className="hover:text-[#5F2648] transition-colors"
              >
                Back to top ↑
              </a>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
