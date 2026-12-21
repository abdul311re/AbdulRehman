
import "../../App.css";

import F1830 from "../../Assets/PropasalSvg/Frame-1830.svg";
import F1831 from "../../Assets/PropasalSvg/Frame-1831.svg";
import Sitemap from "../../Assets/PropasalSvg/Sitemap-1.svg";
import Page from "../../Assets/PropasalSvg/Page.svg";
import F1823 from "../../Assets/PropasalSvg/Frame-1823.webp";
import Ai from "../../Assets/PropasalSvg/AI-Generator.svg";
import Map from "../../Assets/PropasalSvg/Mapping.svg";
import Wire from "../../Assets/PropasalSvg/Wireframes.webp";
import Flow from "../../Assets/PropasalSvg/User Flows.svg";
import Content from "../../Assets/PropasalSvg/Content.svg";
import Descrip from "../../Assets/PropasalSvg/Description.svg";
import User from "../../Assets/PropasalSvg/UserFlow.svg";
import Wire1 from "../../Assets/PropasalSvg/Wireframes-1.svg";

const featuresOne = [
  {
    icon: Page,
    title: "Brief",
    description:
      "Develop a project outline in Artistic Rule for crafting a comprehensive sales proposal for a web project.",
  },
  {
    icon: Sitemap,
    title: "Sitemap creation",
    description:
      "An engaging visual sitemap with integrated page editing and AI-powered content generation.",
  },
  {
    icon: F1831,
    title: "AI-Powered generator",
    description:
      "We offer tools for crafting sitemaps and wireframes, enabling rapid project setup and streamlined planning with AI.",
  },
  {
    icon: F1830,
    title: "Website structure",
    description:
      "Quickly create a high-level overview of your project using the visual Information Architecture tool.",
  },
];

const featuresTwo = [
  {
    icon: Wire1,
    title: "Pre-made templates",
    description:
      "A visual resource library that enhances proposal creation efficiency, enabling clients to complete the process faster.",
  },
  {
    icon: Descrip,
    title: "Content",
    description:
      "Gather text and visual content for each webpage using an editor similar to Notion, and create compelling writing.",
  },
  {
    icon: Wire1,
    title: "Wireframes",
    description:
      "Design high-fidelity prototypes using a comprehensive template library and showcase them to clients.",
  },
  {
    icon: User,
    title: "User flows",
    description:
      "A straightforward approach to designing outstanding user experiences and validating proposed solutions.",
  },
];

function Feature({ icon, title, description }) {
  return (
    <div className="flex flex-col items-start">
      <img
        src={icon}
        alt=""
        className="w-6 h-6 object-contain mb-3"
      />

      <h4 className="text-sm md:text-base font-semibold text-[#000000] mb-2">
        {title}
      </h4>

      <p className="text-xs md:text-sm leading-relaxed text-[#424040] opacity-80 max-w-xs">
        {description}
      </p>
    </div>
  );
}

function PhaseLabel() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="bg-[#62324D] text-white text-xs font-medium px-3 py-1.5 rounded-md">
        Phase 1
      </span>

      <span className="bg-white text-[#424040] border border-[#E2E2E3] text-xs font-medium px-3 py-1.5 rounded-md">
        25% in sales
      </span>
    </div>
  );
}

function Proposal() {
  return (
    <section className="bg-[#FEFDFD] py-14 md:py-20 px-5 md:px-8 lg:px-16 font-sans">

      {/* Section Heading */}
      <div className="max-w-6xl mx-auto mb-10 md:mb-14">
        <p className="text-xs uppercase tracking-[0.18em] text-[#5F2648] font-semibold mb-3 text-center">
          Our process
        </p>

        <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-[#000000]">
          Craft compelling and results-driven proposals
        </h2>

        <p className="text-center text-sm md:text-base text-[#424040] mt-3">
          Everything you need to plan, structure and present your ideas.
        </p>
      </div>

      <div className="max-w-full mx-auto flex flex-col gap-8">

        {/* First Section */}
        <section className="bg-white border-t border-[#E2E2E3]  overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 py-10 px-2 md:p-10 lg:p-12">

            {/* Left Content */}
            <div className="flex flex-col">

              <PhaseLabel />

              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#000000] mt-6 max-w-xl">
                Design a comprehensive collection of visuals for a website proposal pitch.
              </h3>

              {/* Features */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 mt-10 lg:mt-auto lg:pt-16">

                {featuresOne.map((feature, index) => (
                  <Feature key={index} {...feature} />
                ))}

              </div>
            </div>

            {/* Right Visuals */}
            <div className="flex flex-col gap-5">

              <div className="grid grid-cols-2 gap-4">

                <div className="bg-[#F1E7E0] rounded-xl p-3 flex items-center justify-center">
                  <img
                    src={Map}
                    alt="Visual mapping"
                    className="w-full h-auto object-contain"
                  />
                </div>

                <div className="bg-[#F1E7E0] rounded-xl p-3 flex items-center justify-center">
                  <img
                    src={Ai}
                    alt="AI generator"
                    className="w-full h-auto object-contain"
                  />
                </div>

              </div>

              <div className="bg-[#F1E7E0] rounded-xl p-3">
                <img
                  src={F1823}
                  alt="Website proposal preview"
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>

            </div>
          </div>
        </section>

        {/* Second Section */}
        <section className="bg-white border-t  border-[#E2E2E3]  overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 py-10 px-2 md:p-10 lg:p-12">

            {/* Left Visuals */}
            <div className="flex items-center">

              <div className="grid grid-cols-2 gap-4 w-full">

                <div className="bg-[#F1E7E0] rounded-xl p-3 flex items-center">
                  <img
                    src={Wire}
                    alt="Website wireframes"
                    className="w-full h-auto object-contain"
                  />
                </div>

                <div className="flex flex-col gap-4">

                  <div className="bg-[#F1E7E0] rounded-xl p-3 flex items-center justify-center">
                    <img
                      src={Flow}
                      alt="User flows"
                      className="w-full h-auto object-contain"
                    />
                  </div>

                  <div className="bg-[#F1E7E0] rounded-xl p-3 flex items-center justify-center">
                    <img
                      src={Content}
                      alt="Content strategy"
                      className="w-full h-auto object-contain"
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="flex flex-col">

              <PhaseLabel />

              <h3 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#000000] mt-6">
                Enhance your proposal with added value: UX design, wireframes, content strategy, and user flow mapping.
              </h3>

              {/* Features */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 mt-10 lg:mt-12">

                {featuresTwo.map((feature, index) => (
                  <Feature key={index} {...feature} />
                ))}

              </div>

            </div>
          </div>
        </section>

      </div>
    </section>
  );
}

export default Proposal;
