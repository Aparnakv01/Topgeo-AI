"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import DashboardMockup from "./DashboardMockup";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div className="absolute inset-0 -z-10 grid-bg" />
      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-secondary" />
            Generative Engine Optimization · GEO
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Rank Higher in <span className="text-gradient">AI Search.</span>
            <br />
            Get Found in ChatGPT, Gemini &amp; More.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-6 max-w-2xl text-base text-white/70 md:text-lg"
          >
            TopGEO helps brands track, measure, and optimize visibility across
            AI-powered search engines and answer platforms. See how your brand
            shows up in every LLM — and out-rank competitors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link href="/contact" className="btn-primary">
              Book a Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/features" className="btn-secondary">
              <PlayCircle className="h-4 w-4" />
              View Dashboard
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-5 text-xs text-white/45"
          >
            No credit card required · 14-day trial · Cancel anytime
          </motion.p>
        </div>

        <div className="relative mx-auto mt-14 max-w-6xl md:mt-20">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
