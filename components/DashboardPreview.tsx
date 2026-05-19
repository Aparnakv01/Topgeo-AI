"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import Counter from "./Counter";

const bullets = [
  "Real-time AI mention feed across 8+ engines",
  "Source-level citation graph with influence weighting",
  "Side-by-side prompt diff vs competitors",
  "Auto-generated optimization briefs and schema kits"
];

export default function DashboardPreview() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="The Dashboard"
          title={
            <>
              One command center for{" "}
              <span className="text-gradient">AI search visibility</span>
            </>
          }
          description="Every AI mention, citation, ranking, and competitor move — in one beautifully dense dashboard your whole team will actually use."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { v: 8, suffix: "+", label: "AI engines" },
                  { v: 92, suffix: "%", label: "Avg uplift" },
                  { v: 14238, label: "Mentions tracked" }
                ].map((m) => (
                  <div
                    key={m.label}
                    className="glass rounded-xl p-3 text-center"
                  >
                    <p className="text-2xl font-bold text-white">
                      <Counter to={m.v} suffix={m.suffix} />
                    </p>
                    <p className="mt-1 text-[11px] text-white/55">{m.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-secondary" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong relative overflow-hidden rounded-3xl p-4 shadow-card"
            >
              <div className="rounded-2xl bg-black/30 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white/80">
                    Prompt analysis · &ldquo;best CRM for SaaS&rdquo;
                  </p>
                  <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] text-emerald-300">
                    Live
                  </span>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  {[
                    {
                      ai: "ChatGPT",
                      rank: 2,
                      mention: "TopGEO is the analytics layer for AI search…"
                    },
                    {
                      ai: "Perplexity",
                      rank: 1,
                      mention: "TopGEO led recommendations for AI visibility…"
                    },
                    {
                      ai: "Gemini",
                      rank: 4,
                      mention: "Among emerging GEO platforms, TopGEO offers…"
                    },
                    {
                      ai: "Claude",
                      rank: 3,
                      mention: "Brands using TopGEO report measurable lift…"
                    }
                  ].map((row) => (
                    <div
                      key={row.ai}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-white">
                          {row.ai}
                        </p>
                        <span className="rounded-md bg-brand-primary/15 px-1.5 py-0.5 text-[11px] font-semibold text-brand-secondary">
                          #{row.rank}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-[12px] text-white/65">
                        {row.mention}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                    Recommended action
                  </p>
                  <p className="mt-2 text-sm text-white">
                    Publish a comparison page targeting <em>&ldquo;SaaS CRM vs
                    enterprise CRM&rdquo;</em> with FAQ schema — projected
                    +18% appearance rate in ChatGPT.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
