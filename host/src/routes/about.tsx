import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The Studio — Ink & Paper" },
      { name: "description", content: "A small studio making considered objects for the everyday." },
      { property: "og:title", content: "The Studio — Ink & Paper" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="rule-bottom">
        <div className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10 lg:py-24">
          <p className="eyebrow">The Studio — Est. 2021</p>
          <h1 className="mt-4 text-[clamp(2.5rem,8vw,8rem)] uppercase leading-[0.9]">
            Made slowly,<br />sold quietly.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-6 py-20 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-4">
          <p className="eyebrow">01 — Approach</p>
        </div>
        <div className="md:col-span-8">
          <p className="text-2xl leading-relaxed md:text-3xl">
            We work with a small circle of makers across Portugal, Italy, and Scotland. Each object is produced in editions small enough that we know the people who make them by name.
          </p>
        </div>
      </section>

      <section className="rule-top mx-auto grid max-w-[1600px] gap-12 px-6 py-20 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-4">
          <p className="eyebrow">02 — Materials</p>
        </div>
        <div className="md:col-span-8 space-y-6 text-base text-ink-soft">
          <p>Stoneware, full-grain leather, brushed lambswool, solid brass. Materials with a history that improve under the hand and weather honestly.</p>
          <p>We avoid plastics where we can. Packaging is recycled paper and natural twine. The catalog is printed in a single ink on uncoated stock.</p>
        </div>
      </section>

      <section className="rule-top rule-bottom mx-auto grid max-w-[1600px] gap-12 px-6 py-20 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-4">
          <p className="eyebrow">03 — Stockists</p>
        </div>
        <div className="md:col-span-8 grid grid-cols-2 gap-y-4 font-display text-2xl uppercase md:grid-cols-3">
          <span>Lisbon</span><span>London</span><span>Tokyo</span>
          <span>Copenhagen</span><span>New York</span><span>Kyoto</span>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 text-center lg:px-10">
        <p className="text-3xl md:text-5xl">Find an object that suits.</p>
        <Link to="/shop" className="mt-10 inline-block bg-ink px-10 py-5 text-xs uppercase tracking-[0.22em] text-paper hover:bg-ink-soft">
          Browse the catalog
        </Link>
      </section>
    </div>
  );
}
