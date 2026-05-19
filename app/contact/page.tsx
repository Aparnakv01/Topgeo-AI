import type { Metadata } from "next";
import {
  Calendar,
  Mail,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import PageHeader from "@/components/PageHeader";
import GlassCard from "@/components/GlassCard";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Book a TopGEO demo",
  description:
    "Talk to the TopGEO team. Book a personalized demo, request enterprise pricing, or ask about Generative Engine Optimization."
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s get your brand{" "}
            <span className="text-gradient">found in AI search</span>
          </>
        }
        description="Book a personalized 25-minute demo and we'll show you exactly how your brand performs across every AI engine — and what to ship first."
      />

      <section className="section-pad">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <GlassCard className="space-y-1" hover={false}>
                <Calendar className="h-5 w-5 text-brand-secondary" />
                <h3 className="mt-3 text-lg font-semibold text-white">
                  Book a demo
                </h3>
                <p className="text-sm text-white/65">
                  Live walkthrough tailored to your industry, brand and
                  competitors. 25 minutes.
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.05}>
              <GlassCard hover={false}>
                <Mail className="h-5 w-5 text-brand-secondary" />
                <h3 className="mt-3 text-lg font-semibold text-white">Email</h3>
                <p className="text-sm text-white/65">
                  General:{" "}
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-white hover:underline"
                  >
                    {site.contact.email}
                  </a>
                </p>
                <p className="text-sm text-white/65">
                  Sales:{" "}
                  <a
                    href={`mailto:${site.contact.sales}`}
                    className="text-white hover:underline"
                  >
                    {site.contact.sales}
                  </a>
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.1}>
              <GlassCard hover={false}>
                <MapPin className="h-5 w-5 text-brand-secondary" />
                <h3 className="mt-3 text-lg font-semibold text-white">Offices</h3>
                <p className="text-sm text-white/65">{site.contact.address}</p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.15}>
              <GlassCard hover={false}>
                <ShieldCheck className="h-5 w-5 text-brand-secondary" />
                <h3 className="mt-3 text-lg font-semibold text-white">
                  Enterprise & security
                </h3>
                <p className="text-sm text-white/65">
                  SOC 2 Type II · GDPR · SSO + SCIM · DPA available on request.
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.2}>
              <GlassCard hover={false}>
                <MessageSquare className="h-5 w-5 text-brand-secondary" />
                <h3 className="mt-3 text-lg font-semibold text-white">
                  Live chat
                </h3>
                <p className="text-sm text-white/65">
                  Average reply under 30 minutes — Mon to Fri, 8am–8pm GMT.
                </p>
              </GlassCard>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <GlassCard hover={false} className="p-8">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-brand-secondary" />
                  <span className="text-xs uppercase tracking-[0.18em] text-white/55">
                    Book a personalized demo
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                  Tell us about your brand
                </h2>
                <p className="mt-2 text-sm text-white/65">
                  We&apos;ll prep a custom analysis of your AI visibility before
                  the call.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
