import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct, products } from "@/lib/products";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Ink & Paper` },
          { name: "description", content: loaderData.product.blurb },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.blurb },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  component: ProductPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl uppercase">Object not found</h1>
      <Link to="/shop" className="mt-8 inline-block underline underline-offset-8">Back to the catalog</Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div>
      <section className="mx-auto grid max-w-[1600px] gap-10 px-6 py-12 md:grid-cols-12 lg:gap-16 lg:px-10 lg:py-16">
        <div className="md:col-span-7">
          <img
            src={product.image}
            alt={product.name}
            width={1024}
            height={1280}
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <div className="md:col-span-5 md:sticky md:top-32 md:self-start">
          <p className="eyebrow text-muted-foreground">{product.category}</p>
          <h1 className="mt-4 text-5xl uppercase md:text-6xl">{product.name}</h1>
          <p className="mt-6 font-display text-3xl">${product.price}</p>
          <p className="mt-8 text-base leading-relaxed text-ink-soft">{product.description}</p>

          <button
            onClick={() => {
              add(product.id);
              setAdded(true);
              setTimeout(() => setAdded(false), 1600);
            }}
            className="mt-10 w-full bg-ink py-5 text-xs uppercase tracking-[0.22em] text-paper hover:bg-ink-soft"
          >
            {added ? "Added to bag ✓" : "Add to bag"}
          </button>
          <Link to="/cart" className="mt-3 block w-full border border-ink py-5 text-center text-xs uppercase tracking-[0.22em] hover:bg-ink hover:text-paper">
            View bag
          </Link>

          <div className="rule-top mt-12 pt-8">
            <p className="eyebrow mb-4">Materials &amp; making</p>
            <ul className="space-y-2 text-sm text-ink-soft">
              {product.materials.map((m: string) => <li key={m}>— {m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="rule-top mx-auto max-w-[1600px] px-6 py-20 lg:px-10">
        <p className="eyebrow">Also from the catalog</p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {related.map((p) => (
            <Link key={p.id} to="/products/$productId" params={{ productId: p.id }} className="group block">
              <div className="overflow-hidden bg-paper-soft">
                <img src={p.image} alt={p.name} width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span>{p.name}</span>
                <span className="font-display">${p.price}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
