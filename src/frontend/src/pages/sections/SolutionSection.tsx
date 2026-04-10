import { motion } from "motion/react";

const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Systems, Not Services",
    body: "Everything we build runs without you. Leads come in. Deals close. Revenue compounds. You scale.",
  },
  {
    number: "02",
    title: "Engineered for Compounding",
    body: "Each system we deploy builds on the last. Your growth curve steepens over time, not flattens.",
  },
  {
    number: "03",
    title: "Wired to Your Revenue Goal",
    body: "We don't hand you a strategy deck. We wire your entire digital infrastructure to one number: revenue.",
  },
];

export function SolutionSection() {
  return (
    <section
      id="solution"
      className="relative py-24 md:py-32 bg-background overflow-hidden"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Ambient glow top-center */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.66 0.2 165 / 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="relative container mx-auto px-6 max-w-6xl">
        {/* Section label */}
        <motion.p
          className="text-center text-xs font-body tracking-[0.2em] uppercase text-primary mb-6"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          The TITORA Way
        </motion.p>

        {/* Main headline */}
        <motion.h2
          className="text-center font-display font-bold text-3xl md:text-5xl lg:text-[3.25rem] leading-tight text-foreground max-w-3xl mx-auto mb-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          We Don't Offer Services.{" "}
          <span className="text-gradient-teal">We Build Revenue Systems.</span>
        </motion.h2>

        {/* Sub-copy */}
        <motion.p
          className="text-center font-body text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-16 leading-relaxed"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          TITORA engineers end-to-end growth infrastructure. Every piece —
          traffic, funnel, automation, content — is designed to work together as
          one compounding system.
        </motion.p>

        {/* Differentiator blocks */}
        <div className="space-y-0 mb-20">
          {DIFFERENTIATORS.map((item, i) => (
            <motion.div
              key={item.number}
              data-ocid={`solution-block-${item.number}`}
              className="relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 py-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
            >
              {/* Divider above (not first) */}
              {i > 0 && (
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.2) 20%, oklch(0.66 0.2 165 / 0.2) 80%, transparent)",
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Faded background number */}
              <span
                className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 font-display font-bold text-[8rem] leading-none select-none pointer-events-none"
                style={{ color: "oklch(0.66 0.2 165 / 0.05)" }}
                aria-hidden="true"
              >
                {item.number}
              </span>

              {/* Foreground number */}
              <span className="font-display font-bold text-5xl md:text-6xl text-gradient-teal leading-none shrink-0 w-20">
                {item.number}
              </span>

              <div className="flex flex-col gap-2 flex-1 relative">
                <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground leading-snug">
                  {item.title}
                </h3>
                <p className="font-body text-base text-muted-foreground leading-relaxed max-w-2xl">
                  {item.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Manifesto statement */}
        <motion.div
          className="relative flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Decorative separator */}
          <div className="flex items-center gap-4 w-full max-w-md">
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.3))",
              }}
            />
            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-60" />
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.66 0.2 165 / 0.3), transparent)",
              }}
            />
          </div>

          <p
            className="text-center font-display font-bold text-2xl md:text-3xl lg:text-4xl max-w-3xl leading-tight text-gradient-teal px-4"
            data-ocid="solution-manifesto"
          >
            "TITORA is not an agency. It's the engine behind your brand."
          </p>

          <div className="flex items-center gap-4 w-full max-w-md">
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.3))",
              }}
            />
            <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-60" />
            <div
              className="flex-1 h-px"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.66 0.2 165 / 0.3), transparent)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
