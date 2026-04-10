import { motion } from "motion/react";

const PAIN_CARDS = [
  {
    icon: "💸",
    title: "Burning Budget, Seeing Nothing",
    body: "You're spending on ads with no funnel to catch the traffic. Money in, nothing out. Every click without a system is pure waste.",
    delay: 0,
  },
  {
    icon: "📉",
    title: "No Conversion Infrastructure",
    body: "Visitors land. Nothing happens. No follow-up. No automation. No close. A landing page is not a revenue system.",
    delay: 0.1,
  },
  {
    icon: "🔄",
    title: "Stuck in Manual Chaos",
    body: "Your team is doing by hand what systems should handle automatically. Growth is capped by the hours in your day.",
    delay: 0.2,
  },
  {
    icon: "🎯",
    title: "Marketing Without a North Star",
    body: "Activity without strategy. Posting, boosting, hoping. Zero compounding effect. Random marketing is not a growth plan.",
    delay: 0.3,
  },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative py-28 overflow-hidden bg-background"
      aria-label="Problem Section"
    >
      {/* Subtle teal grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.66 0.2 165 / 0.03) 1px, transparent 1px), linear-gradient(90deg, oklch(0.66 0.2 165 / 0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="absolute inset-0 bg-card/20 pointer-events-none" />

      {/* Radial glow top center */}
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
          className="text-center text-xs font-body font-semibold tracking-widest uppercase text-primary mb-5"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          data-ocid="problem-label"
        >
          The Real Problem
        </motion.p>

        {/* Headline */}
        <motion.h2
          className="text-center font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight max-w-3xl mx-auto mb-5"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.05 }}
          data-ocid="problem-headline"
        >
          Most Businesses Don't Have a{" "}
          <span className="text-gradient-teal">Marketing Problem.</span>
          <br className="hidden sm:block" />
          They Have a Systems Problem.
        </motion.h2>

        {/* Sub-copy */}
        <motion.p
          className="text-center font-body text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-16 leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          data-ocid="problem-subcopy"
        >
          You're spending on ads. Posting content. Running campaigns. But
          nothing converts because there's no system connecting it all.
        </motion.p>

        {/* Pain cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          data-ocid="problem-cards-grid"
        >
          {PAIN_CARDS.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: card.delay }}
              whileHover={{ y: -4 }}
              className="group relative glass rounded-2xl p-7 pl-8 cursor-default overflow-hidden glass-hover"
              data-ocid={`problem-card-${card.title
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "")}`}
            >
              {/* Left border accent */}
              <div
                className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full transition-smooth"
                style={{
                  background:
                    "linear-gradient(to bottom, oklch(0.66 0.2 165 / 0.9), oklch(0.52 0.24 255 / 0.5))",
                  boxShadow:
                    "0 0 12px oklch(0.66 0.2 165 / 0.4), 0 0 24px oklch(0.52 0.24 255 / 0.2)",
                }}
              />

              {/* Hover glow bleed */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl transition-smooth"
                style={{
                  background:
                    "radial-gradient(ellipse at 0% 50%, oklch(0.66 0.2 165 / 0.07) 0%, transparent 60%)",
                }}
              />

              {/* Icon */}
              <span
                className="text-3xl mb-4 block select-none leading-none"
                role="img"
                aria-label={card.title}
              >
                {card.icon}
              </span>

              {/* Title */}
              <h3 className="font-display font-bold text-lg text-foreground mb-2 leading-snug">
                {card.title}
              </h3>

              {/* Body */}
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom accent line */}
        <motion.div
          className="flex items-center justify-center gap-2 mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          data-ocid="problem-footer-accent"
        >
          <p className="font-body text-sm text-muted-foreground/70 text-center">
            If this sounds familiar,{" "}
            <span className="text-primary font-semibold">TITORA</span> was built
            for you.
          </p>
          <span
            className="text-primary text-base leading-none select-none"
            aria-hidden="true"
          >
            →
          </span>
        </motion.div>
      </div>
    </section>
  );
}
