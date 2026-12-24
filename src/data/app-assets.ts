export interface AppScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface AppPromotionalGraphic {
  src: string;
  alt: string;
}

export interface AppGooglePlayConfig {
  /**
   * Verified Google Play Store listing URL.
   * Example: "https://play.google.com/store/apps/details?id=com.hkapps.example"
   * Leave undefined until the store listing is live and verified.
   */
  url?: string;
  /**
   * Must be explicitly set to true once the Play Store URL is verified live.
   * Download buttons are rendered ONLY when verified === true and url is non-empty.
   */
  verified: boolean;
}

export interface AppReleaseInfo {
  /** Published Android version (e.g., "1.0.0"). Leave undefined until confirmed. */
  version?: string;
  /** Human-readable or ISO release date (e.g., "January 2026"). Leave undefined until confirmed. */
  releaseDate?: string;
  /** Minimum supported Android version (e.g., "Android 8.0+"). Leave undefined until confirmed. */
  minAndroid?: string;
}

export interface AppAssetConfig {
  /** Path under /public/apps/<slug>/icon.jpg when a real icon asset is provided */
  icon?: string;
  /** Optional Google Play promotional banner under /public/apps/<slug>/feature-graphic.jpg */
  featureGraphic?: AppPromotionalGraphic;
  /** Genuine Android screenshots stored under /public/apps/<slug>/screenshots/ */
  screenshots: AppScreenshot[];
  /** Google Play Store listing configuration */
  googlePlay: AppGooglePlayConfig;
  /** Configurable version and release date metadata */
  release: AppReleaseInfo;
}

/**
 * Centralized asset & Google Play publishing registry for all six HK Apps applications.
 *
 * Every asset path below points to a real, verified file under public/apps/<slug>/.
 * Applications without verified screenshots or live Play Store URLs retain empty
 * screenshots arrays and verified: false until ready.
 */
export const appAssetsRegistry: Record<string, AppAssetConfig> = {
  "calculator-pro": {
    icon: "/apps/calculator-pro/icon.jpg",
    featureGraphic: {
      src: "/apps/calculator-pro/feature-graphic.jpg",
      alt: "Calculator Pro promotional banner showcasing standard, scientific, and 18+ offline calculation tools",
    },
    screenshots: [
      {
        src: "/apps/calculator-pro/screenshots/01-standard-calculator.jpg",
        alt: "Calculator Pro standard calculator screen with percentage support, calculation history, and one-tap copy",
        caption: "Standard Calculator — Fast, simple, and accurate daily math",
      },
      {
        src: "/apps/calculator-pro/screenshots/02-all-in-one-overview.jpg",
        alt: "Calculator Pro all-in-one overview highlighting 18+ offline tools including unit, loan, and BMI calculators",
        caption: "All-in-One Calculator — Standard, Scientific & 18+ tools",
      },
      {
        src: "/apps/calculator-pro/screenshots/03-currency-converter.jpg",
        alt: "Calculator Pro currency converter supporting 159+ world currencies with live and cached offline rates",
        caption: "Currency Converter — 159+ currencies with offline support",
      },
      {
        src: "/apps/calculator-pro/screenshots/04-percentage-discount.jpg",
        alt: "Calculator Pro percentage and discount calculator computing savings, markups, and final prices",
        caption: "Percentage & Discount Calculator — Instant savings & tax math",
      },
      {
        src: "/apps/calculator-pro/screenshots/05-loan-emi-calculator.jpg",
        alt: "Calculator Pro loan and EMI calculator showing monthly payment, total interest, and amortization schedule",
        caption: "Loan & EMI Calculator — Monthly breakdown & amortization",
      },
      {
        src: "/apps/calculator-pro/screenshots/06-unit-converter.jpg",
        alt: "Calculator Pro unit converter across length, weight, area, temperature, volume, and speed",
        caption: "Unit Converter — 10+ measurement categories offline",
      },
      {
        src: "/apps/calculator-pro/screenshots/07-scientific-calculator.jpg",
        alt: "Calculator Pro scientific calculator mode with trigonometry, logarithms, powers, roots, and constants",
        caption: "Scientific Calculator — Trigonometry, powers & logarithms",
      },
      {
        src: "/apps/calculator-pro/screenshots/08-more-calculators.jpg",
        alt: "Calculator Pro 18-in-1 toolkit featuring date, age, BMI, BMR, fuel cost, GPA, tip, and GST calculators",
        caption: "18-in-1 Toolkit — Daily life, finance, health & travel tools",
      },
    ],
    googlePlay: {
      url: "https://play.google.com/store/apps/details?id=com.justcalculator.just_calculator",
      verified: true,
    },
    release: {
      version: undefined,
      releaseDate: undefined,
      minAndroid: undefined,
    },
  },
  "cam-docscanner": {
    icon: "/apps/cam-docscanner/icon.jpg",
    featureGraphic: undefined,
    screenshots: [],
    googlePlay: {
      url: undefined,
      verified: false,
    },
    release: {
      version: undefined,
      releaseDate: undefined,
      minAndroid: undefined,
    },
  },
  "india-govt-jobs-alerts": {
    icon: "/apps/india-govt-jobs-alerts/icon.jpg",
    featureGraphic: undefined,
    screenshots: [],
    googlePlay: {
      url: undefined,
      verified: false,
    },
    release: {
      version: undefined,
      releaseDate: undefined,
      minAndroid: undefined,
    },
  },
  "to-do-pro": {
    icon: "/apps/to-do-pro/icon.jpg",
    featureGraphic: {
      src: "/apps/to-do-pro/feature-graphic.jpg",
      alt: "To Do Pro promotional banner showcasing daily task lists, priorities, and project progress tracking",
    },
    screenshots: [],
    googlePlay: {
      url: undefined,
      verified: false,
    },
    release: {
      version: undefined,
      releaseDate: undefined,
      minAndroid: undefined,
    },
  },
  "tetris-pro": {
    icon: "/apps/tetris-pro/icon.jpg",
    featureGraphic: undefined,
    screenshots: [],
    googlePlay: {
      url: undefined,
      verified: false,
    },
    release: {
      version: undefined,
      releaseDate: undefined,
      minAndroid: undefined,
    },
  },
  wipetext: {
    icon: "/apps/wipetext/icon.jpg",
    featureGraphic: undefined,
    screenshots: [],
    googlePlay: {
      url: undefined,
      verified: false,
    },
    release: {
      version: undefined,
      releaseDate: undefined,
      minAndroid: undefined,
    },
  },
  "space-impact-x": {
    icon: "/apps/space-impact-x/icon.png",
    featureGraphic: undefined,
    screenshots: [],
    googlePlay: {
      url: undefined,
      verified: false,
    },
    release: {
      version: "1.0.0",
      releaseDate: undefined,
      minAndroid: "Android 7.0+ (API 24)",
    },
  },
};

export function getAppAssets(slug: string): AppAssetConfig {
  return (
    appAssetsRegistry[slug] ?? {
      screenshots: [],
      googlePlay: { verified: false },
      release: {},
    }
  );
}

export function hasVerifiedPlayStoreUrl(
  googlePlay?: AppGooglePlayConfig
): googlePlay is AppGooglePlayConfig & { url: string; verified: true } {
  return Boolean(googlePlay?.verified && googlePlay?.url?.trim());
}
