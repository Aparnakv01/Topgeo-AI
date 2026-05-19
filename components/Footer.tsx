import Link from "next/link";
import { Github, Linkedin, Twitter, Youtube } from "lucide-react";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Solutions", href: "/solutions" },
      { label: "Pricing", href: "/pricing" },
      { label: "Changelog", href: "/resources" },
      { label: "Dashboard", href: "/contact" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/solutions" },
      { label: "Customers", href: "/resources" },
      { label: "Careers", href: "/contact" },
      { label: "Contact", href: "/contact" },
      { label: "Press", href: "/resources" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/resources" },
      { label: "GEO Guide", href: "/resources" },
      { label: "Case studies", href: "/resources" },
      { label: "AI SEO reports", href: "/resources" },
      { label: "API docs", href: "/resources" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/contact" },
      { label: "Terms", href: "/contact" },
      { label: "Security", href: "/contact" },
      { label: "DPA", href: "/contact" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/5 bg-[#080C1A]">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-white/60">
            The Generative Engine Optimization platform for ChatGPT, Gemini,
            Perplexity, Claude and every AI answer engine in between.
          </p>
          <div className="mt-6">
            <Newsletter />
          </div>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: Twitter, href: site.social.twitter, label: "Twitter" },
              { icon: Linkedin, href: site.social.linkedin, label: "LinkedIn" },
              { icon: Github, href: site.social.github, label: "GitHub" },
              { icon: Youtube, href: site.social.youtube, label: "YouTube" }
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-white/25 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} TopGEO.ai — All rights reserved.</p>
          <p>{site.contact.address}</p>
        </div>
      </div>
    </footer>
  );
}
