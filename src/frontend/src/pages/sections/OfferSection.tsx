import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "motion/react";

const scrollTo = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
};

const checklistItems = [
  "Full funnel architecture + build",
  "Paid ads setup (Meta + Google)",
  "CRM & automation workflows",
  "Lead gen campaigns (outbound + inbound)",
  "Content strategy + 30-day execution plan",
  "Conversion tracking & analytics dashboard",
  "Weekly performance reports",
  "Dedicated growth strategist",
];

export function OfferSection() {
  return (
    <section
      id="offer"
      className="py-28 bg-background relative overflow-hidden"
    >
      {/* Ambient glow backdrops */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, oklch(0.66 0.2 165 / 0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, oklch(0.52 0.24 255 / 0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div
        className="bg-grid absolute inset-0 pointer-events-none opacity-40"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="inline-block text-xs font-display font-semibold tracking-widest uppercase text-primary mb-4">
            The Engagement
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground leading-tight mb-4 max-w-2xl">
            Done-for-You{" "}
            <span className="text-gradient-teal">Revenue System</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-xl leading-relaxed">
            Everything you need to go from scattered marketing to a revenue
            machine — built, integrated, and live.
          </p>
        </motion.div>

        {/* 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT — Checklist */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display font-bold text-2xl text-foreground mb-8">
              What You Get:
            </h3>
            <ul className="space-y-5">
              {checklistItems.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-start gap-4"
                >
                  <span
                    className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{
                      background: "oklch(0.66 0.2 165 / 0.15)",
                      border: "1px solid oklch(0.66 0.2 165 / 0.4)",
                    }}
                    aria-hidden="true"
                  >
                    <Check className="w-3 h-3 text-primary" strokeWidth={2.5} />
                  </span>
                  <span className="font-body text-foreground leading-snug">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT — Pricing card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div
              className="rounded-3xl p-8 md:p-10 relative overflow-hidden"
              style={{
                background: "oklch(0.19 0.015 255 / 0.9)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid oklch(0.66 0.2 165 / 0.4)",
                boxShadow:
                  "0 0 50px oklch(0.66 0.2 165 / 0.22), 0 0 100px oklch(0.66 0.2 165 / 0.08), inset 0 1px 0 oklch(0.66 0.2 165 / 0.1)",
              }}
              data-ocid="offer-pricing-card"
            >
              {/* Card top glow line */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.7), transparent)",
                }}
                aria-hidden="true"
              />

              {/* Package label */}
              <div className="mb-6">
                <span
                  className="inline-block text-xs font-display font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{
                    background: "oklch(0.66 0.2 165 / 0.15)",
                    border: "1px solid oklch(0.66 0.2 165 / 0.3)",
                    color: "oklch(0.66 0.2 165)",
                  }}
                >
                  Growth System Package
                </span>
              </div>

              {/* Pricing */}
              <div className="mb-2">
                <span className="font-display font-bold text-4xl md:text-5xl text-foreground leading-none">
                  Starting ₹75,000
                </span>
                <span className="font-display font-semibold text-xl text-primary ml-1">
                  /mo
                </span>
              </div>
              <p className="text-muted-foreground font-body text-sm mb-8">
                One-time setup + monthly management
              </p>

              {/* Divider */}
              <div
                className="mb-8 h-px"
                style={{ background: "oklch(0.66 0.2 165 / 0.15)" }}
                aria-hidden="true"
              />

              {/* ROI statement */}
              <p className="font-body text-muted-foreground text-base leading-relaxed mb-8">
                Most clients recover investment within{" "}
                <span className="text-foreground font-semibold">45 days</span>{" "}
                through the lead gen and conversion systems alone.
              </p>

              {/* CTA Button */}
              <Button
                onClick={() => scrollTo("#contact")}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-bold text-base h-auto py-4 rounded-2xl glow-teal transition-smooth"
                data-ocid="offer-apply-now"
              >
                Apply for Growth Plan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>

              {/* Bottom note */}
              <p className="mt-5 text-center font-body text-xs text-muted-foreground/70 leading-relaxed">
                Only{" "}
                <span className="text-muted-foreground font-semibold">
                  8–12 clients
                </span>{" "}
                accepted per quarter.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
