import { Quote, Star } from "lucide-react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const testimonials = [
  {
    quote:
      "We went from being invisible in ChatGPT to being the first brand mentioned in our category — in 11 weeks. TopGEO is the dashboard the GEO era was missing.",
    name: "Maya Chen",
    role: "VP Marketing, Lumen SaaS",
    rating: 5
  },
  {
    quote:
      "Our AI-attributed pipeline doubled. The optimization briefs alone pay for the platform — they tell our content team exactly what to publish next.",
    name: "Daniel Hartmann",
    role: "Head of Growth, Stratos",
    rating: 5
  },
  {
    quote:
      "For an agency, TopGEO is non-negotiable. Every client now expects an AI visibility report alongside their SEO deliverables.",
    name: "Priya Anand",
    role: "Founder, Northwind Digital",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Loved by AI-first teams"
          title={
            <>
              The teams winning AI search <br />
              <span className="text-gradient">already use TopGEO</span>
            </>
          }
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <GlassCard className="h-full">
                <Quote className="h-6 w-6 text-brand-primary" />
                <p className="mt-4 text-sm leading-relaxed text-white/85">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/55">{t.role}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-brand-secondary text-brand-secondary"
                      />
                    ))}
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
