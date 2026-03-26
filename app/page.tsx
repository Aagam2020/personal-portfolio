import Link from "next/link";

import { FadeIn } from "@/components/motion";
import { WorkCard } from "@/components/work-card";
import { featuredWork } from "@/lib/content";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aagamshah2020/",
    icon: LinkedInIcon,
    newTab: true
  },
  {
    label: "GitHub",
    href: "https://github.com/Aagam2020",
    icon: GitHubIcon,
    newTab: true
  },
  {
    label: "Substack",
    href: "https://aagam.substack.com/?utm_source=global-search",
    icon: SubstackIcon,
    newTab: true
  },
  {
    label: "Email",
    href: "mailto:aagamapply@gmail.com",
    icon: MailIcon
  }
];

const impactItems = [
  {
    label: "Retention",
    value: "Churn reduced from ~50% to ~35%",
    detail: "By rethinking post-implementation success around value realization, not just launch."
  },
  {
    label: "Implementation",
    value: "Implementation time cut from 6 weeks to 3 weeks",
    detail: "By turning workflow setup from an engineering bottleneck into a repeatable product capability."
  },
  {
    label: "Value",
    value: "~$1.3M in realized value",
    detail:
      "Reducing implementation time let customers start using the product earlier, accelerating value realization and utilization of annual contract value."
  }
];

const workPreviews = [
  {
    label: "Impact",
    title: "From go-live to value realization",
    detail: "Reduced churn from ~50% to ~35%",
    href: "/case-studies/from-go-live-to-value-realization"
  },
  {
    label: "Impact",
    title: "Building a scalable workflow builder",
    detail: "Cut implementation time from 6 weeks to 3 weeks",
    href: "/case-studies/building-a-scalable-workflow-builder-for-hiring-automation"
  },
  {
    label: "How I work",
    title: "Workflow design, adoption, and execution",
    detail: "The systems I care about have to hold up in the real world.",
    href: "/#what-i-do"
  }
];

const capabilityAreas = [
  "reducing friction in complex systems",
  "turning manual work into scalable workflows",
  "improving activation, adoption, and value realization",
  "making internal tools and product systems easier to use"
];

