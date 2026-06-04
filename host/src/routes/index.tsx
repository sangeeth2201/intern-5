import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/lib/products";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ink & Paper — Issue No. 04" },
      { name: "description", content: "An editorial catalog of considered objects: stoneware, paper, light, textiles." },
      { property: "og:title", content: "Ink & Paper — Issue No. 04" },
      { property: "og:description", content: "An editorial catalog of considered objects." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = products.slice(0, 3);
  return (
    <div>
      {/* Hero */}
      <section className="rule-bottom">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 md:grid-cols-12 lg:px-10 lg:py-24">
          <div className="md:col-span-7">
            <p className="eyebrow">Issue No. 04 — Spring Edition</p>
            <h1 className="mt-6 text-[clamp(3rem,9vw,9rem)] uppercase">
              Quiet<br />Objects<br />for Daily<br />Use.
            </h1>
            <p className="mt-8 max-w-md text-base text-muted-foreground">
              A small catalog of considered things — stoneware, paper, light, and cloth — made in small batches and sold without ceremony.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/shop" className="bg-ink px-8 py-4 text-xs uppercase tracking-[0.22em] text-paper hover:bg-ink-soft">
                Browse the catalog
              </Link>
              <Link to="/about" className="border border-ink px-8 py-4 text-xs uppercase tracking-[0.22em] hover:bg-ink hover:text-paper">
                The studio
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <img
              src={hero}
              alt="Curated still life of minimalist objects"
              width={1920}
              height={1280}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>Plate 01</span>
              <span>Spring 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <section className="rule-bottom overflow-hidden bg-ink py-6 text-paper">
        <div className="flex animate-[scroll_40s_linear_infinite] gap-12 whitespace-nowrap font-display text-2xl uppercase">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-12">
              Stoneware ◇ Paper ◇ Light ◇ Textiles ◇ Made slowly ◇ Sold quietly ◇
            </span>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-[1600px] px-6 py-20 lg:px-10 lg:py-32">
        <div className="rule-bottom flex items-end justify-between pb-6">
          <div>
            <p className="eyebrow">Featured — 03 of 06</p>
            <h2 className="mt-3 text-5xl uppercase md:text-7xl">From the catalog</h2>
          </div>
          <Link to="/shop" className="hidden text-sm underline underline-offset-8 md:block">
            See all objects →
          </Link>
        </div>
        <div className="grid gap-12 pt-12 md:grid-cols-3">
          {featured.map((p, i) => (
            <Link
              key={p.id}
              to="/products/$productId"
              params={{ productId: p.id }}
              className="group block"
            >
              <div className="overflow-hidden bg-paper-soft">
                <img
                  src={p.image}
                  alt={p.name}
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <p className="eyebrow text-muted-foreground">
                    No. {String(i + 1).padStart(2, "0")} — {p.category}
                  </p>
                  <h3 className="mt-2 text-2xl">{p.name}</h3>
                </div>
                <p className="font-display text-lg">${p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="rule-top bg-ink text-paper">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 lg:px-10">
          <div className="md:col-span-4">
            <p className="eyebrow">Notes from the studio</p>
          </div>
          <div className="md:col-span-8">
            <p className="text-3xl leading-tight md:text-5xl">
              "We make for the hand, the desk, the morning. Objects that don't ask for attention but reward it."
            </p>
            <p className="eyebrow mt-10 text-paper-soft">— The founders</p>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
