
import React from "react";
import Arlogo from "../../Assets/ArLogo.png";
import "../../App.css";

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "Founder",
    company: "Studio North",
    text: "Artistic Rule understood our vision from the beginning. The website feels refined, loads quickly, and gives our brand the professional presence we wanted.",
  },
  {
    name: "Daniel Foster",
    role: "Marketing Director",
    company: "Elevate Digital",
    text: "The team delivered a clean and professional experience. Communication was smooth, and the final result exceeded our expectations.",
  },
  {
    name: "Ayesha Malik",
    role: "Business Owner",
    company: "Ayesha Studio",
    text: "They transformed our ideas into a polished digital experience. The attention to detail and overall quality were excellent.",
  },
  {
    name: "James Wilson",
    role: "CEO",
    company: "Wilson Group",
    text: "A reliable team with a strong understanding of modern web design. The website looks professional and works beautifully.",
  },
  {
    name: "Hassan Raza",
    role: "Founder",
    company: "Horizon Tech",
    text: "The entire process was smooth. They understood our requirements and delivered a solution that fits our business perfectly.",
  },
  {
    name: "Emily Carter",
    role: "Creative Director",
    company: "Form Studio",
    text: "The design quality was outstanding. Every section feels intentional, and the website reflects our brand identity perfectly.",
  },
  {
    name: "Omar Farooq",
    role: "Managing Director",
    company: "OF Solutions",
    text: "Professional service, thoughtful execution, and a great final product. I would happily recommend Artistic Rule.",
  },
  {
    name: "Michael Brown",
    role: "Founder",
    company: "Bright Labs",
    text: "They made a complicated project feel simple. The final website is responsive, fast, and easy to use.",
  },
  {
    name: "Fatima Noor",
    role: "Entrepreneur",
    company: "Noor Collective",
    text: "A great experience from start to finish. The team paid attention to the smallest details and delivered exactly what we needed.",
  },
  {
    name: "Ahmad Khan",
    role: "Business Consultant",
    company: "AK Consulting",
    text: "The website has given our business a much stronger online presence. The team was responsive and professional throughout.",
  },
  {
    name: "Olivia Martin",
    role: "Brand Manager",
    company: "Olive House",
    text: "The result feels modern, elegant, and easy to navigate. Artistic Rule did a wonderful job bringing our vision to life.",
  },
  {
    name: "Usman Ali",
    role: "Director",
    company: "Vertex Solutions",
    text: "A smooth collaboration and a high-quality result. The website performs well and looks excellent across devices.",
  },
];

const columns = [
  [
    ...testimonials.slice(0, 8),
  ],
  [
    ...testimonials.slice(4, 12),
  ],
  [
    ...testimonials.slice(8, 12),
    ...testimonials.slice(0, 4),
  ],
];

const TestimonialCard = ({ item }) => (
  <a href="#contact" className="DZnWz block">
    <div className="flex items-center justify-between gap-3 ">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={Arlogo}
          alt="Artistic Rule"
          className="w-11 h-11 rounded-full object-contain bg-white border border-[#eee9ec] p-1"
        />

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#292725] truncate">
            {item.name}
          </h3>
          <p className="text-xs text-[#88817f] mt-1 truncate">
            {item.role}, {item.company}
          </p>
        </div>
      </div>

      <span className="text-[#673753] text-xl shrink-0">↗</span>
    </div>

    <div className="flex gap-1 mt-5 text-[#B18A54] text-sm">
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>★</span>
      ))}
    </div>

    <p className="text-sm leading-7 text-[#625d5b] mt-3">
      “{item.text}”
    </p>

    <div className="border-t border-[#eee9ec] mt-5 pt-3">
      <p className="text-[10px] uppercase tracking-[0.16em] text-[#a19a97]">
        Client experience
      </p>
    </div>
  </a>
);

const Homeabout = () => {
  return (
    <section
      id="testimonials"
      className="bg-white px-5 md:px-16  overflow-hidden"
    >
      <div className="border-t py-16 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#673753] font-semibold mb-4">
              Client testimonials
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-[#292725] leading-tight">
              Good work speaks
              <br className="hidden sm:block" />
              <span className="font-serif italic text-[#673753]">
                through people.
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 bg-[#673753] text-white px-6 py-3 rounded-md text-sm hover:bg-[#512a40] transition-colors w-full md:w-auto"
          >
            Start a project <span>↗</span>
          </a>
        </div>

        <div className="flex gap-4 lg:gap-6">
          {columns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`iqQRDx ${
                columnIndex > 0 ? "hidden lg:block" : ""
              }`}
            >
              <div className="jUpmFm">
                <div
                  className={`hODLEd ${
                    columnIndex === 1 ? "scroll-down" : ""
                  }`}
                >
                  {column.slice(0, 4).map((item, index) => (
                    <TestimonialCard
                      key={`${item.name}-first-${index}`}
                      item={item}
                    />
                  ))}
                </div>

                <div
                  className={`hODLEd ${
                    columnIndex === 1 ? "scroll-down" : ""
                  }`}
                >
                  {column.slice(4, 8).map((item, index) => (
                    <TestimonialCard
                      key={`${item.name}-second-${index}`}
                      item={item}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Homeabout;
