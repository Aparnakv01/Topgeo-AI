export type Plan = {
  name: string;
  tagline: string;
  monthly: number | "custom";
  annual: number | "custom";
  cta: string;
  href: string;
  featured?: boolean;
  features: string[];
  badge?: string;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For founders & small teams getting started with GEO.",
    monthly: 49,
    annual: 39,
    cta: "Start free trial",
    href: "/contact",
    features: [
      "1 brand · 1 domain",
      "3 AI engines monitored",
      "Daily mention tracking",
      "GEO score & basic analytics",
      "Up to 100 tracked prompts",
      "Email support"
    ]
  },
  {
    name: "Growth",
    tagline: "Most popular — for SaaS, agencies and scaling brands.",
    monthly: 199,
    annual: 169,
    cta: "Start free trial",
    href: "/contact",
    featured: true,
    badge: "Most popular",
    features: [
      "3 brands · unlimited domains",
      "All 8 AI engines monitored",
      "Hourly mention tracking",
      "Competitor monitoring (10)",
      "1,000 tracked prompts",
      "AI optimization briefs",
      "Citation graph & alerts",
      "Slack + Email alerts",
      "Priority chat support"
    ]
  },
  {
    name: "Enterprise",
    tagline: "Custom plans for global brands and digital teams.",
    monthly: "custom",
    annual: "custom",
    cta: "Talk to sales",
    href: "/contact",
    features: [
      "Unlimited brands & domains",
      "All AI engines + custom LLMs",
      "Real-time tracking",
      "Unlimited competitors",
      "Unlimited prompts",
      "SAML SSO, SCIM, audit logs",
      "API & data warehouse export",
      "Dedicated CSM & onboarding",
      "Custom SLA & DPA"
    ]
  }
];
