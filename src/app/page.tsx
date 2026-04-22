import CinematicHeroSlider from "@/components/CinematicHeroSlider";
import GhostHeader from "@/components/GhostHeader";
import MinimalistFooter from "@/components/MinimalistFooter";

export default function Home() {
  return (
    <main className="bg-pearl text-charcoal">
      <GhostHeader />
      <CinematicHeroSlider />

      <section id="about" className="mx-auto w-full max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">About PrimeTrust</p>
        <h2 className="mt-4 max-w-4xl font-[family:var(--font-logo)] text-4xl leading-tight text-charcoal sm:text-5xl">
          We curate living environments where craftsmanship and confidence shape every square foot.
        </h2>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-charcoal/75 lg:text-lg">
          From acquisition to handover, PrimeTrust Properties Ltd follows a disciplined development philosophy: prime location strategy,
          uncompromising quality, and carefully paced execution. The result is a portfolio that feels refined today and remains relevant for
          decades.
        </p>
      </section>

      <section id="projects-ongoing" className="bg-porcelain py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <article className="rounded-sm border border-charcoal/10 bg-pearl p-10 shadow-hush">
              <p className="text-xs uppercase tracking-[0.24em] text-gold">Ongoing</p>
              <h3 className="mt-4 font-[family:var(--font-logo)] text-3xl">Aurelia Residences</h3>
              <p className="mt-4 max-w-md text-charcoal/75">88 premium homes with private sky gardens in the city&apos;s diplomatic quarter.</p>
            </article>
            <article className="rounded-sm border border-charcoal/10 bg-pearl p-10 shadow-hush">
              <p className="text-xs uppercase tracking-[0.24em] text-gold">Ongoing</p>
              <h3 className="mt-4 font-[family:var(--font-logo)] text-3xl">Marina Pavilion</h3>
              <p className="mt-4 max-w-md text-charcoal/75">An exclusive riverfront collection blending hospitality-grade amenities and privacy.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="projects-upcoming" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Upcoming</p>
          <h3 className="mt-4 max-w-3xl font-[family:var(--font-logo)] text-4xl leading-tight sm:text-5xl">
            Future-forward communities designed for legacy ownership.
          </h3>
          <p className="mt-6 max-w-3xl text-charcoal/75">
            Our next collection includes mixed-use sanctuaries, wellness-led towers, and low-density signature homes in strategic growth
            corridors.
          </p>
        </div>
      </section>

      <section id="why" className="bg-charcoal px-6 py-24 text-pearl lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Why PrimeTrust</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {[
              "Strategic land acquisition in high-demand micro-markets.",
              "Rigid quality assurance from foundation to finish.",
              "Client stewardship model with complete transparency."
            ].map((item) => (
              <article key={item} className="border border-pearl/20 p-8">
                <p className="text-lg leading-relaxed text-pearl/85">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MinimalistFooter />
    </main>
  );
}