const personalSignals = [
  "Football",
  "Lifting",
  "Poker",
  "Travel",
  "Reading and learning new things",
  "Tinkering with small scrappy ideas"
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-split">
              <FadeIn className="hero-copy">
                <span className="hero-pill">Product Strategy • Workflow Design • Execution</span>
                <h1 className="headline balanced hero-headline">
                  Product Manager building systems that scale.
                </h1>
                <p className="hero-lead">
                  I work on products where the challenge isn’t just shipping features — it’s
                  making them work in the real world.
                </p>
                <p className="hero-support">
                  My work sits at the intersection of product strategy, workflow design,
                  automation, and execution, with a focus on adoption, scale, and business impact.
                </p>
                <div className="hero-actions">
                  <Link href="/#work" className="button-primary">
                    Explore case studies
                  </Link>
                  <Link
                    href="https://drive.google.com/file/d/1hHPx9E-59N3T7yNBLzSm9AocWNLbFZNa/view?usp=sharing"
                    target="_blank"
                    rel="noreferrer"
                    className="button-secondary"
                  >
                    Resume
                  </Link>
                </div>
                <div className="hero-socials" aria-label="Social links">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        target={link.newTab ? "_blank" : undefined}
                        rel={link.newTab ? "noreferrer" : undefined}
                        className="social-link"
                        aria-label={link.label}
                      >
                        <span className="social-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="social-label" aria-hidden="true">
                          {link.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </FadeIn>

              <FadeIn delay={0.08} className="hero-aside">
                <div className="hero-preview-shell">
                  <div className="hero-preview-header">
                    <p className="hero-preview-kicker">How the work shows up</p>
                    <p className="hero-preview-note">
                      A quick read on the problems I like solving and the outcomes they led to.
                    </p>
                  </div>

                  <div className="hero-preview-stack">
                    {workPreviews.map((item, index) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className={`hero-preview-card ${index === 2 ? "hero-preview-card-muted" : ""}`}
                      >
                        <p className="hero-preview-label">{item.label}</p>
                        <h2 className="headline hero-preview-title">{item.title}</h2>
                        <p className="hero-preview-detail">{item.detail}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.12}>
              <div className="impact-strip">
                {impactItems.map((item) => (
                  <div key={item.value} className="impact-card">
                    <p className="impact-label">{item.label}</p>
                    <p className="impact-value">{item.value}</p>
                    <p className="impact-detail">{item.detail}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="work" className="section work-section">
        <div className="container">
          <FadeIn className="section-heading">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 className="headline section-title">
                The work that best shows how I think and what I’ve shipped.
              </h2>
            </div>
            <p className="section-copy">
              Real constraints, clear tradeoffs, and outcomes you can understand quickly.
            </p>
          </FadeIn>

          <div className="selected-work-grid">
            {featuredWork.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.05} className="selected-work-item">
                <WorkCard {...item} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section id="what-i-do" className="section">
        <div className="container">
          <FadeIn className="info-panel">
            <div className="info-panel-header">
              <span className="eyebrow">What I Actually Do</span>
              <h2 className="headline info-panel-title">
                I work on products where adoption, workflow design, and execution matter as much
                as shipping.
              </h2>
            </div>

            <div className="info-panel-body">
              <p className="info-panel-copy">The problems I enjoy most usually involve:</p>
              <ul className="info-list">
                {capabilityAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <FadeIn className="about-grid">
            <div className="about-heading">
              <span className="eyebrow">About</span>
              <h2 className="headline section-title">I’m a product manager focused on building systems that actually get used.</h2>
            </div>
            <div className="about-copy">
              <p>
                I’m most interested in products with messy real-world constraints where success
                depends on workflow design, adoption, clarity, and execution, not just shipping
                more features.
              </p>
              <p>
                So far, my work has spanned onboarding, automation, internal tooling, and
                customer-facing product thinking. I care about building products that create
                tangible value, not just activity.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="beyond-product" className="section">
        <div className="container">
          <FadeIn className="section-heading section-heading-compact">
            <div>
              <span className="eyebrow">Beyond Product</span>
              <h2 className="headline section-title">A few things I keep coming back to.</h2>
            </div>
            <p className="section-copy">
              Outside of work, I tend to come back to the same themes: competition, discipline,
              curiosity, and figuring things out from rough edges.
            </p>
          </FadeIn>

          <FadeIn delay={0.05}>
            <div className="personal-grid">
              {personalSignals.map((item) => (
                <div key={item} className="personal-card">
                  <p>{item}</p>
                </div>
              ))}
            </div>
            <p className="personal-close">
              If you’re building something interesting, I’d love to hear about it.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M5.2 3.8h13.6A1.4 1.4 0 0 1 20.2 5.2v13.6a1.4 1.4 0 0 1-1.4 1.4H5.2a1.4 1.4 0 0 1-1.4-1.4V5.2a1.4 1.4 0 0 1 1.4-1.4Zm2.3 5.1a1.08 1.08 0 1 0 0-2.16 1.08 1.08 0 0 0 0 2.16Zm-.95 8.3H8.4v-6.8H6.55v6.8Zm4.55 0h1.84v-3.8c0-1 .2-1.98 1.43-1.98 1.2 0 1.22 1.12 1.22 2.05v3.73h1.84v-4.12c0-2.03-.44-3.6-2.82-3.6-1.15 0-1.92.63-2.24 1.23h-.03v-1.05h-1.77v7.54Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 3.6a8.4 8.4 0 0 0-2.66 16.37c.42.08.57-.18.57-.4v-1.45c-2.32.5-2.8-.99-2.8-.99-.38-.96-.93-1.21-.93-1.21-.76-.52.06-.51.06-.51.84.06 1.28.87 1.28.87.74 1.27 1.95.9 2.43.68.08-.54.3-.9.54-1.1-1.85-.21-3.8-.93-3.8-4.14 0-.92.33-1.67.86-2.25-.09-.21-.37-1.06.08-2.2 0 0 .7-.22 2.3.86A7.97 7.97 0 0 1 12 7.65c.7 0 1.4.1 2.06.29 1.6-1.08 2.3-.86 2.3-.86.45 1.14.17 1.99.08 2.2.54.58.86 1.33.86 2.25 0 3.22-1.95 3.93-3.82 4.13.3.26.57.79.57 1.6v2.36c0 .22.15.49.58.4A8.4 8.4 0 0 0 12 3.6Z" />
    </svg>
  );
}

function SubstackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M5 4.8h14v1.8H5zM5 8.15h14v1.75H5zM5 11.5h14v1.8H5zM6.2 14.85h11.6v4.35H6.2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.7" y="5.7" width="16.6" height="12.6" rx="2.3" />
      <path d="m5.1 8.1 6.9 5.35 6.9-5.35" />
    </svg>
  );
}
