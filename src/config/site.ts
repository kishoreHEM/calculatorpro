export const siteConfig = {
  /**
   * Official company brand name.
   */
  name: "HK Apps",
  shortName: "HK",
  tagline: "Apps designed for everyday life.",
  description:
    "HK Apps is a mobile application publishing studio building thoughtful, fast, and dependable Android applications for everyday utility, productivity, and careers.",
  /**
   * Canonical production domain.
   * Override with NEXT_PUBLIC_SITE_URL in environment variables
   * (for example, to use the Railway staging URL before custom domain cutover).
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://hkapps.app",
  /** Current Railway production/staging URL kept operational until hkapps.app is active */
  stagingUrl: "https://calculatorpro-production-0415d088.up.railway.app",
  contact: {
    supportEmail: "support@calculatorpro.app",
    bugsEmail: "bugs@calculatorpro.app",
    featuresEmail: "features@calculatorpro.app",
  },
  navLinks: [
    { label: "Apps", href: "/apps" },
    { label: "Why Us", href: "/#why-choose-us" },
    { label: "Approach", href: "/#innovation" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
