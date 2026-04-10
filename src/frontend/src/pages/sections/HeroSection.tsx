import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart2, TrendingUp, Users, Zap } from "lucide-react";
import { motion } from "motion/react";

const scrollTo = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
};

const STATS = [
  { value: "₹12Cr+", label: "Revenue Generated" },
  { value: "4.8x", label: "Average ROAS" },
  { value: "200+", label: "Systems Deployed" },
];

const METRIC_CARDS = [
  { icon: TrendingUp, label: "Revenue", value: "₹28.4L", delta: "+127%" },
  { icon: Users, label: "Leads", value: "1,240", delta: "+89%" },
  { icon: Zap, label: "Conv. Rate", value: "14.2%", delta: "+4.1pp" },
  { icon: BarChart2, label: "CPL", value: "₹312", delta: "-38%" },
];

const BARS = [
  { h: 28, id: "jan" },
  { h: 45, id: "feb" },
  { h: 36, id: "mar" },
  { h: 60, id: "apr" },
  { h: 42, id: "may" },
  { h: 72, id: "jun" },
  { h: 55, id: "jul" },
  { h: 80, id: "aug" },
  { h: 63, id: "sep" },
  { h: 90, id: "oct" },
  { h: 74, id: "nov" },
  { h: 95, id: "dec" },
];

