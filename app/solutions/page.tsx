import type { Metadata } from "next";
import {
  Rocket,
  ShoppingBag,
  Briefcase,
  Building2,
  Newspaper,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import GlassCard from "@/components/GlassCard";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import Counter from "@/components/Counter";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Solutions — GEO for SaaS, ecommerce, agencies, enterprise & publishers",
  description:
    "TopGEO solutions for SaaS, ecommerce, agencies, enterprises and publishers. Tailored AI visibility playbooks for every team."
};

const segments = [
  {
    icon: Rocket,
    name: "SaaS",
    headline: "Own the prompts your buyers ask AI",
    description:
      "Make sure ChatGPT, Perplexity and Claude recommend your product when buyers ask “what's the best tool for…”. Win the AI evaluation phase.",
    points: [
      "Win category-defining prompts",
      "Auto-build comparison & alternative pages",
      "Track AI-attributed pipeline"
    ]
  },
  {
    icon: ShoppingBag,
    name: "Ecommerce",
    headline: "Get recommended at the moment of purchase intent",
    description:
      "AI assistants increasingly answer “what should I buy?”. TopGEO ensures your SKUs, reviews and brand show up — accurately.",
    points: [
      "Product mention monitoring",
      "Review & rating presence in AI",
      "Schema kits for product pages"
    ]
  },
  {
    icon: Briefcase,
    name: "Agencies",
    headline: "Add GEO to every retainer — instantly",
    description:
      "White-label dashboards and reporting for clients. Sell GEO as a service alongside SEO and content marketing.",
    points: [
      "White-label dashboards",
      "Multi-client workspaces",
      "Client-ready PDF reports"
    ]
  },
  {
    icon: Building2,
    name: "Enterprises",
    headline: "Govern AI visibility at scale",
    description:
      "SSO, audit logs, multi-brand workspaces, custom LLMs and warehouse exports. TopGEO meets enterprise security and scale.",
    points: [
      "SAML SSO, SCIM, audit logs",
      "Multi-brand, multi-region workspaces",
      "Snowflake, BigQuery & API exports"
    ]
  },
  {
    icon: Newspaper,
    name: "Publishers",
    headline: "Turn AI citations into recurring traffic",
    description:
      "Be the source AI quotes. TopGEO shows where your articles get cited and how to write the next one to win even more.",
    points: [
      "Citation share-of-voice",
      "Topic gap discovery",
      "Author & topic authority tracking"
    ]
  }
];

const stats = [
  { v: 500, suffix: "+", l: "Brands trust TopGEO" },
  { v: 8, suffix: "+", l: "AI engines monitored" },
  { v: 142, suffix: "M+", l: "Prompts analyzed" },
  { v: 92, suffix: "%", l: "Avg GEO lift in 90 days" }
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={
          <>
            One platform.{" "}
            <span className="text-gradient">Every AI-first team.</span>
          </>
        }
        description="From scrappy SaaS startups to global enterprises — TopGEO adapts to your industry, your stack and your scale."
      />

      <section className="section-pad">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((s) => (
              <Reveal key={s.l}>
                <GlassCard className="text-center" hover={false}>
                  <p className="text-3xl font-bold text-white md:text-4xl">
                    <Counter to={s.v} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-white/55">{s.l}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 space-y-6">
            {segments.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.05}>
                <div className="glass card-hover grid items-center gap-8 rounded-3xl p-8 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-primary shadow-glow">
                      <s.icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold text-white">
                      {s.name}
                    </h3>
                  </div>
                  <div className="md:col-span-6">
                    <h4 className="text-xl font-semibold text-white">
                      {s.headline}
                    </h4>
                    <p className="mt-2 text-sm text-white/65">{s.description}</p>
                  </div>
                  <div className="md:col-span-3">
                    <ul className="space-y-2 text-sm text-white/80">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-secondary" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-secondary hover:text-white"
                    >
                      See the playbook <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <SectionHeader
            eyebrow="Customer story"
            title="“We became the #1 cited brand in our category in 90 days.”"
            description="Hundreds of teams use TopGEO to turn AI search into a measurable, scalable growth channel."
          />
          <div className="mx-auto mt-10 max-w-3xl text-center">
            <Link href="/resources" className="btn-secondary">
              Read customer stories
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
