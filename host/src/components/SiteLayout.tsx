import { Link, Outlet } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";

function Nav() {
  const { count } = useCart();
  const link = "text-sm tracking-wide hover:opacity-60 transition-opacity";
  return (
    <header className="rule-bottom sticky top-0 z-40 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="font-display text-2xl tracking-tight">
          INK&amp;PAPER
        </Link>
        <nav className="hidden gap-10 md:flex">
          <Link to="/" className={link} activeOptions={{ exact: true }} activeProps={{ className: "underline underline-offset-8" }}>
            Index
          </Link>
          <Link to="/shop" className={link} activeProps={{ className: "underline underline-offset-8" }}>
            Shop
          </Link>
          <Link to="/about" className={link} activeProps={{ className: "underline underline-offset-8" }}>
            Studio
          </Link>
        </nav>
        <Link to="/cart" className={`${link} flex items-center gap-2`}>
          <span className="eyebrow">Bag</span>
          <span className="inline-flex h-6 min-w-6 items-center justify-center bg-ink px-1.5 text-xs text-paper">
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="rule-top mt-32 bg-paper">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-16 md:grid-cols-3 lg:px-10">
        <div>
          <p className="font-display text-3xl leading-none">INK&amp;PAPER</p>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Considered objects for the everyday. Made slowly, sold quietly.
          </p>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4">Catalog</p>
          <ul className="space-y-2">
            <li><Link to="/shop" className="hover:underline">All objects</Link></li>
            <li><Link to="/about" className="hover:underline">The studio</Link></li>
            <li><Link to="/cart" className="hover:underline">Your bag</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4">Letters</p>
          <p className="mb-3 text-muted-foreground">A short note, four times a year.</p>
          <form className="flex border border-ink" onSubmit={(e) => e.preventDefault()}>
            <input className="w-full bg-transparent px-3 py-2 text-sm outline-none" placeholder="you@studio.com" />
            <button className="bg-ink px-4 text-xs uppercase tracking-widest text-paper">Join</button>
          </form>
        </div>
      </div>
      <div className="rule-top">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-2 px-6 py-6 text-xs text-muted-foreground md:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Ink &amp; Paper Editions.</p>
          <p>Issue No. 04 — Spring</p>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Nav />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}
