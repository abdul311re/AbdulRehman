import React from "react";

const ArrowUpRight = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[1.1em] w-[1.1em] shrink-0 transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
  >
    <path d="M6 14 14 6M7 6h7v7" />
  </svg>
);

const HeroSection = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full bg-ar-background px-5 sm:px-8 lg:px-16"
    >
      {/* Inner wrapper: centered, capped width, inset divider that lines up with the page margins */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center border-b border-[#DFE0E0] pt-10 pb-12 text-center sm:pt-14 sm:pb-14 lg:pt-20 lg:pb-20">
        {/* Heading: fluid size, 32px on small phones up to 64px on desktop */}
        <h1
          id="hero-heading"
          className="text-balance text-[clamp(2rem,8.5vw,4rem)] font-medium leading-[1.08] tracking-[-0.045em] text-black"
        >
          <span className="block">Websites, apps and</span>
          <span className="block font-serif font-normal tracking-[-0.035em]">
            custom software.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-[34ch] text-pretty text-base leading-relaxed text-ar-muted sm:mt-6 sm:max-w-[44ch] sm:text-lg md:text-xl">
          We build online stores, customer portals and tools for everyday work.
        </p>

        {/* Actions: stacked and full width on phones, side by side from 640px */}
        <div className="mt-8 flex w-full flex-col items-center gap-2 sm:mt-10 sm:w-auto sm:flex-row sm:gap-8">
          {/* Primary */}
          <a
            href="#contact"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-ar-primary px-8 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-ar-dark-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ar-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ar-background active:scale-[0.98] motion-reduce:transition-none sm:w-auto sm:text-lg"
          >
            Start a project
            <ArrowUpRight />
          </a>

          {/* Secondary */}
          <a
            href="#portfolio"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-ar-accent underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-ar-dark-aubergine hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ar-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ar-background motion-reduce:transition-none sm:text-lg"
          >
            View portfolio
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;