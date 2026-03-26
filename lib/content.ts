export type MetaItem = {
  label: string;
  value: string;
};

export type LongformProject = {
  slug: string;
  title: string;
  subtitle: string;
  href: string;
  category: "Case Study" | "Teardown";
  summary: string;
  meta: MetaItem[];
  next?: {
    href: string;
    label: string;
    title: string;
  };
};

export const longformProjects: Record<string, LongformProject> = {
  "from-go-live-to-value-realization": {
    slug: "from-go-live-to-value-realization",
    title: "From go-live to value realization",
    subtitle: "Turning post-implementation churn into a repeatable customer activation system",
    href: "/case-studies/from-go-live-to-value-realization",
    category: "Case Study",
    summary:
      "Led an initiative to reduce post-implementation churn by rethinking customer success around value realization, not just launch.",
    meta: [
      { label: "Role", value: "Product Manager" },
      { label: "Team", value: "3 engineers, domain manager, 2 PMs" },
      { label: "Focus", value: "Activation, adoption, post-go-live success" },
      { label: "Outcome", value: "Churn reduced from ~50% to ~35%" }
    ],
    next: {
      href: "/case-studies/building-a-scalable-workflow-builder-for-hiring-automation",
      label: "Next case study",
      title: "Building a scalable workflow builder for hiring automation"
    }
  },
  "building-a-scalable-workflow-builder-for-hiring-automation": {
    slug: "building-a-scalable-workflow-builder-for-hiring-automation",
    title: "Building a scalable workflow builder for hiring automation",
    subtitle: "Turning workflow configuration from an engineering bottleneck into a product capability",
    href: "/case-studies/building-a-scalable-workflow-builder-for-hiring-automation",
    category: "Case Study",
    summary:
      "Turned workflow configuration from an engineering bottleneck into a scalable product capability.",
    meta: [
      { label: "Role", value: "Product Manager" },
      { label: "Team", value: "6 engineers, 2 designers, 4 QA" },
      { label: "Focus", value: "Workflow tooling, automation, internal enablement" },
      { label: "Outcome", value: "Implementation time cut from 6 weeks to 3 weeks" }
    ],
    next: {
      href: "/teardowns/linkedin-signal-vs-noise",
      label: "Next teardown",
      title: "LinkedIn: The signal vs noise problem"
    }
  },
  "linkedin-signal-vs-noise": {
    slug: "linkedin-signal-vs-noise",
    title: "LinkedIn: The signal vs noise problem",
    subtitle: "Why a platform built for opportunity is drifting toward content",
    href: "/teardowns/linkedin-signal-vs-noise",
    category: "Teardown",
    summary:
      "A look at how LinkedIn’s engagement-driven feed makes it harder to find real opportunities.",
    meta: [
      { label: "Type", value: "Product teardown" },
      { label: "Lens", value: "Discovery, relevance, marketplace quality" },
      { label: "Focus", value: "Signal ranking, user intent, outcome metrics" },
      { label: "Takeaway", value: "Optimize for opportunity, not just engagement" }
    ],
    next: {
      href: "/",
      label: "Back home",
      title: "View selected work"
    }
  }
};

export const featuredWork = [
  {
    category: "Case Study",
    title: "From go-live to value realization",
    impact: "Reduced churn from ~50% to ~35%",
    summary:
      "Led an initiative to reduce post-implementation churn by rethinking customer success around value realization, not just launch.",
    href: "/case-studies/from-go-live-to-value-realization"
  },
  {
    category: "Case Study",
    title: "Building a scalable workflow builder for hiring automation",
    impact: "Cut implementation time from 6 weeks to 3 weeks",
    summary:
      "Turned workflow configuration from an engineering bottleneck into a scalable product capability.",
    href: "/case-studies/building-a-scalable-workflow-builder-for-hiring-automation"
  },
  {
    category: "Teardown",
    title: "LinkedIn: The signal vs noise problem",
    impact: "A sharper look at relevance, discovery, and product tradeoffs",
    summary:
      "A teardown of how engagement-first feeds make it harder to discover real opportunities.",
    href: "/teardowns/linkedin-signal-vs-noise"
  },
  {
    category: "Project",
    title: "Opportunity Radar",
    descriptor: "A TOOL FOR FINDING HIGHER-SIGNAL OPPORTUNITIES FASTER",
    summary:
      "A product designed to surface higher-signal opportunities from noisy information streams.",
    href: "https://github.com/Aagam2020/opportunity-radar",
    ctaLabel: "VIEW PRODUCT",
    externalLabel: "BUILT & SHIPPED",
    externalAriaLabel: "View Opportunity Radar product in a new tab",
    external: true
  },
  {
    category: "Project",
    title: "ImageTrust",
    descriptor: "AN AI TOOL FOR EVALUATING IMAGE TRUST AND AUTHENTICITY",
    summary:
      "A consumer-facing product that helps users assess whether an image looks trustworthy, with explainable reasoning instead of black-box output.",
    href: "https://imagetruust.vercel.app/",
    ctaLabel: "VIEW PRODUCT",
    externalLabel: "BUILT & SHIPPED",
    externalAriaLabel: "View ImageTrust product in a new tab",
    external: true
  }
] as const;
