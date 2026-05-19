import Reveal from "./Reveal";

const logos = [
  "Lumen",
  "Stratos",
  "Northwind",
  "Acme Labs",
  "Quanta",
  "Helix",
  "Pioneer",
  "Vertex"
];

export default function TrustedBy() {
  return (
    <section className="relative pt-24 md:pt-32">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-xs uppercase tracking-[0.22em] text-white/45">
            Trusted by AI-first teams at 500+ brands
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 md:grid-cols-8">
          {logos.map((name, i) => (
            <Reveal key={name} delay={i * 0.04}>
              <div className="flex items-center justify-center">
                <span className="text-sm font-semibold tracking-wide text-white/40 transition-colors hover:text-white/80">
                  {name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
