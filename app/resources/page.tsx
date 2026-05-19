import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Lightbulb, Newspaper } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import GlassCard from "@/components/GlassCard";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Resources — GEO guides, blog, case studies & AI SEO reports",
  description:
    "Learn Generative Engine Optimization. Read TopGEO's guides, case studies, benchmarks and weekly AI search reports."
};

const categories = [
  { icon: BookOpen, label: "Guides" },
  { icon: FileText, label: "Case studies" },
  { icon: Newspaper, label: "Reports" },
  { icon: Lightbulb, label: "Playbooks" }
];

const featured = {
  category: "GEO Guide",
  title: "The 2026 Generative Engine Optimization Playbook",
  excerpt:
    "60 pages on how leading brands rank in ChatGPT, Gemini and Perplexity — with frameworks, prompts and benchmarks from 500+ teams.",
  cta: "Read the guide"
};

const posts = [
  {
    cat: "Blog",
    title: "Why GEO is the new SEO (and what every CMO must do in 2026)",
    excerpt:
      "AI assistants now intercept 38% of category-defining search queries. Here's the playbook to win them back.",
    read: "8 min read"
  },
  {
    cat: "Case Study",
    title: "Stratos doubled AI-attributed pipeline in 90 days",
    excerpt:
      "How a vertical SaaS used TopGEO to go from invisible to position-1 in ChatGPT for their core category.",
    read: "5 min read"
  },
  {
    cat: "Guide",
    title: "Schema patterns LLMs cite most often",
    excerpt:
      "We analyzed 14M AI mentions to find the schema markup patterns that win citations. Here's what works.",
    read: "12 min read"
  },
  {
    cat: "Report",
    title: "State of AI Search 2026: Q1 benchmark",
    excerpt:
      "Per-industry GEO benchmarks across SaaS, ecommerce, finance, healthcare and media. 80+ charts.",
    read: "Report"
  },
  {
    cat: "Blog",
    title: "How Perplexity decides which sources to cite",
    excerpt:
      "Reverse-engineering Perplexity's citation logic — what we found will change your link-building strategy.",
    read: "7 min read"
  },
  {
    cat: "Playbook",
    title: "The first 30 days with TopGEO",
    excerpt:
      "A week-by-week implementation plan for new TopGEO customers, with templates and ticket exports.",
    read: "Playbook"
  }
];

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title={
          <>
            Learn{" "}
            <span className="text-gradient">Generative Engine Optimization</span>
          </>
        }
        description="Guides, benchmarks, case studies and the weekly TopGEO Brief — everything you need to win AI search."
      />

      <section className="pt-12">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c.label}
                className="glass card-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/80"
              >
                <c.icon className="h-4 w-4" />
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <Reveal>
            <div className="glass-strong grid items-center gap-8 rounded-3xl p-8 md:grid-cols-12 md:p-12">
              <div className="md:col-span-7">
                <span className="eyebrow">{featured.category}</span>
                <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-white/65">{featured.excerpt}</p>
                <Link href="/contact" className="btn-primary mt-6">
                  {featured.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="md:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-grad-primary bg-[size:200%_200%] shadow-glow">
                  <div className="absolute inset-0 grid place-items-center p-8 text-center text-white">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/85">
                        TopGEO Press
                      </p>
                      <p className="mt-4 text-2xl font-bold leading-tight">
                        The 2026 GEO Playbook
                      </p>
                      <p className="mt-3 text-xs text-white/85">
                        60 pages · 24 frameworks · 500+ teams
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05}>
                <GlassCard className="group flex h-full flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gradient-to-br from-brand-primary/30 via-brand-accent/20 to-brand-secondary/30">
                    <div className="absolute inset-0 grid-bg opacity-40" />
                    <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                      {p.cat}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-white/65">
                    {p.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between text-xs text-white/45">
                    <span>{p.read}</span>
                    <span className="inline-flex items-center gap-1 text-brand-secondary opacity-0 transition-opacity group-hover:opacity-100">
                      Read <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <Reveal>
            <div className="glass flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
              <div className="max-w-lg">
                <SectionHeader
                  eyebrow="The TopGEO Brief"
                  title="Weekly GEO insights, in your inbox"
                  description="One short email per week — the AI search benchmarks, frameworks and case studies that matter."
                  align="left"
                />
              </div>
              <Newsletter />
            </div>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
