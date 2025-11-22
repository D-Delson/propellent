import {
  Benefit,
  FAQItem,
  HighlightStat,
  NavItem,
  ProductFeature,
  Testimonial,
} from "../types";

export const navItems: NavItem[] = [
  { label: "Benefits", href: "#benefits" },
  { label: "Product", href: "#product" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQs", href: "#faqs" },
];

export const heroStats: HighlightStat[] = [
  { label: "Active teams", value: "1.8K+" },
  { label: "Automation hours saved", value: "240K" },
  { label: "NPS score", value: "72" },
];

export const benefits: Benefit[] = [
  {
    icon: "📊",
    badge: "Operations",
    title: "Reduce busy-work with orchestrated workflows",
    description:
      "Automate the repetitive busy-work so your team can focus on the relationships and insights that move business forward.",
    bullets: [
      "Drag-and-drop automation builder",
      "AI suggestions for every workflow",
      "Pre-built blueprints for ops teams",
    ],
  },
  {
    icon: "🧠",
    badge: "Intelligence",
    title: "See every signal in a single control center",
    description:
      "Bring together predictive analytics, live dashboards, and narrative reports without switching tabs or exporting CSVs.",
    bullets: [
      "Executive-ready live dashboards",
      "Smart alerts based on anomalies",
      "Narratives translated into plain English",
    ],
  },
  {
    icon: "🤝",
    badge: "Collaboration",
    title: "Keep every stakeholder aligned in real time",
    description:
      "Comment, annotate, and approve inside the product to keep feedback loops short and documents reliable.",
    bullets: [
      "Contextual commenting and mentions",
      "Auto-versioning across workspaces",
      "Guest links with granular permissions",
    ],
  },
];

export const productFeatures: ProductFeature[] = [
  {
    title: "Centralized workspace",
    copy: "Unify strategy docs, dashboards, and approvals so teams operate from one reliable source of truth.",
    badge: "Workspace",
  },
  {
    title: "AI copilots for ops",
    copy: "Generate next steps, summaries, and proactive nudges that keep every workflow on track.",
    badge: "AI",
  },
  {
    title: "Enterprise-grade trust",
    copy: "SOC 2 Type II, SSO, audit logging, and fully encrypted data layers keep IT confident.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Propellent has become the mission control for our revenue operations team. We ship decisions faster because everything we need is already in context.",
    author: "Leah Patel",
    role: "VP Operations, Northwind",
    avatar: "https://i.pravatar.cc/96?img=15",
  },
  {
    quote:
      "The automation builder shaved dozens of hours from our onboarding workflow. It feels like adding another teammate overnight.",
    author: "Marcus Howard",
    role: "Head of Business Systems, Rally",
    avatar: "https://i.pravatar.cc/96?img=11",
  },
  {
    quote:
      "Having live dashboards, commentary, and AI summaries in one place helped our executive meetings move twice as fast.",
    author: "Sofia Lim",
    role: "Chief of Staff, Ember",
    avatar: "https://i.pravatar.cc/96?img=32",
  },
];

export const faqs: FAQItem[] = [
  {
    id: "pricing",
    question: "Do you integrate with our CRM and data warehouse?",
    answer:
      "Yes. Propellent connects to Salesforce, HubSpot, Snowflake, BigQuery, and more through our managed connectors or open API.",
  },
  {
    id: "security",
    question: "What security frameworks do you support?",
    answer:
      "We are SOC 2 Type II compliant, offer SSO via Okta and Azure AD, and provide complete audit logging across every workspace.",
  },
  {
    id: "onboarding",
    question: "How long does onboarding take?",
    answer:
      "Most teams launch within two weeks using our guided onboarding squad and template library. Enterprise rollouts average four weeks.",
  },
  {
    id: "pricing-model",
    question: "Is pricing based on seats or usage?",
    answer:
      "Plans include unlimited viewers with flexible editor seats. Workflow automation minutes scale with your usage tier.",
  },
];
