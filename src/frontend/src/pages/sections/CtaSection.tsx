import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function CtaSection() {
  return (
    <section
      id="cta"
      className="py-32 md:py-40 bg-background relative overflow-hidden"
    >
      {/* Deep spotlight backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 80%, oklch(0.66 0.2 165 / 0.14) 0%, oklch(0.52 0.24 255 / 0.07) 40%, transparent 70%)",
        }}
      />
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 bg-grid opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-3xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer glow ring */}
          <div
            className="relative rounded-3xl p-px"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.66 0.2 165 / 0.6), oklch(0.52 0.24 255 / 0.4), oklch(0.66 0.2 165 / 0.2))",
              boxShadow:
                "0 0 80px oklch(0.66 0.2 165 / 0.25), 0 0 160px oklch(0.66 0.2 165 / 0.12), 0 0 240px oklch(0.52 0.24 255 / 0.08)",
            }}
          >
            <div
              className="rounded-3xl px-10 py-16 md:px-16 md:py-20"
              style={{
                background:
                  "linear-gradient(160deg, oklch(0.16 0.015 255 / 0.98) 0%, oklch(0.13 0.008 255 / 0.99) 100%)",
                backdropFilter: "blur(24px)",
              }}
            >
              {/* Section label */}
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-block text-xs font-display font-semibold tracking-[0.2em] uppercase text-primary mb-6 px-4 py-1.5 rounded-full border border-primary/25 bg-primary/8"
                data-ocid="cta-label"
              >
                Ready to Scale?
              </motion.span>

              {/* Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 leading-tight tracking-tight"
              >
                Stop Guessing.{" "}
                <span className="text-gradient-teal">Start Scaling.</span>
              </motion.h2>

              {/* Sub-copy */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.26 }}
                className="font-body text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
              >
                Every day without a system is a day your competitor is pulling
                ahead. Let's fix that.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.34 }}
                className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
              >
                <Button
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base md:text-lg px-10 py-5 h-auto rounded-2xl transition-smooth"
                  style={{
                    boxShadow:
                      "0 0 28px oklch(0.66 0.2 165 / 0.5), 0 0 56px oklch(0.66 0.2 165 / 0.2)",
                  }}
                  onClick={() => {
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid="cta-apply-now"
                >
                  Apply for Growth Plan
                  <ArrowRight className="ml-2.5 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-border/40 hover:border-primary/40 text-muted-foreground hover:text-foreground font-display font-semibold px-10 py-5 h-auto rounded-2xl transition-smooth"
                  style={{ background: "oklch(0.19 0.015 255 / 0.6)" }}
                  onClick={() => {
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid="cta-strategy-call"
                >
                  Book Strategy Call
                </Button>
              </motion.div>

              {/* Trust signals */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center items-center"
              >
                <span
                  className="flex items-center gap-2 text-sm font-body text-muted-foreground px-4 py-2 rounded-full border border-border/30 bg-card/30"
                  data-ocid="cta-trust-commitment"
                >
                  <span aria-hidden="true">🔒</span>
                  No commitment required
                </span>
                <span
                  className="flex items-center gap-2 text-sm font-body text-muted-foreground px-4 py-2 rounded-full border border-border/30 bg-card/30"
                  data-ocid="cta-trust-response"
                >
                  <span aria-hidden="true">⚡</span>
                  Response within 24 hours
                </span>
                <span
                  className="flex items-center gap-2 text-sm font-body text-muted-foreground px-4 py-2 rounded-full border border-border/30 bg-card/30"
                  data-ocid="cta-trust-spots"
                >
                  <span aria-hidden="true">🎯</span>
                  Limited spots available
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
