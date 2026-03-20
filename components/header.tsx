"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "What I Do", href: "/#what-i-do" },
  { label: "About", href: "/#about" },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1hHPx9E-59N3T7yNBLzSm9AocWNLbFZNa/view?usp=sharing",
    external: true
  }
];

export function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const updateHash = () => {
      setActiveSection(window.location.hash);
    };

    const sections = ["#work", "#what-i-do", "#about"]
      .map((hash) => {
        const element = document.querySelector(hash);
        return element ? { hash, element } : null;
      })
      .filter((item): item is { hash: string; element: Element } => item !== null);

    if (!sections.length) {
      updateHash();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const hash = `#${visible.target.id}`;
          setActiveSection(hash);
          window.history.replaceState(null, "", hash);
        }
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: [0.2, 0.45, 0.7]
      }
    );

    sections.forEach(({ element }) => observer.observe(element));
    updateHash();

    return () => observer.disconnect();
  }, [pathname]);

  const isWorkActive =
    pathname !== "/" || activeSection === "#work" || (pathname === "/" && activeSection === "");
  const isWhatIDoActive = pathname === "/" && activeSection === "#what-i-do";
  const isAboutActive = pathname === "/" && activeSection === "#about";

  return (
    <header className="sticky top-0 z-50 pt-3 backdrop-blur-xl">
      <div className="container">
        <div className="flex items-center justify-between rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-3 shadow-[var(--shadow-soft)]">
          <Link href="/" className="px-3 text-sm font-medium tracking-[0.2em] uppercase">
            Aagam Shah
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <nav className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive =
                  item.label === "Work"
                    ? isWorkActive
                    : item.label === "What I Do"
                      ? isWhatIDoActive
                      : item.label === "About"
                        ? isAboutActive
                        : false;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    data-active={isActive}
                    className={`nav-pill rounded-full px-3 py-2 text-sm sm:px-4 ${item.label === "What I Do" ? "hidden sm:inline-flex" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
