"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const faqs = [
  {
    q: "What exactly is Generative Engine Optimization (GEO)?",
    a: "GEO is the practice of optimizing your brand and content so it surfaces, gets cited, and ranks well inside answers produced by AI engines like ChatGPT, Gemini, Claude, Perplexity and Google AI Overviews — the next evolution beyond traditional SEO."
  },
  {
    q: "Which AI platforms does TopGEO support?",
    a: "Out of the box: ChatGPT, Google AI Overviews, Gemini, Claude, Perplexity, Microsoft Copilot, Meta AI and DeepSeek. Enterprise customers can plug in any custom or internal LLM via our API."
  },
  {
    q: "How is this different from SEO tools like Ahrefs or Semrush?",
    a: "Traditional SEO tools measure how you rank in classic search engines. TopGEO measures how AI answer engines understand, cite, and recommend your brand — a completely different signal set that traditional crawlers don't capture."
  },
  {
    q: "How fast do I see results?",
    a: "Most teams see their first AI mention movement within 2–3 weeks of shipping our recommendations. Customers typically see a 50–120% GEO score lift in the first quarter."
  },
  {
    q: "Can I track competitors?",
    a: "Yes. Add unlimited competitors on Growth and Enterprise plans. You'll see side-by-side AI rankings, share-of-voice, and the exact prompts where they beat you."
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days, no credit card required. You can connect your domain, see your GEO score and run your first optimization brief inside the trial."
  }
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Can't find what you're looking for? Reach out to our team — we usually reply within an hour."
        />
        <div className="mx-auto mt-12 max-w-3xl">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="border-b border-white/10 last:border-b-0"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-white">
                    {f.q}
                  </span>
                  <span
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white/10 transition-colors ${
                      isOpen ? "bg-white/10" : "bg-transparent"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 text-white/70" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-8 text-sm leading-relaxed text-white/70">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
