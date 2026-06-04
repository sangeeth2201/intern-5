import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your bag — Ink & Paper" }] }),
  component: CartPage,
});

function CartPage() {
  const { detailed, setQty, remove, subtotal, clear, count } = useCart();
  const shipping = subtotal > 200 || subtotal === 0 ? 0 : 12;

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
      <p className="eyebrow">Your bag — {count} {count === 1 ? "object" : "objects"}</p>
      <h1 className="mt-4 text-[clamp(2.5rem,8vw,7rem)] uppercase leading-[0.9]">The bag</h1>

      {detailed.length === 0 ? (
        <div className="rule-top mt-16 py-24 text-center">
          <p className="text-xl text-muted-foreground">Nothing yet. The catalog awaits.</p>
          <Link to="/shop" className="mt-8 inline-block bg-ink px-8 py-4 text-xs uppercase tracking-[0.22em] text-paper">
            Browse the catalog
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-16 lg:grid-cols-12">
          <ul className="lg:col-span-8">
            {detailed.map(({ product, qty }) => (
              <li key={product.id} className="rule-top grid grid-cols-[120px_1fr_auto] gap-6 py-8 first:rule-top md:grid-cols-[160px_1fr_auto_auto]">
                <Link to="/products/$productId" params={{ productId: product.id }}>
                  <img src={product.image} alt={product.name} width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                </Link>
                <div>
                  <p className="eyebrow text-muted-foreground">{product.category}</p>
                  <Link to="/products/$productId" params={{ productId: product.id }} className="mt-2 block text-xl hover:underline">
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{product.blurb}</p>
                  <button onClick={() => remove(product.id)} className="mt-4 text-xs uppercase tracking-widest underline underline-offset-4 hover:no-underline">
                    Remove
                  </button>
                </div>
                <div className="flex items-start gap-2">
                  <button onClick={() => setQty(product.id, qty - 1)} className="h-8 w-8 border border-ink text-sm hover:bg-ink hover:text-paper">−</button>
                  <span className="flex h-8 w-8 items-center justify-center text-sm">{qty}</span>
                  <button onClick={() => setQty(product.id, qty + 1)} className="h-8 w-8 border border-ink text-sm hover:bg-ink hover:text-paper">+</button>
                </div>
                <p className="font-display text-lg">${product.price * qty}</p>
              </li>
            ))}
            <li className="rule-top pt-6">
              <button onClick={clear} className="text-xs uppercase tracking-widest text-muted-foreground underline underline-offset-4">Empty the bag</button>
            </li>
          </ul>

          <aside className="lg:col-span-4">
            <div className="border border-ink p-8">
              <p className="eyebrow">Summary</p>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>${subtotal}</dd></div>
                <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Complimentary" : `$${shipping}`}</dd></div>
                <div className="rule-top flex justify-between pt-4 font-display text-xl">
                  <dt>Total</dt><dd>${subtotal + shipping}</dd>
                </div>
              </dl>
              <button className="mt-8 w-full bg-ink py-5 text-xs uppercase tracking-[0.22em] text-paper hover:bg-ink-soft">
                Proceed to checkout
              </button>
              <p className="mt-4 text-xs text-muted-foreground">Demo catalog — checkout is illustrative.</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
