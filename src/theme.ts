export const theme = {
  colors: {
    background: '#F9FAFB',
    surface: '#FFFFFF',
    text: '#0F172A',
    subtext: '#475467',
    accent: '#8B5CF6',
    accentAlt: '#6E59E6',
    highlight: '#C3FF57',
    border: '#E4E7EC',
    muted: '#EAECF0',
  },
  fonts: {
    heading: "'Space Grotesk', 'Inter', system-ui, -apple-system, sans-serif",
    body: "'Inter', system-ui, -apple-system, sans-serif",
  },
  layout: {
    maxWidth: '1200px',
    sectionSpacing: '120px',
    radius: '18px',
  },
  shadows: {
    floating: '0px 30px 70px rgba(15, 23, 42, 0.12)',
    soft: '0px 20px 40px rgba(15, 23, 42, 0.08)',
  },
  transitions: {
    default: '200ms ease',
  },
};

export type ThemeType = typeof theme;

