import Lilen from "../../Assets/Selected/form-shirt.jpg";
import Tote from "../../Assets/Blog/tote.png";
import Forest from "../../Assets/Blog/forest.png";
import Villa from "../../Assets/Blog/villa.png"
const posts = [
    { title: "Planning your first online store", category: "Shopify", image: Tote, alt: "Tan leather tote bag", href: "#" },
    { title: "What a studio website needs", category: "Web development", image: Forest, alt: "Modern house with large windows", href: "#" },
    { title: "Writing your first blog post", category: "WordPress", image: Villa, alt: "Misty pine forest", href: "#" },
    { title: "Choosing fabrics for everyday wear", category: "Menswear", image: Lilen, alt: "Cream shirt on a wooden hanger", href: "#" },
  ];
  
  // Theme colours from the Artistic Rule guide
  const colors = {
    background: "#FEFDFD",
    foreground: "#000000",
    accent: "#5F2648",
    accentMuted: "#653150",
    border: "#E2E2E3",
  };
  
  export default function BlogSection() {
    return (
      <section
        className="lg:px-16 md:py-8 py-2 px-6 "
        style={{ background: colors.background, color: colors.foreground, fontFamily: "'Instrument Sans', sans-serif" }}
      >
        <div className="mx-auto ">
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-3xl font-bold">Short reads</h2>
            <a href="#" className="py-3 text-lg hover:underline" style={{ color: colors.accent }}>
              All articles ↗
            </a>
          </div>
  
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              className="group flex items-center gap-4 border-b py-4 sm:gap-6"
              style={{ borderColor: colors.border }}
            >
              <img
                src={post.image}
                alt={post.alt}
                className="h-16 w-24 flex-none rounded-lg object-cover sm:w-32"
              />
              <span className="flex flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-1">
                <span className="text-xl leading-snug group-hover:underline">{post.title}</span>
                <span className="text-sm" style={{ color: colors.accentMuted }}>{post.category}</span>
              </span>
              <span aria-hidden="true" className="text-2xl" style={{ color: colors.accent }}>↗</span>
            </a>
          ))}
        </div>
      </section>
    );
  }