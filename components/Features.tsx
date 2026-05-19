import {
  Eye,
  Users,
  Quote,
  BarChart3,
  Sparkles,
  Globe2,
  LucideIcon
} from "lucide-react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  tint: string;
};

const features: Feature[] = [
  {
    icon: Eye,
    title: "AI Visibility Tracking",
    description:
      "See exactly where your brand surfaces across ChatGPT, Gemini, Claude, Perplexity and AI Overviews — in real time.",
    tint: "from-brand-primary/30 to-brand-accent/20"
  },
  {
    icon: Users,
    title: "Competitor Monitoring",
    description:
      "Benchmark share-of-voice against your top competitors. Discover prompts where rivals dominate the response.",
    tint: "from-brand-secondary/30 to-brand-primary/20"
  },
  {
    icon: Quote,
    title: "Citation Tracking",
    description:
      "Trace every source an LLM cites about your brand. Reclaim narratives by influencing the pages AIs trust.",
    tint: "from-brand-accent/30 to-brand-secondary/20"
  },
  {
    icon: BarChart3,
    title: "GEO Score Analytics",
    description:
      "A single, explainable score that measures how discoverable, accurate and prominent your brand is across LLMs.",
    tint: "from-brand-primary/30 to-brand-secondary/20"
  },
  {
    icon: Sparkles,
    title: "Content Recommendations",
    description:
      "AI-generated optimization briefs that tell you exactly what pages, FAQs, and structured data to ship next.",
    tint: "from-brand-secondary/30 to-brand-accent/20"
  },
  {
    icon: Globe2,
    title: "Multi-Platform Monitoring",
    description:
      "One dashboard for every answer engine — ChatGPT, Gemini, Claude, Perplexity, Copilot, Meta AI, and beyond.",
    tint: "from-brand-accent/30 to-brand-primary/20"
  }
];

export default function Features() {
  return (
    <section id="features" className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Features"
          title={
            <>
              Everything you need to <span className="text-gradient">win AI search</span>
            </>
          }
          description="Track, analyze and optimize how every major AI answer engine talks about your brand — from a single command center."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <GlassCard className="group h-full">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${f.tint} ring-1 ring-white/10`}
                >
                  <f.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {f.description}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-secondary opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more →
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