function DashboardPreview() {
  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: "oklch(0.17 0.018 255 / 0.95)",
        backdropFilter: "blur(16px)",
        border: "1px solid oklch(0.66 0.2 165 / 0.25)",
        boxShadow:
          "0 0 0 1px oklch(0.66 0.2 165 / 0.1), 0 0 60px oklch(0.66 0.2 165 / 0.22), 0 0 120px oklch(0.52 0.24 255 / 0.1), 0 24px 48px oklch(0.1 0 0 / 0.6)",
      }}
    >
      {/* Teal glow ring top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.66 0.2 165 / 0.7), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Dashboard header bar */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: "oklch(0.25 0.015 255 / 0.5)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-display font-semibold text-foreground/70 tracking-widest uppercase">
            TITORA Growth OS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-[9px] font-display font-semibold px-2 py-0.5 rounded-full"
            style={{
              background: "oklch(0.66 0.2 165 / 0.12)",
              color: "oklch(0.66 0.2 165)",
              border: "1px solid oklch(0.66 0.2 165 / 0.25)",
            }}
          >
            ● LIVE
          </span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-destructive/70" />
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "oklch(0.72 0.15 85 / 0.8)" }}
            />
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "oklch(0.66 0.2 165 / 0.8)" }}
            />
          </div>
        </div>
      </div>

      {/* Metric cards row */}
      <div
        className="grid grid-cols-4 gap-0 border-b"
        style={{ borderColor: "oklch(0.25 0.015 255 / 0.5)" }}
      >
        {METRIC_CARDS.map((card) => (
          <div
            key={card.label}
            className="flex flex-col gap-1 px-3 py-3 border-r last:border-r-0"
            style={{ borderColor: "oklch(0.25 0.015 255 / 0.5)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-body text-muted-foreground uppercase tracking-wider">
                {card.label}
              </span>
              <card.icon className="w-2.5 h-2.5 text-primary/60" />
            </div>
            <span className="text-sm font-display font-bold text-foreground">
              {card.value}
            </span>
            <span
              className="text-[9px] font-body font-semibold"
              style={{ color: "oklch(0.66 0.2 165)" }}
            >
              {card.delta} this mo.
            </span>
          </div>
        ))}
      </div>

      {/* Chart area */}
      <div className="px-4 pt-3 pb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-display font-semibold text-muted-foreground uppercase tracking-wider">
            Revenue Pipeline — Last 12 Months
          </span>
        </div>
        {/* Bars */}
        <div className="flex items-end gap-1 h-20">
          {BARS.map((bar, i) => (
            <motion.div
              key={bar.id}
              className="flex-1 rounded-sm"
              style={{
                height: `${bar.h}%`,
                background:
                  i === BARS.length - 1
                    ? "linear-gradient(to top, oklch(0.66 0.2 165), oklch(0.72 0.18 195))"
                    : i >= BARS.length - 3
                      ? "oklch(0.66 0.2 165 / 0.45)"
                      : "oklch(0.52 0.24 255 / 0.25)",
              }}
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.8 + i * 0.04,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
        {/* X-axis labels */}
        <div className="flex justify-between mt-1.5">
          {[
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ].map((m) => (
            <span
              key={m}
              className="text-[7px] text-muted-foreground/50 font-body"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid pt-16"
    >
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.66 0.2 165 / 0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 60%, oklch(0.52 0.24 255 / 0.06) 0%, transparent 55%)",
        }}
        aria-hidden="true"
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.66 0.2 165 / 0.07) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/6 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.52 0.24 255 / 0.05) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 max-w-6xl relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div className="flex flex-col gap-8">
            {/* Pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-display font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Full-Stack Revenue Systems
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              <span className="text-foreground block">Revenue</span>
              <span className="text-gradient-teal block">Systems.</span>
              <span className="text-foreground block">Built to Scale.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg font-body text-muted-foreground max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
            >
              TITORA engineers full-stack growth infrastructure — from cold
              traffic to closed deal. No guesswork. No retainers. Just results.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <Button
                onClick={() => scrollTo("#contact")}
                className="font-display font-semibold px-7 py-3 h-auto transition-smooth relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.66 0.2 165), oklch(0.58 0.22 200))",
                  color: "oklch(0.14 0 0)",
                  boxShadow:
                    "0 0 28px oklch(0.66 0.2 165 / 0.4), 0 4px 14px oklch(0.66 0.2 165 / 0.25)",
                }}
                data-ocid="hero-cta-primary"
              >
                Book Strategy Call
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollTo("#systems")}
                className="border-border/40 hover:border-primary/40 text-muted-foreground hover:text-foreground font-display font-semibold px-7 py-3 h-auto transition-smooth"
                style={{ background: "oklch(0.19 0.015 255 / 0.6)" }}
                data-ocid="hero-cta-secondary"
              >
                View Systems
              </Button>
            </motion.div>

            {/* Micro-stats */}
            <motion.div
              className="flex flex-wrap gap-8 pt-2 border-t border-border/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5 pt-4">
                  <span className="font-display font-bold text-2xl text-gradient-teal">
                    {stat.value}
                  </span>
                  <span className="text-xs font-body text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — dashboard mock */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.94, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Outer teal glow ring */}
            <div
              className="absolute -inset-3 rounded-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, oklch(0.66 0.2 165 / 0.1) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />
            <DashboardPreview />

            {/* "SYSTEM ACTIVE" floating badge — top right */}
            <motion.div
              className="absolute -top-3 -right-3 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-display font-bold tracking-widest uppercase"
              style={{
                background: "oklch(0.19 0.015 255 / 0.9)",
                border: "1px solid oklch(0.66 0.2 165 / 0.35)",
                backdropFilter: "blur(12px)",
                color: "oklch(0.66 0.2 165)",
                boxShadow: "0 0 16px oklch(0.66 0.2 165 / 0.2)",
              }}
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              data-ocid="hero-system-badge"
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "oklch(0.66 0.2 165)" }}
              />
              Systems Active
            </motion.div>

            {/* Revenue up floating badge — bottom left */}
            <motion.div
              className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-3 flex items-center gap-3"
              style={{
                border: "1px solid oklch(0.66 0.2 165 / 0.25)",
              }}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 3.2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.8,
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.66 0.2 165 / 0.15)" }}
              >
                <TrendingUp
                  className="w-3.5 h-3.5"
                  style={{ color: "oklch(0.66 0.2 165)" }}
                />
              </div>
              <div className="flex flex-col gap-0">
                <span className="text-[10px] font-body text-muted-foreground">
                  This month
                </span>
                <span className="text-xs font-display font-bold text-foreground">
                  Revenue +127%
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, oklch(0.14 0 0), transparent)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
