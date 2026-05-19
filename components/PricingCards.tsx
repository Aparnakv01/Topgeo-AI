"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { plans } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export default function PricingCards({ compact = false }: { compact?: boolean }) {
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="flex items-center justify-center">
        <div className="glass inline-flex items-center gap-1 rounded-full p-1 text-sm">
          <button
            onClick={() => setAnnual(false)}
            className={cn(
              "rounded-full px-4 py-1.5 transition-colors",
              !annual ? "bg-white/10 text-white" : "text-white/60"
            )}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={cn(
              "rounded-full px-4 py-1.5 transition-colors",
              annual ? "bg-white/10 text-white" : "text-white/60"
            )}
          >
            Annual
            <span className="ml-2 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              -20%
            </span>
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p, i) => {
          const price = annual ? p.annual : p.monthly;
          const isCustom = price === "custom";
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={cn(
                "relative rounded-3xl p-6",
                p.featured
                  ? "glass-strong shadow-glow ring-1 ring-brand-primary/40"
                  : "glass"
              )}
            >
              {p.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-grad-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {p.badge}
                </span>
              )}
              <h3 className="text-xl font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-white/60">{p.tagline}</p>

              <div className="mt-6 flex items-end gap-1.5">
                {isCustom ? (
                  <p className="text-4xl font-bold text-white">Custom</p>
                ) : (
                  <>
                    <p className="text-4xl font-bold text-white">${price}</p>
                    <p className="pb-1.5 text-sm text-white/55">
                      /mo {annual && <span className="text-white/40">· billed yearly</span>}
                    </p>
                  </>
                )}
              </div>

              <Link
                href={p.href}
                className={cn(
                  "mt-6 inline-flex w-full justify-center",
                  p.featured ? "btn-primary" : "btn-secondary"
                )}
              >
                {p.cta}
              </Link>

              {!compact && (
                <ul className="mt-7 space-y-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-white/80"
                    >
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-secondary" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
