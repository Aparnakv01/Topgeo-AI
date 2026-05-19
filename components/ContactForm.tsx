"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

type Form = {
  name: string;
  email: string;
  company: string;
  website: string;
  teamSize: string;
  message: string;
};

const teamSizes = ["1–10", "11–50", "51–200", "201–1000", "1000+"];

export default function ContactForm() {
  const [form, setForm] = useState<Form>({
    name: "",
    email: "",
    company: "",
    website: "",
    teamSize: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof Form>(key: K, value: Form[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-300" />
        <h3 className="mt-4 text-xl font-semibold text-white">
          Thanks — we&apos;ll be in touch.
        </h3>
        <p className="mt-2 text-sm text-white/65">
          A member of our team will reach out within one business day with your
          custom AI visibility analysis.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full name"
          name="name"
          value={form.name}
          onChange={(v) => update("name", v)}
          required
        />
        <Field
          label="Work email"
          name="email"
          type="email"
          value={form.email}
          onChange={(v) => update("email", v)}
          required
        />
        <Field
          label="Company"
          name="company"
          value={form.company}
          onChange={(v) => update("company", v)}
          required
        />
        <Field
          label="Website"
          name="website"
          type="url"
          placeholder="https://"
          value={form.website}
          onChange={(v) => update("website", v)}
        />
      </div>

      <div>
        <label className="block text-xs font-medium uppercase tracking-[0.18em] text-white/55">
          Team size
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {teamSizes.map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => update("teamSize", t)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                form.teamSize === t
                  ? "border-brand-primary bg-brand-primary/15 text-white"
                  : "border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.06]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium uppercase tracking-[0.18em] text-white/55"
        >
          What would you like to optimize?
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell us about your goals, AI engines that matter most, top competitors…"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-sm text-white placeholder:text-white/35 focus:border-brand-primary/50 focus:outline-none"
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center">
        Book my demo <ArrowRight className="h-4 w-4" />
      </button>

      <p className="text-center text-[11px] text-white/45">
        By submitting, you agree to our privacy policy. No spam, ever.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-medium uppercase tracking-[0.18em] text-white/55"
      >
        {label} {required && <span className="text-brand-secondary">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand-primary/50 focus:outline-none"
      />
    </div>
  );
}
