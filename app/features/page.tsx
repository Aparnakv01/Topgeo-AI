import type { Metadata } from "next";
import {
  Activity,
  Quote,
  BarChart3,
  Trophy,
  LineChart,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import GlassCard from "@/components/GlassCard";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Features — AI visibility, citations, rankings & GEO analytics",
  description:
    "TopGEO's full feature set: mention tracking, citation analysis, AI rankings, competitor insights, reporting dashboard, and GEO recommendations."
};

const sections = [
  {
    icon: Activity,
    eyebrow: "01 · Mention tracking",
    title: "Track every AI mention of your brand — across every engine",
    description:
      "TopGEO continuously prompts the leading AI engines and surfaces every brand mention. Filter by engine, prompt category, sentiment, and time window.",
    bullets: [
      "Continuous prompt sweeps across 8+ LLMs",
      "Sentiment + accuracy scoring",
      "Real-time Slack & email alerts",
      "Custom prompt libraries per market"
    ]
  },
  {
    icon: Quote,
    eyebrow: "02 · Citation analysis",
    title: "See exactly which sources LLMs trust about you",
    description:
      "Every AI answer is built on citations. TopGEO maps the source graph behind each mention, ranks domains by influence, and tells you where to invest content next.",
    bullets: [
      "Source influence graph",
      "Domain authority + AI trust scoring",
      "Citation share-of-voice",
      "Backlink and PR opportunity ideas"
    ]
  },
  {
    icon: BarChart3,
    eyebrow: "03 · AI rankings",
    title: "Rank #1 in AI answers — and prove it",
    description:
      "Track your AI position for every prompt that matters. Watch yourself climb from invisible to the first brand named in the response.",
    bullets: [
      "Per-prompt AI position tracking",
      "Position-1 share & answer dominance",
      "Historic trend lines (90+ days)",
      "Country & language segmentation"
    ]
  },
  {
    icon: Trophy,
    eyebrow: "04 · Competitor insights",
    title: "Benchmark every rival, every prompt, every engine",
    description:
      "Compare yourself side-by-side with up to unlimited competitors. Discover which prompts they own, which engines they dominate, and where you can win.",
    bullets: [
      "Side-by-side prompt diff",
      "Share-of-voice & gap analysis",
      "Competitor launch & narrative alerts",
      "Win/loss prompt scoreboard"
    ]
  },
  {
    icon: LineChart,
    eyebrow: "05 · Reporting dashboard",
    title: "Dashboards your CMO will actually open on Monday",
    description:
      "Beautiful, dense, shareable dashboards. Auto-generated weekly briefs go straight to Slack and email — no manual reporting needed.",
    bullets: [
      "Custom dashboards + scheduled exports",
      "Auto-generated executive summaries",
      "PDF & PNG report exports",
      "API + warehouse syncs (Snowflake, BigQuery)"
    ]
  },
  {
    icon: Sparkles,
    eyebrow: "06 · GEO recommendations",
    title: "Optimization briefs that tell you exactly what to ship",
    description:
      "Every recommendation is rooted in a measured gap. Each brief includes the prompt, the gap, the recommended page, the schema, and the projected lift.",
    bullets: [
      "AI-generated content briefs",
      "Structured data & FAQ schema kits",
      "Projected lift per recommendation",
      "Task export to Jira, Linear, Asana"
    ]
  }
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Platform"
        title={
          <>
            Everything you need for{" "}
            <span className="text-gradient">Generative Engine Optimization</span>
          </>
        }
        description="From the first AI mention to category dominance — one platform, every engine, every metric that matters."
      />

      <section className="section-pad">
        <div className="container-x space-y-24">
          {sections.map((s, i) => {
            const reverse = i % 2 === 1;
            return (
              <Reveal key={s.eyebrow}>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-12 ${
                    reverse ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className="lg:col-span-5 lg:[direction:ltr]">
                    <span className="eyebrow">{s.eyebrow}</span>
                    <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                      {s.title}
                    </h2>
                    <p className="mt-4 text-white/65">{s.description}</p>
                    <ul className="mt-6 space-y-2.5 text-sm text-white/80">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-secondary" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-7 lg:[direction:ltr]">
                    <GlassCard className="flex aspect-[16/10] flex-col justify-between" hover={false}>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-grad-primary shadow-glow">
                          <s.icon className="h-5 w-5 text-white" />
                        </span>
                        <span className="rounded-full bg-white/5 px-2 py-1 text-[11px] text-white/55">
                          {s.eyebrow.split("·")[0].trim()}
                        </span>
                      </div>

                      <FeatureIllustration index={i} />
                    </GlassCard>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <SectionHeader
            eyebrow="Integrations"
            title="Plays nicely with your stack"
            description="Connect TopGEO to the tools your team already uses — analytics, CRM, content, comms."
          />
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {[
              "Slack",
              "Notion",
              "Jira",
              "Linear",
              "HubSpot",
              "Salesforce",
              "Webflow",
              "Shopify",
              "WordPress",
              "GA4",
              "Snowflake",
              "BigQuery"
            ].map((name) => (
              <div
                key={name}
                className="glass card-hover flex items-center justify-center rounded-xl py-5 text-sm text-white/75"
              >
                {name}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-secondary hover:text-white"
            >
              Don&apos;t see your tool? Talk to us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

function FeatureIllustration({ index }: { index: number }) {
  const variants = [
    // mention stream
    <div key="0" className="mt-6 space-y-2">
      {["ChatGPT", "Perplexity", "Gemini", "Claude"].map((p, i) => (
        <div
          key={p}
          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs"
        >
          <span className="text-white/80">{p}</span>
          <span className="text-white/55">Mentioned “TopGEO” · {i + 2}m ago</span>
          <span className="rounded-md bg-emerald-400/15 px-1.5 py-0.5 text-[10px] text-emerald-300">
            +{12 - i * 2}
          </span>
        </div>
      ))}
    </div>,
    // citation graph
    <div key="1" className="mt-6 grid grid-cols-3 gap-2">
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-center"
        >
          <p className="text-[11px] text-white/55">domain{i + 1}.com</p>
          <p className="text-sm font-semibold text-white">{90 - i * 7}</p>
        </div>
      ))}
    </div>,
    // ranking lines
    <div key="2" className="mt-6 grid grid-cols-12 items-end gap-1 pt-8 h-32">
      {Array.from({ length: 12 }).map((_, i) => {
        const h = 30 + ((i * 17) % 70);
        return (
          <div
            key={i}
            className="rounded-t-sm bg-gradient-to-t from-brand-primary/60 to-brand-secondary"
            style={{ height: `${h}%` }}
          />
        );
      })}
    </div>,
    // competitor split
    <div key="3" className="mt-6 space-y-2">
      {["You", "Acme", "Northwind", "Globex"].map((c, i) => (
        <div key={c} className="flex items-center gap-2 text-xs">
          <span className="w-20 text-white/80">{c}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full bg-grad-primary"
              style={{ width: `${[92, 71, 64, 53][i]}%` }}
            />
          </div>
          <span className="w-10 text-right text-white/65">
            {[92, 71, 64, 53][i]}
          </span>
        </div>
      ))}
    </div>,
    // dashboard tile
    <div key="4" className="mt-6 grid grid-cols-2 gap-2">
      {[
        { v: "+18%", l: "AI clicks" },
        { v: "1,438", l: "Mentions" },
        { v: "92", l: "GEO score" },
        { v: "23", l: "Pos-1 prompts" }
      ].map((t) => (
        <div
          key={t.l}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
        >
          <p className="text-lg font-semibold text-white">{t.v}</p>
          <p className="text-[11px] text-white/55">{t.l}</p>
        </div>
      ))}
    </div>,
    // briefs list
    <div key="5" className="mt-6 space-y-2 text-xs">
      {[
        { brief: "Add FAQ schema to /pricing", lift: 23 },
        { brief: "Publish comparison: SaaS vs Enterprise CRM", lift: 18 },
        { brief: "Refresh /docs/api with structured data", lift: 11 },
        { brief: "Pitch 3 backlinks on g2.com category page", lift: 9 }
      ].map((b) => (
        <div
          key={b.brief}
          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
        >
          <span className="text-white/80">{b.brief}</span>
          <span className="rounded-md bg-brand-primary/15 px-1.5 py-0.5 text-[10px] text-brand-secondary">
            +{b.lift}%
          </span>
        </div>
      ))}
    </div>
  ];

  return variants[index] ?? variants[0];
}
