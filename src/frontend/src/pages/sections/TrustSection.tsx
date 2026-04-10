import { motion } from "motion/react";

const BRANDS = [
  { name: "Shopify" },
  { name: "HubSpot" },
  { name: "Klaviyo" },
  { name: "Meta Ads" },
  { name: "Google Ads" },
  { name: "Stripe" },
];

export function TrustSection() {
  return (
    <section className="py-14 border-y border-border/20 bg-card/30 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.p
          className="text-center text-xs font-body text-muted-foreground/60 mb-8 tracking-[0.2em] uppercase"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Trusted by ambitious brands across India
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="group"
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-display font-semibold text-sm text-muted-foreground/60 hover:text-muted-foreground transition-smooth cursor-default select-none"
                style={{
                  border: "1px solid oklch(var(--border) / 0.25)",
                  background: "oklch(var(--card) / 0.4)",
                }}
              >
                {brand.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
