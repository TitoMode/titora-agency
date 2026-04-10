const NAV_GROUPS = [
  {
    label: "Systems",
    links: [
      { label: "Lead Gen", href: "#systems" },
      { label: "Funnels", href: "#systems" },
      { label: "Automation", href: "#systems" },
      { label: "Paid Ads", href: "#systems" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "Process", href: "#process" },
      { label: "Results", href: "#results" },
      { label: "Contact", href: "#contact" },
      { label: "Privacy", href: "#" },
    ],
  },
];

const scrollTo = (href: string) => {
  if (href.startsWith("#") && href.length > 1) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }
};

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border/20 py-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <title>TITORA</title>
                  <path
                    d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 4h2v-2h2v2h2v2h-2v2h-2v-2h-2v-2z"
                    fill="oklch(0.14 0 0)"
                  />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                TITORA
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full ml-0.5 mb-2"
                  style={{ background: "oklch(0.66 0.2 165)" }}
                  aria-hidden="true"
                />
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground max-w-xs leading-relaxed mb-5">
              Revenue systems for ambitious brands.
            </p>
            <p className="text-xs font-body text-muted-foreground/50">
              &copy; {year} TITORA. All rights reserved.
            </p>
          </div>

          {/* Nav groups */}
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="font-display font-semibold text-xs uppercase tracking-widest text-muted-foreground mb-5">
                {group.label}
              </p>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className="font-body text-sm text-muted-foreground hover:text-foreground transition-smooth text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-muted-foreground/50 text-center sm:text-left">
            TITORA Digital Systems — All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{
                background: "oklch(0.66 0.2 165)",
                boxShadow: "0 0 6px oklch(0.66 0.2 165 / 0.8)",
              }}
              aria-hidden="true"
            />
            <span className="text-xs font-body text-muted-foreground/50">
              Systems running
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
