"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Activity, Sparkles, TrendingUp } from "lucide-react";
import { aiPlatforms } from "@/lib/site";

const platformData = [
  { name: "ChatGPT", score: 92, change: "+14", color: "#10A37F" },
  { name: "Perplexity", score: 86, change: "+9", color: "#20808D" },
  { name: "Gemini", score: 78, change: "+22", color: "#4285F4" },
  { name: "Claude", score: 81, change: "+6", color: "#D97757" },
  { name: "AI Overviews", score: 71, change: "+18", color: "#EA4335" },
  { name: "Copilot", score: 64, change: "+5", color: "#0078D4" }
];

const trendBars = [38, 52, 41, 60, 55, 72, 68, 80, 74, 88, 92, 96];

export default function DashboardMockup() {
  return (
    <div className="relative">
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[2.5rem] bg-grad-radial blur-2xl" />

      {/* Main dashboard panel */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="glass-strong relative overflow-hidden rounded-3xl p-4 shadow-card"
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between rounded-2xl bg-black/30 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="rounded-md bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/55">
            app.topgeo.ai / overview
          </div>
          <div className="w-12" />
        </div>

        {/* Body */}
        <div className="grid gap-4 p-4 md:grid-cols-3">
          {/* GEO Score */}
          <div className="glass rounded-2xl p-4 md:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                GEO Score
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                <TrendingUp className="h-3 w-3" /> 12.4%
              </span>
            </div>
            <div className="mt-3 flex items-end gap-1.5">
              <p className="text-4xl font-bold text-white">87</p>
              <p className="pb-1.5 text-sm text-white/45">/ 100</p>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "87%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.4 }}
                className="h-full rounded-full bg-grad-primary"
              />
            </div>
            <p className="mt-3 text-xs text-white/55">
              You rank ahead of 92% of monitored brands in your niche.
            </p>
          </div>

          {/* Mentions */}
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                AI Mentions
              </p>
              <Activity className="h-3.5 w-3.5 text-brand-secondary" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">14,238</p>
            <p className="mt-1 text-xs text-emerald-300">▲ 2,481 vs last week</p>
            <div className="mt-4 flex h-14 items-end gap-1">
              {trendBars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 4 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.05 * i,
                    ease: "easeOut"
                  }}
                  className="flex-1 rounded-sm bg-gradient-to-t from-brand-primary/70 to-brand-secondary"
                />
              ))}
            </div>
          </div>

          {/* Citations */}
          <div className="glass rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                Citations
              </p>
              <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
            </div>
            <p className="mt-3 text-3xl font-bold text-white">3,109</p>
            <p className="mt-1 text-xs text-emerald-300">▲ 18.6%</p>
            <ul className="mt-3 space-y-1.5 text-xs">
              {[
                { src: "g2.com", v: 412 },
                { src: "techcrunch.com", v: 298 },
                { src: "reddit.com", v: 241 }
              ].map((row) => (
                <li
                  key={row.src}
                  className="flex items-center justify-between text-white/65"
                >
                  <span>{row.src}</span>
                  <span className="font-medium text-white">{row.v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform breakdown */}
          <div className="glass rounded-2xl p-4 md:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-white">
                Visibility by AI Platform
              </p>
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-white/55">
                Last 30 days
              </span>
            </div>
            <ul className="space-y-3">
              {platformData.map((p, i) => (
                <li key={p.name} className="flex items-center gap-3">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  <span className="w-28 text-sm text-white/80">{p.name}</span>
                  <div className="flex-1">
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.score}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: 0.2 + i * 0.08,
                          ease: "easeOut"
                        }}
                        className="h-full rounded-full"
                        style={{
                          backgroundImage: `linear-gradient(90deg, ${p.color}, #00D4FF)`
                        }}
                      />
                    </div>
                  </div>
                  <span className="w-8 text-right text-xs font-medium text-white">
                    {p.score}
                  </span>
                  <span className="w-10 text-right text-[11px] text-emerald-300">
                    {p.change}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Competitor card */}
          <div className="glass rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-white">Competitors</p>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/55" />
            </div>
            <ul className="space-y-2.5 text-xs">
              {[
                { name: "Acme Co", score: 72, lead: "+15" },
                { name: "Northwind", score: 68, lead: "+19" },
                { name: "Globex", score: 61, lead: "+26" },
                { name: "Initech", score: 54, lead: "+33" }
              ].map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-grad-primary text-[10px] font-bold text-white">
                      {c.name[0]}
                    </span>
                    <span className="text-white/85">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/65">{c.score}</span>
                    <span className="rounded-md bg-emerald-400/10 px-1.5 py-0.5 text-emerald-300">
                      {c.lead}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Floating accent card */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className="absolute -bottom-6 -left-6 hidden w-56 rotate-[-4deg] md:block"
      >
        <div className="glass-strong rounded-2xl p-4 shadow-glow">
          <p className="text-[10px] uppercase tracking-[0.18em] text-brand-secondary">
            AI Recommendation
          </p>
          <p className="mt-2 text-sm font-medium text-white">
            Add FAQ schema to your pricing page — projected +23 ChatGPT mentions.
          </p>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            High confidence
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20, rotate: 5 }}
        animate={{ opacity: 1, y: 0, rotate: 5 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="absolute -right-4 -top-6 hidden w-52 md:block"
      >
        <div className="glass-strong rounded-2xl p-4 shadow-glow">
          <div className="flex items-center gap-2">
            {aiPlatforms.slice(0, 4).map((p) => (
              <span
                key={p.name}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
                style={{ backgroundColor: p.color }}
                title={p.name}
              >
                {p.name[0]}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm font-medium text-white">
            New citation in Perplexity
          </p>
          <p className="text-[11px] text-white/55">2 minutes ago</p>
        </div>
      </motion.div>
    </div>
  );
}
