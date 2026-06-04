import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { products, categories } from "@/lib/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Ink & Paper" },
      { name: "description", content: "The full catalog of considered objects." },
      { property: "og:title", content: "Shop — Ink & Paper" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const filtered = cat === "All" ? products : products.filter((p) => p.category === cat);

  return (
    <div>
      <section className="rule-bottom">
        <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10 lg:py-24">
          <p className="eyebrow">The Catalog — {filtered.length} objects</p>
          <h1 className="mt-4 text-[clamp(3rem,10vw,10rem)] uppercase leading-[0.9]">Shop</h1>
        </div>
      </section>

      <section className="rule-bottom sticky top-[73px] z-30 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] flex-wrap gap-2 px-6 py-4 lg:px-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`border px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
                cat === c ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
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
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <p className="eyebrow text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} · {p.category}
                  </p>
                  <h3 className="mt-2 text-xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                </div>
                <p className="font-display text-lg">${p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
