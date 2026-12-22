const stats = [
  ["6+", "Custom Projects"],
  ["10K+", "Active Users"],
  ["99.9%", "Uptime Guarantee"],
  ["3x", "Faster Performance"],
];

export default function Stats() {
  return (
    <section className="border-y border-[#E2E2E3] bg-[#F8F4F1]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 py-5 sm:px-8 md:grid-cols-4 lg:px-11">
        {stats.map(([number, label], i) => (
          <div key={label} className={`py-2 text-center ${i % 2 ? "md:border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i !== 0 ? "md:border-l" : ""} border-[#CFC7C2]`}>
            <p className="font-serif text-[27px] font-bold leading-none">{number}</p>
            <p className="mt-2 text-[12px] text-[#424040]">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}