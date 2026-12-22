const testimonials = [
  { name: "Sarah Ahmed", role: "Founder, Studio North", initials: "SA", quote: "Artistic Rule delivered our custom platform with exceptional quality and professionalism." },
  { name: "Daniel Foster", role: "CEO, Elevate Digital", initials: "DF", quote: "A reliable partner for complex development projects. Highly recommended!" },
  { name: "Aisha Khan", role: "Product Head, TechVista", initials: "AK", quote: "Their attention to detail and technical expertise is outstanding." },
];

export default function Testimonials() {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-6 px-5 py-9 sm:px-8 md:grid-cols-[.9fr_2.3fr] lg:px-11">
      <div>
        <p className="mb-3 text-[10px] font-semibold tracking-[.12em]">CLIENT TESTIMONIALS</p>
        <h2 className="font-serif text-[29px] leading-[1.02] tracking-[-1px]">Trusted by<br />Innovative Brands.</h2>
        <p className="mt-3 max-w-[250px] text-[11px] leading-[1.5] text-[#424040]">Hear from our clients who turned their ideas into successful products with Artistic Rule.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => <article key={item.name} className="rounded-xl border border-[#EAEAEA] bg-white p-4 shadow-[0_2px_10px_rgba(0,0,0,.025)]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1E7E0] text-[10px] font-semibold text-[#673753]">{item.initials}</div>
            <div><h3 className="text-[11px] font-semibold">{item.name}</h3><p className="text-[9px] text-[#424040]">{item.role}</p></div>
          </div>
          <p className="mt-4 text-[11px] italic leading-[1.55] text-[#424040]">“{item.quote}”</p>
        </article>)}
      </div>
    </section>
  );
}