import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface FormState {
  name: string;
  email: string;
  company: string;
  revenue: string;
  message: string;
}

const INITIAL: FormState = {
  name: "",
  email: "",
  company: "",
  revenue: "",
  message: "",
};

const REVENUE_OPTIONS = [
  { value: "under-5L", label: "Under ₹5L/month" },
  { value: "5L-25L", label: "₹5L – ₹25L/month" },
  { value: "25L-1Cr", label: "₹25L – ₹1Cr/month" },
  { value: "1Cr+", label: "₹1Cr+/month" },
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRevenueChange = (value: string) => {
    setForm((prev) => ({ ...prev, revenue: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setForm(INITIAL);
    toast.success("Message sent! We'll reach out within 24 hours.");
  };

  return (
    <section id="contact" className="py-28 bg-card/20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-display font-semibold tracking-widest uppercase text-primary mb-4">
              Let's Talk
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Ready to Build Your{" "}
              <span className="text-gradient-teal">Growth System?</span>
            </h2>
            <p className="text-muted-foreground font-body text-lg mb-10 leading-relaxed">
              Tell us about your business. We'll tell you exactly what's holding
              back your revenue.
            </p>

            <div className="flex flex-col gap-5">
              {[
                {
                  icon: Phone,
                  label: "Book a Strategy Call",
                  value: "Free 30-min session",
                },
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "hello@titora.agency",
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp",
                  value: "Quick response within 2 hours",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-sm text-foreground">
                        {item.label}
                      </p>
                      <p className="font-body text-xs text-muted-foreground">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/1234567890?text=Hi%20TITORA%2C%20I%27m%20interested%20in%20a%20strategy%20call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 px-5 py-3 rounded-xl border border-primary/30 text-primary hover:bg-primary/5 transition-smooth font-display font-semibold text-sm"
              data-ocid="contact-whatsapp"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 border border-border/30"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="name"
                    className="font-display text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Arjun Sharma"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="bg-muted/30 border-border/40 focus:border-primary/50 rounded-xl"
                    data-ocid="contact-input-name"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="email"
                    className="font-display text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >
                    Business Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="arjun@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="bg-muted/30 border-border/40 focus:border-primary/50 rounded-xl"
                    data-ocid="contact-input-email"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="company"
                  className="font-display text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  Company / Brand
                </Label>
                <Input
                  id="company"
                  name="company"
                  placeholder="Your Brand Name"
                  value={form.company}
                  onChange={handleChange}
                  className="bg-muted/30 border-border/40 focus:border-primary/50 rounded-xl"
                  data-ocid="contact-input-company"
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="revenue"
                  className="font-display text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  Monthly Revenue
                </Label>
                <Select
                  value={form.revenue}
                  onValueChange={handleRevenueChange}
                >
                  <SelectTrigger
                    id="revenue"
                    className="bg-muted/30 border-border/40 focus:border-primary/50 rounded-xl"
                    data-ocid="contact-input-revenue"
                  >
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    {REVENUE_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="message"
                  className="font-display text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  Message *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your current situation and growth goals..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="bg-muted/30 border-border/40 focus:border-primary/50 rounded-xl resize-none"
                  data-ocid="contact-input-message"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold py-3 h-auto glow-teal transition-smooth disabled:opacity-50"
                data-ocid="contact-submit"
              >
                {submitting ? "Sending..." : "Send Message →"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
