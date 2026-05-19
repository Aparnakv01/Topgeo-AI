import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

export default function CTABanner() {
  return (
    <section className="section-pad relative">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-grad-primary bg-[size:200%_200%] p-10 text-center shadow-glow md:p-16">
            <div
              aria-hidden
              className="absolute inset-0 -z-0 opacity-30 mix-blend-overlay"
              style={{
                backgroundImage:
                  "radial-gradient(60% 60% at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 70%)"
              }}
            />
            <Sparkles className="mx-auto h-6 w-6 text-white" />
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
              Ready to dominate AI search?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              See how your brand performs across every AI engine and what to
              ship next. Live demo, tailored to your industry.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-bg transition hover:bg-white/90"
              >
                Schedule Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/0 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View pricing
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
