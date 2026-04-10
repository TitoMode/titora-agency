import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Systems", href: "#systems" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "glass border-b border-border/20 shadow-elevated"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 h-16 flex items-center justify-between max-w-6xl">
        {/* Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
          data-ocid="nav-logo"
          aria-label="TITORA — Go to top"
        >
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center glow-teal transition-smooth group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <title>TITORA Logo</title>
              <path
                d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 4h2v-2h2v2h2v2h-2v2h-2v-2h-2v-2z"
                fill="oklch(0.14 0 0)"
              />
            </svg>
          </div>
          <span className="text-lg font-display font-bold tracking-wide text-foreground">
            TITORA
            <span
              className="inline-block w-1.5 h-1.5 rounded-full ml-0.5 mb-2"
              style={{ background: "oklch(0.66 0.2 165)" }}
              aria-hidden="true"
            />
          </span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-body text-muted-foreground hover:text-foreground transition-smooth"
                data-ocid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            onClick={() => handleNavClick("#contact")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold glow-teal transition-smooth"
            data-ocid="nav-cta"
          >
            Book Strategy Call
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-muted-foreground hover:text-foreground transition-smooth p-1"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          data-ocid="nav-mobile-toggle"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className="md:hidden glass border-t border-border/20 px-6 py-6 flex flex-col gap-4"
          data-ocid="nav-mobile-menu"
        >
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left text-base font-body text-muted-foreground hover:text-foreground transition-smooth py-1"
              data-ocid={`nav-mobile-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => handleNavClick("#contact")}
            className="w-full mt-2 bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold glow-teal"
            data-ocid="nav-mobile-cta"
          >
            Book Strategy Call
          </Button>
        </div>
      )}
    </header>
  );
}
