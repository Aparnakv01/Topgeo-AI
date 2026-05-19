import { Globe, ScanSearch, Rocket } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const steps = [
  {
    icon: Globe,
    n: "01",
    title: "Connect your domain",
    description:
      "Add your site, competitors, and target prompts. We auto-discover the queries your audience already asks LLMs."
  },
  {
    icon: ScanSearch,
    n: "02",
    title: "Analyze AI visibility",
    description:
      "TopGEO scans every major AI engine, tracks mentions, citations, and sentiment, and benchmarks you in minutes."
  },
  {
    icon: Rocket,
    n: "03",
    title: "Optimize and grow presence",
    description:
      "Ship AI-ready content briefs, structured data, and prompts. Watch your GEO score climb week over week."
  }
];

export default function HowItWorks() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              From zero to <span className="text-gradient">AI-ranked</span> in three steps
            </>
          }
          description="Set up takes minutes. Insights start arriving the same day."
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block"
          />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <li className="glass card-hover relative rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-grad-primary text-white shadow-glow">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-mono text-white/45">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/65">{s.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
