import {
  TrendingUp,
  Eye,
  Trophy,
  LinkIcon,
  MessageSquareQuote
} from "lucide-react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase AI discoverability",
    description: "Make sure LLMs find, understand and recommend your brand."
  },
  {
    icon: Eye,
    title: "Monitor brand mentions",
    description: "Real-time alerts whenever your brand surfaces in AI responses."
  },
  {
    icon: Trophy,
    title: "Benchmark competitors",
    description: "Track share-of-voice and beat rivals to the AI answer."
  },
  {
    icon: LinkIcon,
    title: "Track AI citations",
    description: "Know which sources LLMs trust — and shape that narrative."
  },
  {
    icon: MessageSquareQuote,
    title: "Improve AI answer rankings",
    description: "Climb to position #1 in answer engines and AI Overviews."
  }
];

export default function Benefits() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="Why TopGEO"
          title={
            <>
              Built for teams that <span className="text-gradient">refuse to be invisible</span> in AI
            </>
          }
          description="If your customers ask an AI, your brand needs to be in the answer. TopGEO makes that measurable, repeatable, and scalable."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <GlassCard className="h-full">
                <b.icon className="h-5 w-5 text-brand-secondary" />
                <h3 className="mt-4 text-base font-semibold text-white">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-white/65">{b.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
