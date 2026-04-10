import { motion } from "motion/react";

const STEPS = [
  {
    number: "01",
    label: "AUDIT",
    title: "Audit",
    body: "We dissect your current funnel, ad accounts, and conversion flow. We find exactly where revenue is leaking.",
  },
  {
    number: "02",
    label: "STRATEGY",
    title: "Strategy",
    body: "We map your full-stack growth system — traffic sources, funnel architecture, automation flows, and KPIs.",
  },
  {
    number: "03",
    label: "BUILD",
    title: "Build",
    body: "We deploy. Every system is built to spec — tested, optimized, and ready to run from day one.",
  },
  {
    number: "04",
    label: "SCALE",
    title: "Scale",
    body: "We push the systems harder. More spend, more reach, more revenue. Without adding headcount.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-32 bg-background relative overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 bg-grid opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      {/* Ambient glow center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.66 0.2 165 / 0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-block text-xs font-display font-bold tracking-[0.25em] uppercase text-primary mb-5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
            How We Work
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mt-4 mb-5 leading-tight">
            From Zero to Scaled{" "}
            <span className="text-gradient-teal">in 4 Steps.</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            No guesswork. No vague strategies. A defined system from day one.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop connector line */}
          <motion.div
            className="hidden lg:block absolute top-[3.25rem] left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.5) 20%, oklch(0.52 0.24 255 / 0.5) 80%, transparent)",
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.13 }}
                data-ocid={`process-step-${step.number}`}
                className="relative flex flex-col items-center lg:items-start text-center lg:text-left group"
              >
                {/* Step number badge */}
                <div className="relative z-10 mb-6">
                  <div className="w-[52px] h-[52px] rounded-full glass border border-primary/30 glow-teal flex items-center justify-center transition-smooth group-hover:border-primary/60">
                    <span className="font-display font-bold text-sm text-primary tracking-wider">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Card */}
                <div className="relative glass border border-border/30 rounded-2xl p-6 w-full transition-smooth group-hover:border-primary/25 group-hover:shadow-lg overflow-hidden">
                  {/* Ghost number behind card */}
                  <span
                    className="absolute -top-3 -right-1 font-display font-bold text-8xl leading-none select-none pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.66 0.2 165 / 0.08), oklch(0.52 0.24 255 / 0.04))",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  {/* Step label */}
                  <span className="inline-block font-display font-bold text-[10px] tracking-[0.2em] uppercase text-primary mb-3 opacity-80">
                    {step.label}
                  </span>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl text-foreground mb-3 leading-snug">
                    {step.title}
                  </h3>

                  {/* Body */}
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom badge */}
        <motion.div
          className="flex justify-center mt-14"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass border border-primary/20 text-sm font-body text-foreground">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{
                background: "oklch(0.66 0.2 165)",
                boxShadow: "0 0 8px oklch(0.66 0.2 165 / 0.7)",
              }}
              aria-hidden="true"
            />
            <span className="text-muted-foreground">Typical setup time:</span>
            <span className="font-display font-semibold text-foreground">
              2–4 weeks to first results
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
