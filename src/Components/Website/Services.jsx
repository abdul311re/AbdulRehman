const services = [
  { icon: "</>", title: "Web Applications", desc: "Powerful and scalable web apps.", tone: "#F1E7DE" },
  { icon: "▯", title: "Mobile Applications", desc: "iOS & Android apps with seamless UX.", tone: "#F2EBE5" },
  { icon: "▤", title: "API Development", desc: "Secure and scalable APIs & integrations.", tone: "#F1E7E0" },
  { icon: "☁", title: "SaaS Platforms", desc: "Launch your product with confidence.", tone: "#F2EAE3" },
  { icon: "⚙", title: "System Automation", desc: "Automate workflows and save time.", tone: "#F1E7E0" },
  { icon: "↗", title: "Business Solutions", desc: "Custom software for your unique needs.", tone: "#F3E8DF" },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto grid max-w-[1440px] gap-7 px-5 py-10 sm:px-8 md:grid-cols-[250px_1fr] lg:px-11">
      <div>
        <p className="mb-3 text-[11px] font-semibold tracking-[.12em]">OUR SERVICES</p>
        <h2 className="font-serif text-[32px] leading-[1.02] tracking-[-1px]">End-to-End<br />Development Services.</h2>
        <p className="mt-4 max-w-[250px] text-[13px] leading-[1.55] text-[#424040]">We build tailored solutions that help you work smarter, grow faster and scale with confidence.</p>
        <a href="#contact" className="mt-5 inline-block text-[13px] font-semibold text-[#5F2648] underline underline-offset-4">Explore all services ↗</a>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="flex min-h-[100px] items-center gap-4 rounded-xl border border-[#F5EDE7] bg-white p-4 shadow-[0_3px_15px_rgba(45,25,35,.035)] transition hover:-translate-y-1">
            <div style={{ backgroundColor: service.tone }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-[18px] text-[#5D2543]">{service.icon}</div>
            <div><h3 className="text-[13px] font-semibold">{service.title}</h3><p className="mt-1 max-w-[170px] text-[11px] leading-[1.4] text-[#424040]">{service.desc}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}