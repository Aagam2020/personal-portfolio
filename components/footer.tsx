import Link from "next/link";

const footerLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aagamshah2020/" },
  { label: "GitHub", href: "https://github.com/Aagam2020" },
  { label: "Substack", href: "https://aagam.substack.com/?utm_source=global-search" },
  { label: "Email", href: "mailto:aagamapply@gmail.com" }
];

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] py-10">
      <div className="container flex flex-col gap-4 text-sm text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="tracking-[0.18em] uppercase text-[color:var(--foreground)]">Aagam Shah</span>
          <span>Product Manager building systems that scale.</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {footerLinks.map((link) => (
            <Link key={link.label} href={link.href} className="transition hover:text-[color:var(--foreground)]">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
