// Authentic Windows 10 wallpapers using crisp inline SVG data URIs & CSS gradients
export const WALLPAPERS = [
  {
    id: 'win10-hero',
    name: 'Windows 10 Hero',
    description: 'Classic Windows 10 dark blue light-beam hero wallpaper',
    style: {
      backgroundColor: '#001529',
      backgroundImage: `
        radial-gradient(ellipse 70% 60% at 62% 48%, rgba(0, 145, 255, 0.42) 0%, rgba(0, 72, 155, 0.18) 45%, transparent 75%),
        radial-gradient(ellipse 45% 50% at 54% 52%, rgba(92, 204, 255, 0.35) 0%, transparent 65%),
        linear-gradient(125deg, #000b18 0%, #00234d 45%, #003d80 70%, #001229 100%)
      `,
    },
    hasHeroBeams: true,
  },
  {
    id: 'win10-1903',
    name: 'Windows 10 Light (1903)',
    description: 'Bright Fluent cyan & azure Windows 10 desktop wallpaper',
    style: {
      backgroundColor: '#1976d2',
      backgroundImage: `
        radial-gradient(ellipse 65% 65% at 64% 45%, rgba(165, 232, 255, 0.72) 0%, rgba(63, 169, 245, 0.32) 48%, transparent 75%),
        linear-gradient(135deg, #0c4b8e 0%, #1d80d8 48%, #48b8f0 80%, #1565c0 100%)
      `,
    },
    hasHeroBeams: true,
    lightBeams: true,
  },
  {
    id: 'win10-fluent-dark',
    name: 'Fluent Midnight',
    description: 'Deep slate & violet Fluent abstract',
    style: {
      backgroundColor: '#0d1117',
      backgroundImage: `
        radial-gradient(circle at 72% 32%, rgba(56, 189, 248, 0.25) 0%, transparent 50%),
        radial-gradient(circle at 28% 72%, rgba(99, 102, 241, 0.28) 0%, transparent 55%),
        linear-gradient(145deg, #090d16 0%, #111827 50%, #0f172a 100%)
      `,
    },
    hasHeroBeams: false,
  },
  {
    id: 'win10-sunset',
    name: 'Fluent Horizon',
    description: 'Warm dusk magenta & cobalt gradient',
    style: {
      backgroundColor: '#1b1035',
      backgroundImage: `
        radial-gradient(ellipse 60% 50% at 68% 40%, rgba(244, 114, 182, 0.32) 0%, transparent 65%),
        radial-gradient(ellipse 55% 55% at 30% 68%, rgba(59, 130, 246, 0.35) 0%, transparent 65%),
        linear-gradient(135deg, #130b29 0%, #2b1654 50%, #172554 100%)
      `,
    },
    hasHeroBeams: false,
  },
];

export const ACCENT_COLORS = [
  { name: 'Windows Blue', hex: '#0078D7' },
  { name: 'Cobalt', hex: '#0063B1' },
  { name: 'Teal', hex: '#008272' },
  { name: 'Emerald', hex: '#107C10' },
  { name: 'Iris', hex: '#6B69D6' },
  { name: 'Crimson', hex: '#E81123' },
  { name: 'Amber', hex: '#CA5010' },
  { name: 'Slate', hex: '#4C4A48' },
];
