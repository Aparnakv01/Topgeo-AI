"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
    setEmail("");
  };

  return (
    <form onSubmit={submit} className="w-full max-w-sm">
      <label htmlFor="newsletter" className="text-xs uppercase tracking-[0.18em] text-white/55">
        Stay in the loop
      </label>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5 focus-within:border-white/25">
        <input
          id="newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@brand.com"
          className="flex-1 bg-transparent px-3 py-1.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-grad-primary px-4 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {done ? (
            <>
              <Check className="h-4 w-4" /> Subscribed
            </>
          ) : (
            <>
              Subscribe <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
      <p className="mt-2 text-[11px] text-white/45">
        Weekly GEO insights. No spam. Unsubscribe anytime.
      </p>
    </form>
  );
}
