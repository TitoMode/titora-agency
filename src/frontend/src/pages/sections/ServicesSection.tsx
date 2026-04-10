import { BarChart3, Mic, Target, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";
import type React from "react";

const SYSTEMS = [
  {
    badge: "Traffic → Pipeline",
    icon: Target,
    title: "Lead Generation Engine",
    description:
      "Multi-channel lead capture using paid media, organic content, and outbound sequencing.",
    result: "300–1,000+ qualified leads/month, on autopilot.",
    color: "teal" as const,
  },
  {
    badge: "Clicks → Clients",
    icon: TrendingUp,
    title: "Funnel & Conversion System",
    description:
      "High-converting landing pages, VSL funnels, and offer optimization engineered for your ICP.",
    result: "2–5x improvement in lead-to-close rate.",
    color: "blue" as const,
  },
  {
    badge: "Manual → Automatic",
    icon: Zap,
    title: "Automation & CRM System",
    description:
      "Full CRM setup, pipeline automation, follow-up sequences, and lead scoring — so no deal slips through.",
    result: "80% reduction in manual follow-up. Zero leads lost.",
    color: "teal" as const,
  },
  {
    badge: "Content → Trust",
    icon: Mic,
    title: "Content & Authority Engine",
    description:
      "Strategic content infrastructure that builds brand authority, drives SEO, and warms your audience 24/7.",
    result: "Inbound leads that close 3x faster.",
    color: "blue" as const,
  },
  {
    badge: "Spend → Scale",
    icon: BarChart3,
    title: "Paid Ads Scaling System",
    description:
      "Performance campaigns across Meta and Google, optimized for ROAS and scaled to revenue targets.",
    result: "4–8x ROAS on optimized spend.",
    color: "teal" as const,
  },
];

export function ServicesSection() {
  return (
    <section
      id="systems"
      className="py-28 bg-background bg-grid relative overflow-hidden"
    >
      {/* Ambient glow blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.66 0.2 165 / 0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-xs font-display font-semibold tracking-widest uppercase text-primary mb-4">
            Revenue Systems
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Everything You Need to{" "}
            <span className="text-gradient-teal">Dominate Your Market</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-body text-base leading-relaxed">
            Five battle-tested systems. One goal: revenue.
          </p>
        </motion.div>

        {/* Systems Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {SYSTEMS.map((system, i) => {
            const Icon = system.icon;
            const isTeal = system.color === "teal";
            const isLastOdd =
              i === SYSTEMS.length - 1 && SYSTEMS.length % 2 !== 0;

            return (
              <motion.div
                key={system.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`glass rounded-2xl p-8 group relative overflow-hidden cursor-default transition-smooth hover:-translate-y-1 ${
                  isLastOdd
                    ? "sm:col-span-2 sm:max-w-lg sm:mx-auto sm:w-full"
                    : ""
                }`}
                style={
                  {
                    "--glow-hover": isTeal
                      ? "oklch(0.66 0.2 165 / 0.25)"
                      : "oklch(0.52 0.24 255 / 0.25)",
                  } as React.CSSProperties
                }
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.boxShadow = `0 0 0 1px ${isTeal ? "oklch(0.66 0.2 165 / 0.4)" : "oklch(0.52 0.24 255 / 0.4)"}, 0 8px 40px ${isTeal ? "oklch(0.66 0.2 165 / 0.15)" : "oklch(0.52 0.24 255 / 0.15)"}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "";
                }}
                data-ocid={`system-card-${system.title
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/[^a-z0-9-]/g, "")}`}
              >
                {/* Corner glow on hover */}
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-smooth"
                  style={{
                    background: isTeal
                      ? "radial-gradient(ellipse, oklch(0.66 0.2 165 / 0.12) 0%, transparent 70%)"
                      : "radial-gradient(ellipse, oklch(0.52 0.24 255 / 0.12) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                {/* Top row: icon + badge pill */}
                <div className="flex items-start justify-between mb-5">
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isTeal
                        ? "bg-primary/10 text-primary"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>

                  {/* Badge pill */}
                  <span
                    className={`inline-block text-[10px] font-display font-bold tracking-wider uppercase px-3 py-1 rounded-full ${
                      isTeal
                        ? "text-primary bg-primary/10 border border-primary/20"
                        : "text-accent bg-accent/10 border border-accent/20"
                    }`}
                  >
                    {system.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-foreground mb-3 leading-snug">
                  {system.title}
                </h3>

                {/* Description */}
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
                  {system.description}
                </p>

                {/* Result line */}
                <div
                  className={`flex items-start gap-2 text-sm font-display font-semibold ${
                    isTeal ? "text-primary" : "text-accent"
                  }`}
                >
                  <span className="opacity-50 font-body font-normal text-muted-foreground shrink-0">
                    Result:
                  </span>
                  <span>{system.result}</span>
                </div>

                {/* Bottom border accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-smooth"
                  style={{
                    background: isTeal
                      ? "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.6), transparent)"
                      : "linear-gradient(90deg, transparent, oklch(0.52 0.24 255 / 0.6), transparent)",
                  }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button
            type="button"
            className="inline-flex items-center gap-2 text-primary font-display font-semibold text-sm tracking-wide hover:gap-3 transition-smooth group bg-transparent border-none cursor-pointer"
            data-ocid="systems-cta-link"
            onClick={() => {
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            → Talk to us about building your system
          </button>
        </motion.div>
      </div>
    </section>
  );
}
