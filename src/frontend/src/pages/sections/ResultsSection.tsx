import { Star, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const STATS = [
  {
    value: "₹12Cr+",
    label: "Revenue Generated",
    delta: "+340% YoY avg",
    gradient: "teal",
  },
  {
    value: "4.8x",
    label: "Average ROAS",
    delta: "Across all paid campaigns",
    gradient: "blue",
  },
  {
    value: "200+",
    label: "Systems Deployed",
    delta: "Since 2022",
    gradient: "teal",
  },
  {
    value: "68%",
    label: "Avg. Conversion Lift",
    delta: "vs. pre-TITORA baseline",
    gradient: "blue",
  },
];

const TESTIMONIALS = [
  {
    stars: 5,
    quote:
      "TITORA didn't just run our ads. They rebuilt our entire acquisition system. We went from ₹3L/month revenue to ₹28L in 90 days.",
    name: "Arjun S.",
    role: "Founder @ D2C Brand",
  },
  {
    stars: 5,
    quote:
      "We were burning ₹80K/month on Meta with zero ROI. TITORA fixed our funnel in 3 weeks. 5.2x ROAS by week 6.",
    name: "Priya M.",
    role: "CEO @ EdTech Startup",
  },
  {
    stars: 5,
    quote:
      "I thought I needed a marketing team. I needed a system. TITORA built it. Now it runs without me.",
    name: "Rahul K.",
    role: "Agency Owner",
  },
];

export function ResultsSection() {
  return (
    <section
      id="results"
      className="py-28 bg-background relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 0%, oklch(0.66 0.2 165 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-display font-semibold tracking-widest uppercase text-primary mb-4">
            <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            Proven Results
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Numbers That{" "}
            <span className="text-gradient-teal">Speak for Themselves.</span>
          </h2>
          <p className="font-body text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Real outcomes from real clients. No inflated claims.
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.09 }}
              className="glass glass-hover glow-halo-teal rounded-2xl p-6 flex flex-col gap-3 group"
              data-ocid={`stat-card-${i}`}
            >
              {/* Big number */}
              <p
                className={`font-display font-bold text-4xl lg:text-5xl leading-none ${
                  stat.gradient === "teal"
                    ? "text-gradient-teal"
                    : "text-gradient-blue"
                }`}
              >
                {stat.value}
              </p>

              {/* Label */}
              <p className="font-body text-xs text-muted-foreground leading-snug flex-1">
                {stat.label}
              </p>

              {/* Delta badge */}
              <span
                className="inline-flex items-center gap-1 self-start text-xs font-display font-semibold px-2.5 py-1 rounded-full"
                style={{
                  background: "oklch(0.66 0.2 165 / 0.12)",
                  color: "oklch(0.72 0.18 165)",
                  border: "1px solid oklch(0.66 0.2 165 / 0.22)",
                }}
              >
                {stat.delta}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass rounded-2xl p-7 flex flex-col gap-5 group transition-smooth"
              style={{
                borderColor: "oklch(var(--border) / 0.2)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(0.66 0.2 165 / 0.35)";
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 0 28px oklch(0.66 0.2 165 / 0.12), 0 0 1px oklch(0.66 0.2 165 / 0.3) inset";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "oklch(var(--border) / 0.2)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
              data-ocid={`testimonial-card-${i}`}
            >
              {/* Stars */}
              <div
                className="flex gap-1"
                aria-label={`${t.stars} out of 5 stars`}
              >
                {["1", "2", "3", "4", "5"].map((s) => (
                  <Star
                    key={s}
                    className="w-4 h-4"
                    aria-hidden="true"
                    style={{
                      fill: "oklch(0.82 0.18 85)",
                      color: "oklch(0.82 0.18 85)",
                    }}
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                className="font-body text-sm leading-relaxed flex-1 italic"
                style={{ color: "oklch(0.78 0.01 260)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-3 pt-1 border-t"
                style={{ borderColor: "oklch(var(--border) / 0.12)" }}
              >
                {/* Avatar initials */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-display font-bold text-xs"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.66 0.2 165 / 0.3), oklch(0.52 0.24 255 / 0.3))",
                    border: "1px solid oklch(0.66 0.2 165 / 0.25)",
                    color: "oklch(0.78 0.18 165)",
                  }}
                  aria-hidden="true"
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-foreground truncate">
                    {t.name}
                  </p>
                  <p className="text-xs font-body text-muted-foreground truncate">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
