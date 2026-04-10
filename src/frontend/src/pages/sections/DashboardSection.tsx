import { motion } from "motion/react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const areaData = [
  { month: "Jan", revenue: 320000, leads: 420 },
  { month: "Feb", revenue: 410000, leads: 590 },
  { month: "Mar", revenue: 550000, leads: 720 },
  { month: "Apr", revenue: 480000, leads: 650 },
  { month: "May", revenue: 720000, leads: 910 },
  { month: "Jun", revenue: 930000, leads: 1120 },
  { month: "Jul", revenue: 1180000, leads: 1240 },
];

const conversionData = [
  { stage: "Visits", value: 10000 },
  { stage: "Leads", value: 3200 },
  { stage: "Qualify", value: 1400 },
  { stage: "Closed", value: 480 },
];

const metrics = [
  { label: "Monthly Revenue", value: "₹28.4L", delta: "+127%" },
  { label: "Leads This Month", value: "1,240", delta: "+89%" },
  { label: "Conversion Rate", value: "14.2%", delta: "+4.1pp" },
  { label: "Cost Per Lead", value: "₹312", delta: "-38%" },
];

const tooltipStyle = {
  backgroundColor: "oklch(0.19 0.015 255)",
  border: "1px solid oklch(0.25 0.015 255)",
  borderRadius: "0.75rem",
  color: "oklch(0.93 0.01 260)",
  fontSize: "12px",
};

export function DashboardSection() {
  return (
    <section id="dashboard" className="py-28 bg-card/20 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block text-xs font-display font-semibold tracking-widest uppercase text-primary mb-4">
            Full Visibility
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Your Business,{" "}
            <span className="text-gradient-teal">Fully Instrumented.</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-4 font-body text-base leading-relaxed">
            Every client gets a live performance dashboard — so you see exactly
            where every rupee is going.
          </p>
        </motion.div>

        {/* Dashboard Shell — teal glow container */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden"
          style={{
            border: "1px solid oklch(0.66 0.2 165 / 0.2)",
            boxShadow:
              "0 0 0 1px oklch(0.66 0.2 165 / 0.08), 0 0 60px oklch(0.66 0.2 165 / 0.12), 0 0 120px oklch(0.52 0.24 255 / 0.06), 0 24px 64px oklch(0.1 0 0 / 0.5)",
            background: "oklch(0.17 0.018 255 / 0.95)",
            backdropFilter: "blur(16px)",
          }}
        >
          {/* Dashboard Header Bar */}
          <div
            className="px-6 py-4 border-b flex items-center gap-3"
            style={{ borderColor: "oklch(0.25 0.015 255 / 0.5)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.72 0.15 85 / 0.6)" }}
              />
              <div className="w-3 h-3 rounded-full bg-primary/70" />
            </div>
            <span className="text-xs font-display font-medium text-muted-foreground ml-2">
              TITORA Growth Dashboard — Live
            </span>
            <div className="ml-auto flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{
                  background: "oklch(0.66 0.2 165)",
                  boxShadow: "0 0 6px oklch(0.66 0.2 165)",
                }}
              />
              <span className="text-xs font-body text-primary font-semibold">
                Systems running
              </span>
            </div>
          </div>

          <div className="p-6 grid lg:grid-cols-3 gap-6">
            {/* Metric Cards */}
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
              {metrics.map((m, i) => (
                <div
                  key={m.label}
                  className="rounded-xl p-4"
                  style={{
                    background: "oklch(0.19 0.015 255 / 0.6)",
                    border: "1px solid oklch(0.25 0.015 255 / 0.5)",
                  }}
                  data-ocid={`dashboard-metric-${i}`}
                >
                  <p className="text-xs font-body text-muted-foreground mb-1">
                    {m.label}
                  </p>
                  <p className="font-display font-bold text-xl text-foreground">
                    {m.value}
                  </p>
                  <p
                    className={`text-xs font-display font-semibold mt-1 ${
                      m.delta.startsWith("+") ? "text-primary" : "text-accent"
                    }`}
                  >
                    {m.delta} vs last month
                  </p>
                </div>
              ))}
            </div>

            {/* Revenue Area Chart */}
            <div
              className="lg:col-span-2 rounded-xl p-5"
              style={{
                background: "oklch(0.19 0.015 255 / 0.5)",
                border: "1px solid oklch(0.25 0.015 255 / 0.4)",
              }}
            >
              <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Revenue Growth
              </p>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="oklch(0.66 0.2 165)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="100%"
                        stopColor="oklch(0.66 0.2 165)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "oklch(0.58 0.01 260)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [
                      `₹${(v / 100000).toFixed(1)}L`,
                      "Revenue",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="oklch(0.66 0.2 165)"
                    strokeWidth={2}
                    fill="url(#revGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Funnel Bar Chart */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "oklch(0.19 0.015 255 / 0.5)",
                border: "1px solid oklch(0.25 0.015 255 / 0.4)",
              }}
            >
              <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Conversion Funnel
              </p>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={conversionData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="stage"
                    tick={{ fontSize: 11, fill: "oklch(0.58 0.01 260)" }}
                    axisLine={false}
                    tickLine={false}
                    width={55}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v: number) => [v.toLocaleString(), "Count"]}
                  />
                  <Bar
                    dataKey="value"
                    fill="oklch(0.52 0.24 255)"
                    radius={[0, 6, 6, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
