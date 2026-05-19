import type { Metadata } from "next";
import { Fragment } from "react";
import { Check, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import PricingCards from "@/components/PricingCards";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Pricing — Plans for every AI search ambition",
  description:
    "Starter, Growth and Enterprise plans for TopGEO.ai. Track AI visibility, citations and rankings across every major LLM."
};

const comparison = [
  {
    section: "Tracking",
    rows: [
      { feat: "AI engines monitored", starter: "3", growth: "All 8", ent: "All + custom" },
      { feat: "Tracked prompts", starter: "100", growth: "1,000", ent: "Unlimited" },
      { feat: "Refresh frequency", starter: "Daily", growth: "Hourly", ent: "Real-time" },
      { feat: "Languages", starter: "1", growth: "10", ent: "Unlimited" }
    ]
  },
  {
    section: "Insights",
    rows: [
      { feat: "GEO score & analytics", starter: true, growth: true, ent: true },
      { feat: "Competitor monitoring", starter: false, growth: "10", ent: "Unlimited" },
      { feat: "Citation graph", starter: false, growth: true, ent: true },
      { feat: "AI optimization briefs", starter: false, growth: true, ent: true }
    ]
  },
  {
    section: "Collaboration",
    rows: [
      { feat: "Team seats", starter: "1", growth: "10", ent: "Unlimited" },
      { feat: "Slack & email alerts", starter: false, growth: true, ent: true },
      { feat: "Workspaces", starter: "1", growth: "3", ent: "Unlimited" },
      { feat: "Roles & permissions", starter: false, growth: true, ent: true }
    ]
  },
  {
    section: "Security & support",
    rows: [
      { feat: "SAML SSO", starter: false, growth: false, ent: true },
      { feat: "SCIM provisioning", starter: false, growth: false, ent: true },
      { feat: "Audit logs", starter: false, growth: false, ent: true },
      { feat: "DPA + custom SLA", starter: false, growth: false, ent: true },
      { feat: "Support", starter: "Email", growth: "Priority chat", ent: "Dedicated CSM" }
    ]
  }
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) {
    return <Check className="mx-auto h-4 w-4 text-brand-secondary" />;
  }
  if (v === false) {
    return <X className="mx-auto h-4 w-4 text-white/25" />;
  }
  return <span className="text-sm text-white/80">{v}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Simple, transparent <span className="text-gradient">pricing</span>
          </>
        }
        description="Pick a plan that scales with your AI search ambitions. Switch or cancel anytime. 14-day free trial on all plans."
      />

      <section className="section-pad">
        <div className="container-x">
          <PricingCards />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <SectionHeader
            eyebrow="Compare plans"
            title="Every feature, side by side"
          />
          <Reveal>
            <div className="mt-12 overflow-hidden rounded-3xl border border-white/10">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/[0.03]">
                    <th className="w-2/5 px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-white/55">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-white/80">
                      Starter
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-white">
                      Growth
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-white/80">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((sec) => (
                    <Fragment key={sec.section}>
                      <tr>
                        <td
                          colSpan={4}
                          className="border-t border-white/10 bg-white/[0.02] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55"
                        >
                          {sec.section}
                        </td>
                      </tr>
                      {sec.rows.map((row) => (
                        <tr
                          key={row.feat}
                          className="border-t border-white/5 hover:bg-white/[0.02]"
                        >
                          <td className="px-6 py-3 text-sm text-white/80">
                            {row.feat}
                          </td>
                          <td className="px-6 py-3 text-center">
                            <Cell v={row.starter} />
                          </td>
                          <td className="px-6 py-3 text-center">
                            <Cell v={row.growth} />
                          </td>
                          <td className="px-6 py-3 text-center">
                            <Cell v={row.ent} />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQ />
      <CTABanner />
    </>
  );
}
