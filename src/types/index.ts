export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightStat {
  label: string;
  value: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
  badge: string;
  bullets: string[];
}

export interface ProductFeature {
  title: string;
  copy: string;
  badge?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

