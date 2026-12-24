import {
  getAppAssets,
  hasVerifiedPlayStoreUrl,
  type AppGooglePlayConfig,
  type AppPromotionalGraphic,
  type AppReleaseInfo,
  type AppScreenshot,
} from "@/data/app-assets";

export type { AppScreenshot, AppPromotionalGraphic, AppGooglePlayConfig, AppReleaseInfo };

export type AppAvailability = "available" | "coming-soon" | "in-development";

export type AppCategory =
  | "Utilities"
  | "Productivity"
  | "Education & Careers"
  | "Games"
  | "Communication";

export type AppIconKey =
  | "calculator"
  | "scan-text"
  | "briefcase"
  | "check-square"
  | "gamepad-2"
  | "message-square-text"
  | "rocket";

export type FeatureIconKey =
  | "calculator"
  | "activity"
  | "history"
  | "coins"
  | "hash"
  | "scale"
  | "percent"
  | "clock"
  | "scan-text"
  | "file-text"
  | "crop"
  | "folder"
  | "shield-check"
  | "wifi-off"
  | "bell"
  | "search"
  | "bookmark"
  | "calendar"
  | "check-circle"
  | "sparkles"
  | "list-checks"
  | "flag"
  | "layers"
  | "gamepad-2"
  | "trophy"
  | "zap"
  | "sliders"
  | "eraser"
  | "copy"
  | "share-2"
  | "message-square-text"
  | "rocket"
  | "crosshair"
  | "monitor"
  | "wrench";

export interface AppFeature {
  icon: FeatureIconKey;
  title: string;
  description: string;
}

export interface AppFaq {
  question: string;
  answer: string;
}

export interface AppComparison {
  title: string;
  subtitle: string;
  competitorLabel: string;
  competitorPoints: string[];
  ourLabel: string;
  ourBadge?: string;
  ourPoints: string[];
}

export interface AppPrivacySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface AppItem {
  slug: string;
  name: string;
  category: AppCategory;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  availability: AppAvailability;
  featured: boolean;
  badgeText?: string;
  orientation?: "portrait" | "landscape";
  gameEngine?: string;
  iconKey: AppIconKey;
  /** Optional path to a raster/SVG icon in /public when available (populated from app-assets.ts) */
  iconImage?: string;
  /** Optional 1024x500 promotional graphic (populated from app-assets.ts) */
  featureGraphic?: AppPromotionalGraphic;
  /** Tailwind gradient classes for the app icon tile and subtle accents */
  accentGradient: string;
  accentColorHex: string;
  /** Verified Google Play configuration (populated from app-assets.ts) */
  googlePlay?: AppGooglePlayConfig;
  /** Verified Google Play Store URL when googlePlay.verified is true */
  playStoreUrl?: string;
  /** Release metadata including version and releaseDate (populated from app-assets.ts) */
  release?: AppReleaseInfo;
  /** Published version string when confirmed */
  version?: string;
  /** Published release date when confirmed */
  releaseDate?: string;
  /** Genuine screenshots from /public/apps/<slug>/screenshots/ (populated from app-assets.ts) */
  screenshots: AppScreenshot[];
  highlights: string[];
  features: AppFeature[];
  comparison?: AppComparison;
  faqs: AppFaq[];
  support: {
    email: string;
    bugsEmail?: string;
    featuresEmail?: string;
    note: string;
  };
  privacyPolicy: {
    lastUpdated: string;
    intro: string;
    sections: AppPrivacySection[];
  };
  cta?: {
    heading: string;
    description: string;
    buttonLabel: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const availabilityConfig: Record<
  AppAvailability,
  {
    label: string;
    shortLabel: string;
    badgeClassName: string;
    dotClassName: string;
    buttonFallbackLabel: string;
    statusNote: string;
  }
> = {
  available: {
    label: "Available on Google Play",
    shortLabel: "Available on Google Play",
    badgeClassName:
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300",
    dotClassName: "bg-emerald-500",
    buttonFallbackLabel: "Android Release — Link Pending",
    statusNote:
      "The direct Google Play Store link for this application is being finalized. Please check back shortly or contact our support team for assistance.",
  },
  "coming-soon": {
    label: "Coming Soon",
    shortLabel: "Coming Soon",
    badgeClassName:
      "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-200",
    dotClassName: "bg-blue-600",
    buttonFallbackLabel: "Coming Soon on Google Play",
    statusNote:
      "This application is preparing for release on Google Play. Check back soon or contact us for release updates.",
  },
  "in-development": {
    label: "In Development",
    shortLabel: "In Development",
    badgeClassName:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-200",
    dotClassName: "bg-amber-500",
    buttonFallbackLabel: "Currently in Development",
    statusNote:
      "This application is actively being built and tested. Release details will be published once ready.",
  },
};

/**
 * Centralized application portfolio for HK Apps.
 * To add a new application to the entire website (homepage, catalog,
 * dynamic detail page, privacy policy, Open Graph image, and XML sitemap),
 * simply add a new entry to this array.
 */
export const appsData: AppItem[] = [
  {
    slug: "calculator-pro",
    name: "Calculator Pro",
    category: "Utilities",
    tagline: "The Smart Calculator for Everyday Life",
    shortDescription:
      "Scientific calculator and everyday calculation tools. Completely offline, ad-free, and privacy-first.",
    longDescription:
      "A premium, beautifully designed, completely offline calculator and conversion tool for your Android device. No ads. No tracking. Just pure utility—packing over a dozen financial, scientific, and everyday math tools into one clean interface.",
    availability: "available",
    featured: true,
    badgeText: "Coming Soon to iOS",
    iconKey: "calculator",
    accentGradient: "from-[#0F2557] to-[#1D4ED8]",
    accentColorHex: "#0F2557",
    // playStoreUrl: undefined — configure with the verified Google Play URL when ready
    // version: undefined — configure with the verified release version when ready
    screenshots: [],
    highlights: [
      "100% offline & ad-free",
      "12+ financial & scientific tools",
      "Zero data collection",
    ],
    features: [
      {
        icon: "calculator",
        title: "Basic Calculator",
        description: "Clean and intuitive interface for everyday math.",
      },
      {
        icon: "activity",
        title: "Scientific Mode",
        description: "Trigonometry, logarithms, and advanced functions.",
      },
      {
        icon: "history",
        title: "Calculation History",
        description: "Never lose track of your past calculations.",
      },
      {
        icon: "coins",
        title: "GST Calculator",
        description: "Quickly add or remove GST from any amount.",
      },
      {
        icon: "hash",
        title: "EMI Calculator",
        description: "Plan your loans with detailed EMI breakdowns.",
      },
      {
        icon: "scale",
        title: "Unit Converter",
        description: "Convert length, weight, speed, and more.",
      },
      {
        icon: "percent",
        title: "Discount Calculator",
        description: "Find out exactly how much you'll save.",
      },
      {
        icon: "clock",
        title: "Age Calculator",
        description: "Calculate exact age down to the day.",
      },
    ],
    comparison: {
      title: "Why upgrade to Calculator Pro?",
      subtitle: "See how we compare against default calculators.",
      competitorLabel: "Ordinary Calculator",
      competitorPoints: [
        "Intrusive full-screen ads",
        "Requires internet connection",
        "Basic math only",
        "Clunky, outdated design",
        "Tracks your personal data",
        "Forget previous calculations",
      ],
      ourLabel: "Calculator Pro",
      ourBadge: "PRO",
      ourPoints: [
        "100% Ad-Free forever",
        "Works completely offline",
        "12+ Financial & Scientific tools",
        "Premium Apple-style UI",
        "Zero data collection. Privacy first.",
        "Full calculation history",
      ],
    },
    faqs: [
      {
        question: "Does it work offline?",
        answer:
          "Yes! Calculator Pro is designed to work 100% offline. You do not need an internet connection to use any of the calculators or converters.",
      },
      {
        question: "Does it contain ads?",
        answer:
          "No. We believe utility apps should be distraction-free. There are zero ads in Calculator Pro.",
      },
      {
        question: "Is my data collected?",
        answer:
          "Absolutely not. We do not collect, track, or sell your personal data. Everything you calculate stays locally on your device.",
      },
      {
        question: "Does it support scientific calculations?",
        answer:
          "Yes, it features a full scientific mode including trigonometry (sin, cos, tan), logarithms, square roots, exponents, and more.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      bugsEmail: "bugs@calculatorpro.app",
      featuresEmail: "features@calculatorpro.app",
      note: "Have a question about a calculation tool, found an issue, or want to suggest a new converter? Reach out to the Calculator Pro support team directly.",
    },
    privacyPolicy: {
      lastUpdated: "July 2025",
      intro:
        'This Privacy Policy explains how information is (and is not) collected, used, and disclosed by Calculator Pro ("we", "us", or "our") when you use our Android application.',
      sections: [
        {
          heading: "1. Information Collection and Use",
          paragraphs: [
            "Calculator Pro is designed from the ground up to be a completely offline, privacy-first application. We strongly believe that your data is yours alone. Therefore:",
          ],
          bullets: [
            "We do not collect personal information.",
            "We do not sell user data.",
            "We do not track users.",
            "We do not require sign-in or account creation.",
            "We do not collect financial information.",
          ],
        },
        {
          heading: "2. Device Permissions",
          paragraphs: [
            "Our application respects your device privacy. We explicitly do not request access to:",
          ],
          bullets: [
            "Your contacts",
            "Your location (GPS)",
            "Your camera",
            "Your microphone",
            "Your storage (except when specifically required for saving your calculation history locally on your own device)",
          ],
        },
        {
          heading: "3. Third-Party Libraries and Services",
          paragraphs: [
            "Calculator Pro may use Google Play Services for standard App distribution and functionality as required by the Android operating system. However, the app itself contains no third-party analytics trackers, advertisement SDKs, or remote crash reporting tools. All calculations remain strictly on your device.",
          ],
        },
        {
          heading: "4. Children's Privacy",
          paragraphs: [
            "Our application is completely safe for all ages. Since we do not collect any personal information whatsoever, we inherently do not knowingly collect personally identifiable information from children under 13.",
          ],
        },
        {
          heading: "5. Changes to This Privacy Policy",
          paragraphs: [
            "We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.",
          ],
        },
      ],
    },
    cta: {
      heading: "Ready to upgrade your calculator?",
      description:
        "Switch to a fast, distraction-free, completely offline calculator built for everyday math, science, and finance.",
      buttonLabel: "Download Calculator Pro",
    },
    seo: {
      title: "Calculator Pro — Scientific & Everyday Calculator",
      description:
        "A premium, completely offline calculator and unit converter for Android. Basic, scientific, GST, EMI, discount, and age calculators with zero ads.",
      keywords: [
        "calculator",
        "android calculator",
        "unit converter",
        "scientific calculator",
        "offline calculator",
        "GST calculator",
        "EMI calculator",
      ],
    },
  },
  {
    slug: "cam-docscanner",
    name: "Cam DocScanner",
    category: "Productivity",
    tagline: "Fast Document Scanning and PDF Management",
    shortDescription:
      "Document scanning and PDF management built for crisp scans, clean organization, and effortless sharing.",
    longDescription:
      "Cam DocScanner turns your Android phone into a reliable pocket scanner. Capture receipts, notes, IDs, and multi-page documents with clean edge detection, organize them into crisp PDFs, and keep your files structured on your device.",
    availability: "coming-soon",
    featured: true,
    badgeText: "Pre-launch",
    iconKey: "scan-text",
    accentGradient: "from-[#163A70] to-[#0284C7]",
    accentColorHex: "#163A70",
    screenshots: [],
    highlights: [
      "Clean multi-page PDF creation",
      "Smart edge detection & cropping",
      "Organized document library",
    ],
    features: [
      {
        icon: "scan-text",
        title: "High-Clarity Document Capture",
        description:
          "Scan paper documents, notes, bills, and certificates with sharp, readable contrast.",
      },
      {
        icon: "crop",
        title: "Smart Edge Detection",
        description:
          "Automatically frames page borders and corrects perspective for flat, tidy scans.",
      },
      {
        icon: "file-text",
        title: "PDF Export & Management",
        description:
          "Combine multiple pages into clean PDF documents ready for saving or sharing.",
      },
      {
        icon: "folder",
        title: "Simple Organization",
        description:
          "Keep scanned files neatly grouped and easy to locate whenever you need them.",
      },
      {
        icon: "shield-check",
        title: "Thoughtful Permission Scope",
        description:
          "Requests only the camera and storage permissions needed to capture and save your files.",
      },
      {
        icon: "zap",
        title: "Fast Everyday Workflow",
        description:
          "Capture, adjust, and export readable PDFs in just a few taps.",
      },
    ],
    faqs: [
      {
        question: "When will Cam DocScanner be available on Google Play?",
        answer:
          "Cam DocScanner is ready for upload and preparing for its Google Play launch. A verified Play Store download link will be published here as soon as the listing goes live.",
      },
      {
        question: "Can I scan multi-page documents into a single PDF?",
        answer:
          "Yes, Cam DocScanner is designed to support multi-page document capture and clean PDF export.",
      },
      {
        question: "What permissions does Cam DocScanner use?",
        answer:
          "Camera access is used to capture document pages, and storage/media access is used to save or import PDFs and images at your direction.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      note: "Have questions or early feedback about Cam DocScanner? Contact our product support team.",
    },
    privacyPolicy: {
      lastUpdated: "Pre-Release",
      intro:
        "This Privacy Policy describes the planned data handling, permissions, and third-party service disclosures for Cam DocScanner (Coming Soon), published by HK Apps.",
      sections: [
        {
          heading: "1. Document & Image Handling",
          paragraphs: [
            "Cam DocScanner is built to capture and manage scanned documents and PDFs on your device. Exact details regarding any optional cloud backup or sharing integrations will be finalized and disclosed here prior to public release.",
          ],
        },
        {
          heading: "2. Device Permissions",
          paragraphs: [
            "To perform its core document scanning and PDF management features, Cam DocScanner will request permissions relevant to its functionality, such as:",
          ],
          bullets: [
            "Camera access: used to capture photos of documents you choose to scan.",
            "Storage / media access: used to save, organize, export, or import PDFs and images at your direction.",
          ],
        },
        {
          heading: "3. Third-Party Services, Analytics & Advertising",
          paragraphs: [
            "Cam DocScanner has not yet been publicly released on Google Play. Before publication, this section will be updated with a complete, verified disclosure of any third-party SDKs, analytics, crash reporting, or advertising services included in the production build, alongside Google Play Services distribution requirements.",
          ],
        },
        {
          heading: "4. Updates to This Policy",
          paragraphs: [
            "This policy will be finalized and published with exact production disclosures before public release on Google Play. Any subsequent updates will be posted on this page.",
          ],
        },
      ],
    },
    seo: {
      title: "Cam DocScanner — Document Scanner & PDF Manager",
      description:
        "Document scanning and PDF management for Android. Capture crisp scans, organize multi-page PDFs, and export documents effortlessly.",
      keywords: [
        "document scanner",
        "PDF scanner",
        "cam docscanner",
        "android document scanner",
        "PDF management",
      ],
    },
  },
  {
    slug: "india-govt-jobs-alerts",
    name: "India Govt Jobs Alerts",
    category: "Education & Careers",
    tagline: "Structured Indian Government Recruitment Information & Alerts",
    shortDescription:
      "Indian government recruitment information and job alerts organized clearly for exam aspirants across India.",
    longDescription:
      "India Govt Jobs Alerts brings together structured public recruitment notifications, important exam dates, eligibility summaries, and timely job alerts so students and job seekers can stay informed without clutter.",
    availability: "coming-soon",
    featured: true,
    badgeText: "Pre-launch",
    iconKey: "briefcase",
    accentGradient: "from-[#1E3A5F] to-[#0F766E]",
    accentColorHex: "#1E3A5F",
    screenshots: [],
    highlights: [
      "Organized recruitment notifications",
      "Key dates & deadline reminders",
      "Clean, clutter-free reading experience",
    ],
    features: [
      {
        icon: "bell",
        title: "Timely Job Alerts",
        description:
          "Stay updated on newly announced public recruitment notifications and application windows.",
      },
      {
        icon: "search",
        title: "Category & Qualification Filtering",
        description:
          "Browse opportunities by sector, state, or educational qualification to find relevant listings faster.",
      },
      {
        icon: "calendar",
        title: "Important Dates & Deadlines",
        description:
          "Track application start dates, closing deadlines, admit cards, and exam schedules in one view.",
      },
      {
        icon: "bookmark",
        title: "Save Listings for Later",
        description:
          "Bookmark recruitments you plan to apply for so you can revisit details anytime.",
      },
      {
        icon: "check-circle",
        title: "Clear Eligibility Summaries",
        description:
          "Read structured summaries of age limits, qualifications, and official notification references.",
      },
      {
        icon: "sparkles",
        title: "Focused, Readable Interface",
        description:
          "Built for clarity and speed without cluttered navigation or confusing layouts.",
      },
    ],
    faqs: [
      {
        question: "What is the current status of India Govt Jobs Alerts?",
        answer:
          "India Govt Jobs Alerts is ready for upload and preparing for its Google Play launch. Download links will be published here once the listing goes live.",
      },
      {
        question: "Is this an official government application?",
        answer:
          "No. India Govt Jobs Alerts is an independent informational application designed to organize publicly available recruitment announcements and link users to official portals for verification and applications.",
      },
      {
        question: "Where should I submit my job application?",
        answer:
          "All official applications should always be submitted directly on the respective official government recruitment portal referenced in each notification.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      note: "Questions or suggestions for India Govt Jobs Alerts? Reach out to our team.",
    },
    privacyPolicy: {
      lastUpdated: "Pre-Release",
      intro:
        "This Privacy Policy outlines the planned data handling, permissions, and third-party service disclosures for India Govt Jobs Alerts (Coming Soon), published by HK Apps.",
      sections: [
        {
          heading: "1. Independent Informational Service",
          paragraphs: [
            "India Govt Jobs Alerts is an independent informational application and is not affiliated with, endorsed by, or representing any government entity. Recruitment details are compiled for informational convenience with references to official public portals.",
          ],
        },
        {
          heading: "2. Network Connectivity, Notifications & Preferences",
          paragraphs: [
            "Because this application delivers updated recruitment announcements and job alerts, it requires internet connectivity. Saved bookmarks and category preferences are intended to be stored locally, while optional alert notifications may use push notification tokens solely to deliver requested updates.",
          ],
        },
        {
          heading: "3. Third-Party Services, Analytics & Advertising",
          paragraphs: [
            "India Govt Jobs Alerts is preparing for launch on Google Play. Prior to public release, this section will be updated with a complete, verified list of any third-party SDKs, notification providers, analytics, crash reporting, or advertising services used in the production app. External links to official recruitment websites are governed by those websites' own privacy policies.",
          ],
        },
        {
          heading: "4. Policy Updates",
          paragraphs: [
            "This Privacy Policy will be finalized and updated on this page before the public Google Play release.",
          ],
        },
      ],
    },
    seo: {
      title: "India Govt Jobs Alerts — Recruitment Alerts",
      description:
        "Indian government recruitment information, exam dates, and job alerts organized clearly for aspirants across India.",
      keywords: [
        "India government jobs",
        "India Govt Jobs Alerts",
        "government recruitment information",
        "exam notifications India",
        "career alerts app",
      ],
    },
  },
  {
    slug: "to-do-pro",
    name: "To Do Pro",
    category: "Productivity",
    tagline: "Calm, Structured Task Management for Daily Focus",
    shortDescription:
      "Clean task lists, priorities, and daily reminders designed to keep your schedule organized without clutter.",
    longDescription:
      "To Do Pro helps you capture tasks quickly, organize work and personal lists cleanly, and stay on top of deadlines with a calm, distraction-free Android experience built for daily productivity.",
    availability: "coming-soon",
    featured: false,
    badgeText: "Pre-launch",
    iconKey: "check-square",
    accentGradient: "from-[#0F2557] to-[#2563EB]",
    accentColorHex: "#1D4ED8",
    screenshots: [],
    highlights: [
      "Fast task capture & checklists",
      "Priorities, lists & due dates",
      "Clean, distraction-free daily view",
    ],
    features: [
      {
        icon: "list-checks",
        title: "Structured Checklists",
        description:
          "Create tasks, break larger goals into actionable steps, and check off progress effortlessly.",
      },
      {
        icon: "flag",
        title: "Task Priorities",
        description:
          "Highlight what matters most today so high-impact work stays front and center.",
      },
      {
        icon: "calendar",
        title: "Due Dates & Daily Planning",
        description:
          "Organize upcoming tasks by date and review your day in one clear agenda view.",
      },
      {
        icon: "bell",
        title: "Timely Reminders",
        description:
          "Set reminders for important deadlines and recurring routines so nothing slips through.",
      },
      {
        icon: "layers",
        title: "Custom Lists & Categories",
        description:
          "Separate personal errands, study plans, and work projects into tidy lists.",
      },
      {
        icon: "sparkles",
        title: "Minimalist Interface",
        description:
          "Built for speed and visual calm so managing your tasks never feels like another chore.",
      },
    ],
    faqs: [
      {
        question: "When will To Do Pro be available on Google Play?",
        answer:
          "To Do Pro is ready for upload and preparing for its Google Play launch. A verified Google Play download button will appear here once live.",
      },
      {
        question: "Can I organize tasks into separate lists?",
        answer:
          "Yes, To Do Pro is built to let you organize tasks by custom lists, priorities, and due dates.",
      },
      {
        question: "Will To Do Pro support reminders?",
        answer:
          "Yes, task reminders are included to help you stay on schedule with important deadlines.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      note: "Have questions or feature suggestions for To Do Pro? Contact the HK Apps support team.",
    },
    privacyPolicy: {
      lastUpdated: "Pre-Release",
      intro:
        "This Privacy Policy outlines the planned data handling, permissions, and third-party service disclosures for To Do Pro (Coming Soon), published by HK Apps.",
      sections: [
        {
          heading: "1. Task & Schedule Data",
          paragraphs: [
            "To Do Pro stores your tasks, checklists, and reminder preferences to provide its core task management features. Exact details regarding local storage or any optional backup/sync capabilities will be finalized and disclosed here prior to public release.",
          ],
        },
        {
          heading: "2. Device Permissions",
          paragraphs: [
            "To deliver scheduled task alerts, To Do Pro may request notification permissions on Android. No unrelated sensitive permissions are required for basic task lists.",
          ],
        },
        {
          heading: "3. Third-Party Services, Analytics & Advertising",
          paragraphs: [
            "To Do Pro has not yet been publicly released on Google Play. Prior to publication, this section will be updated with a complete, verified disclosure of any third-party SDKs, analytics, crash reporting, or advertising services included in the production build, alongside standard Google Play Services distribution requirements.",
          ],
        },
        {
          heading: "4. Updates to This Policy",
          paragraphs: [
            "This Privacy Policy will be finalized with verified production disclosures before public release on Google Play.",
          ],
        },
      ],
    },
    seo: {
      title: "To Do Pro — Daily Task Manager & Checklists",
      description:
        "Clean task lists, priorities, due dates, and daily reminders for Android. Stay organized with To Do Pro by HK Apps.",
      keywords: [
        "to do app",
        "To Do Pro",
        "task manager Android",
        "daily checklist app",
        "productivity app",
      ],
    },
  },
  {
    slug: "tetris-pro",
    name: "Tetris Pro",
    category: "Games",
    tagline: "Crisp, Responsive Classic Block-Stacking Gameplay",
    shortDescription:
      "Smooth classic falling-block puzzle gameplay with responsive touch controls and progressive levels.",
    longDescription:
      "Tetris Pro delivers a clean, modern take on timeless falling-block puzzle gameplay for Android. Enjoy crisp visuals, responsive touch controls, progressive speed levels, and quick pick-up-and-play sessions anytime.",
    availability: "coming-soon",
    featured: false,
    badgeText: "Pre-launch",
    iconKey: "gamepad-2",
    accentGradient: "from-[#1E293B] to-[#4F46E5]",
    accentColorHex: "#3730A3",
    screenshots: [],
    highlights: [
      "Responsive touch controls",
      "Progressive speed & levels",
      "Clean, modern puzzle visuals",
    ],
    features: [
      {
        icon: "gamepad-2",
        title: "Classic Block Puzzle Mechanics",
        description:
          "Rotate, position, and clear lines with familiar, rewarding arcade puzzle gameplay.",
      },
      {
        icon: "sliders",
        title: "Responsive Touch Controls",
        description:
          "Tuned mobile controls for accurate movement, quick rotation, and smooth drops.",
      },
      {
        icon: "zap",
        title: "Progressive Difficulty",
        description:
          "Speed and challenge scale smoothly as you clear lines and advance through levels.",
      },
      {
        icon: "trophy",
        title: "Score & Personal Best Tracking",
        description:
          "Track your scores and challenge yourself to beat your personal high score.",
      },
      {
        icon: "clock",
        title: "Quick Sessions & Pause Support",
        description:
          "Jump in for a quick break and pause or resume your game whenever you need.",
      },
      {
        icon: "sparkles",
        title: "Clean Visual Polish",
        description:
          "High-contrast pieces and a distraction-free board designed for clarity on every screen.",
      },
    ],
    faqs: [
      {
        question: "When will Tetris Pro be available on Google Play?",
        answer:
          "Tetris Pro is ready for upload and preparing for its Google Play release. A verified Play Store link will be added here as soon as it goes live.",
      },
      {
        question: "Is Tetris Pro designed for mobile touch screens?",
        answer:
          "Yes, controls and board layout are specifically tuned for comfortable one-handed and two-handed Android play.",
      },
      {
        question: "Does it save my high scores?",
        answer:
          "Yes, Tetris Pro is designed to keep track of your personal best scores on your device.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      note: "Have feedback or questions about Tetris Pro? Contact the HK Apps support team.",
    },
    privacyPolicy: {
      lastUpdated: "Pre-Release",
      intro:
        "This Privacy Policy outlines the planned data handling, permissions, and third-party service disclosures for Tetris Pro (Coming Soon), published by HK Apps.",
      sections: [
        {
          heading: "1. Gameplay & Local Preferences",
          paragraphs: [
            "Tetris Pro stores gameplay settings and high-score records locally on your device to support core gameplay. Any optional leaderboard or cloud save integrations will be clearly disclosed here before public release.",
          ],
        },
        {
          heading: "2. Device Permissions",
          paragraphs: [
            "Tetris Pro does not require access to sensitive personal permissions such as contacts, camera, microphone, or precise location for standard gameplay.",
          ],
        },
        {
          heading: "3. Third-Party Services, Analytics & Advertising",
          paragraphs: [
            "Tetris Pro has not yet been publicly released on Google Play. Prior to publication, this section will be updated with a complete, verified disclosure of any third-party SDKs, analytics, crash reporting, or advertising services included in the production build, alongside Google Play Services distribution requirements.",
          ],
        },
        {
          heading: "4. Updates to This Policy",
          paragraphs: [
            "This Privacy Policy will be finalized with verified production disclosures before public release on Google Play.",
          ],
        },
      ],
    },
    seo: {
      title: "Tetris Pro — Classic Block Puzzle Game for Android",
      description:
        "Smooth classic falling-block puzzle gameplay with responsive touch controls, progressive levels, and crisp visuals by HK Apps.",
      keywords: [
        "block puzzle game",
        "Tetris Pro",
        "Android puzzle game",
        "arcade puzzle app",
        "HK Apps games",
      ],
    },
  },
  {
    slug: "wipetext",
    name: "Wipetext",
    category: "Communication",
    tagline: "Clean, Fast Text Preparation and Messaging Utility",
    shortDescription:
      "Streamlined text cleaning, formatting, and quick sharing built for clearer everyday communication.",
    longDescription:
      "Wipetext is a lightweight communication utility for Android that helps you clean, format, and prepare messages quickly—removing unwanted clutter and letting you copy or share clean text in a single tap.",
    availability: "coming-soon",
    featured: false,
    badgeText: "Pre-launch",
    iconKey: "message-square-text",
    accentGradient: "from-[#0F2557] to-[#0E7490]",
    accentColorHex: "#0E7490",
    screenshots: [],
    highlights: [
      "Quick text cleaning & formatting",
      "One-tap copy & share workflow",
      "Lightweight, distraction-free editor",
    ],
    features: [
      {
        icon: "eraser",
        title: "Instant Text Cleaning",
        description:
          "Strip unwanted formatting, stray spacing, and clutter from copied text in seconds.",
      },
      {
        icon: "message-square-text",
        title: "Clean Message Drafting",
        description:
          "Draft and refine short messages or notes in a focused, clutter-free workspace.",
      },
      {
        icon: "copy",
        title: "One-Tap Clipboard Copy",
        description:
          "Copy cleaned text straight to your clipboard without extra menus or friction.",
      },
      {
        icon: "share-2",
        title: "Quick Share Integration",
        description:
          "Send prepared text directly to your favorite messaging and email apps on Android.",
      },
      {
        icon: "zap",
        title: "Lightweight Performance",
        description:
          "Opens quickly and responds instantly so everyday messaging tasks stay effortless.",
      },
      {
        icon: "sparkles",
        title: "Simple, Clear Interface",
        description:
          "Minimal layout crafted for speed and readability on any Android device.",
      },
    ],
    faqs: [
      {
        question: "When will Wipetext be available on Google Play?",
        answer:
          "Wipetext is ready for upload and preparing for its Google Play launch. A verified Google Play download button will be added here once the listing goes live.",
      },
      {
        question: "What is Wipetext used for?",
        answer:
          "Wipetext is a lightweight communication utility designed to help you clean, format, and share text quickly across messaging and everyday apps.",
      },
      {
        question: "Can I share text directly to other apps?",
        answer:
          "Yes, Wipetext supports quick copy and standard Android sharing to your messaging and email apps.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      note: "Have questions or suggestions for Wipetext? Reach out to the HK Apps support team.",
    },
    privacyPolicy: {
      lastUpdated: "Pre-Release",
      intro:
        "This Privacy Policy outlines the planned data handling, permissions, and third-party service disclosures for Wipetext (Coming Soon), published by HK Apps.",
      sections: [
        {
          heading: "1. Text & Clipboard Handling",
          paragraphs: [
            "Wipetext processes the text you enter, paste, or share to provide its formatting and communication utility features. Exact details on how text is handled and whether any network features are included will be verified and disclosed here prior to public release.",
          ],
        },
        {
          heading: "2. Device Permissions",
          paragraphs: [
            "Wipetext is designed to keep device permissions minimal and aligned with its core text and sharing functionality.",
          ],
        },
        {
          heading: "3. Third-Party Services, Analytics & Advertising",
          paragraphs: [
            "Wipetext has not yet been publicly released on Google Play. Prior to publication, this section will be updated with a complete, verified disclosure of any third-party SDKs, analytics, crash reporting, or advertising services included in the production build, alongside standard Google Play Services distribution requirements.",
          ],
        },
        {
          heading: "4. Updates to This Policy",
          paragraphs: [
            "This Privacy Policy will be finalized with verified production disclosures before public release on Google Play.",
          ],
        },
      ],
    },
    seo: {
      title: "Wipetext — Clean Text & Messaging Utility",
      description:
        "Fast text cleaning, formatting, and quick sharing for clearer everyday communication on Android by HK Apps.",
      keywords: [
        "Wipetext",
        "text cleaner app",
        "Android communication utility",
        "message formatting app",
        "HK Apps",
      ],
    },
  },
  {
    slug: "space-impact-x",
    name: "Space Impact X",
    category: "Games",
    tagline: "Landscape Arcade Space Shooter",
    shortDescription:
      "Experience an exciting space shooter adventure. Pilot your spacecraft, fight enemies and defend the galaxy.",
    longDescription:
      "Space Impact X is a landscape arcade space shooter built in Unity by HK Apps. Battle through 5 worlds and 30 campaign levels, test your endurance in Endless and Boss Rush modes, upgrade your spacecraft in the Ship Garage, and switch anytime between Modern Arcade and Classic LCD visuals—all playable completely offline.",
    availability: "coming-soon",
    featured: false,
    badgeText: "Preparing for Google Play Upload",
    orientation: "landscape",
    gameEngine: "Unity",
    iconKey: "rocket",
    accentGradient: "from-[#0B1120] to-[#6D28D9]",
    accentColorHex: "#4C1D95",
    screenshots: [],
    highlights: [
      "5 worlds & 30 campaign levels",
      "Campaign, Endless & Boss Rush modes",
      "Modern Arcade & Classic LCD visuals",
    ],
    features: [
      {
        icon: "rocket",
        title: "30-Level Space Campaign",
        description:
          "Progress through 5 distinct worlds and 30 handcrafted levels with escalating enemy waves.",
      },
      {
        icon: "crosshair",
        title: "Campaign, Endless & Boss Rush",
        description:
          "Play story missions, survive as long as possible in Endless mode, or challenge all 5 world bosses back-to-back.",
      },
      {
        icon: "monitor",
        title: "Modern Arcade & Classic LCD Modes",
        description:
          "Switch seamlessly between vibrant Modern Arcade sprites and nostalgic Classic LCD dot-matrix visuals.",
      },
      {
        icon: "wrench",
        title: "Ship Garage & Upgrades",
        description:
          "Earn in-game credits to upgrade Hull Armor, Engine Speed, Weapon Power, and Shield Capacity across 5 tiers.",
      },
      {
        icon: "zap",
        title: "Weapons, Power-Ups & Bosses",
        description:
          "Collect double-shot, rapid-fire, laser, missile, plasma, shield, and health power-ups against unique world bosses.",
      },
      {
        icon: "trophy",
        title: "Landscape Controls & Local Leaderboard",
        description:
          "Play in widescreen landscape with Virtual Joystick or Directional Pad, adjustable sensitivity, and an offline top-20 leaderboard.",
      },
    ],
    faqs: [
      {
        question: "Does Space Impact X work offline?",
        answer:
          "Yes. All campaign levels, Endless mode, Boss Rush, Ship Garage upgrades, settings, and the local top-20 leaderboard work completely offline.",
      },
      {
        question: "What screen orientation does Space Impact X use?",
        answer:
          "Space Impact X is built specifically for widescreen landscape play on Android (sensorLandscape) with customizable touch controls.",
      },
      {
        question: "Can I switch between Classic LCD and Modern Arcade graphics?",
        answer:
          "Yes. You can switch between Modern Arcade and Classic LCD visual modes directly in the game settings, and your preference is saved locally.",
      },
      {
        question: "When will Space Impact X be available on Google Play?",
        answer:
          "Space Impact X (v1.0.0) is currently preparing for Google Play upload. A verified Google Play download button will appear on this page once the store listing is live.",
      },
    ],
    support: {
      email: "support@calculatorpro.app",
      note: "Have questions, gameplay feedback, or support requests for Space Impact X? Contact the HK Apps team directly.",
    },
    privacyPolicy: {
      lastUpdated: "December 2026",
      intro:
        'This Privacy Policy explains how Space Impact X (package ID: com.hkapps.spaceimpactx), developed and published by HK Apps ("we", "us", or "our"), handles data and permissions on Android. This policy reflects the audited codebase of Space Impact X v1.0.0.',
      sections: [
        {
          heading: "1. Information Collected",
          paragraphs: [
            "Space Impact X does not require account registration, login, or personal profile submission. We do not collect your name, email address, phone number, contacts, precise location, camera data, or microphone audio.",
            "All gameplay progression and preferences are stored strictly locally on your device.",
          ],
        },
        {
          heading: "2. Device and Technical Information",
          paragraphs: [
            "Space Impact X does not include Firebase Analytics, Unity Analytics, Crashlytics, or third-party behavioral tracking SDKs (Unity Analytics, Crash Reporting, and Performance Reporting are disabled in the project configuration).",
            "The game reads basic Android runtime state locally on-device (such as screen orientation and network reachability via ACCESS_NETWORK_STATE) solely to operate the game cleanly. No advertising identifiers or persistent device identifiers are accessed or transmitted by the current build.",
          ],
        },
        {
          heading: "3. Advertising and Third-Party SDK Data Handling",
          paragraphs: [
            "In the current audited build (v1.0.0), the Google Mobile Ads (AdMob) SDK is not imported or active, and no third-party advertisements are served.",
            "If advertising is enabled in a future release, we will update this Privacy Policy and our Google Play Data Safety disclosures prior to publishing that update. The codebase is pre-configured to enforce non-personalized, G-rated, child-directed ad settings if a Google Play Families-certified Ads SDK is added later.",
          ],
        },
        {
          heading: "4. In-App Purchases",
          paragraphs: [
            "Although the Unity In-App Purchasing package (com.unity.purchasing) is present in the Unity project dependencies for a planned optional 'Remove Ads' upgrade, live in-app purchasing and Unity Gaming Services initialization are disabled in the current build (v1.0.0) and no payment transactions are processed.",
            "If optional in-app purchases are activated in a future version, all payments and purchase restorations will be handled exclusively by Google Play Billing, and we will never receive or store your payment card details.",
          ],
        },
        {
          heading: "5. Local Game Data Storage",
          paragraphs: [
            "Space Impact X saves your game progress locally on your device in an internal app JSON file (space_impact_x_save.json and a local backup file) stored in Android's app-private persistent storage. This local file stores:",
          ],
          bullets: [
            "Campaign level unlocks and completed levels (Worlds 1–5, 30 levels)",
            "Best scores and local offline leaderboard entries (top 20 runs)",
            "In-game currency and Ship Garage upgrade tiers",
            "Graphics mode (Modern Arcade or Classic LCD), audio volume/mute settings, and control sensitivity preferences",
          ],
        },
        {
          heading: "6. Internet and Network Usage",
          paragraphs: [
            "Core gameplay, progression, upgrades, and the local leaderboard operate 100% offline. The Android manifest declares only android.permission.INTERNET and android.permission.ACCESS_NETWORK_STATE to support optional future Google Play Billing or store connectivity checks, while explicitly removing sensitive permissions (camera, microphone, location, phone state, and external storage).",
            "The game makes no direct network requests to custom backend servers.",
          ],
        },
        {
          heading: "7. Data Sharing",
          paragraphs: [
            "Because Space Impact X does not collect personal data or transmit gameplay data off your device in the current build, HK Apps does not sell, rent, or share user data with third parties. Installing or updating the game through Google Play is subject to Google Play's own privacy policy.",
          ],
        },
        {
          heading: "8. Data Security",
          paragraphs: [
            "Your local save data is stored inside Android's sandboxed application storage directory and written using atomic save-and-backup operations to prevent file corruption. No personal information is transmitted over the internet.",
          ],
        },
        {
          heading: "9. Data Retention and Deletion",
          paragraphs: [
            "Local game progress remains on your device for as long as Space Impact X is installed. You can delete all saved game data at any time by clearing the app's storage in Android Settings or uninstalling the application.",
          ],
        },
        {
          heading: "10. Children's Privacy",
          paragraphs: [
            "Space Impact X is designed to be safe for general and younger audiences. We do not knowingly collect personally identifiable information from children under 13 (or the applicable age of digital consent in your region). No personal data, accounts, chat features, or third-party trackers are present in the current build.",
          ],
        },
        {
          heading: "11. Changes to This Policy",
          paragraphs: [
            "We may update this Privacy Policy before or after future game updates—especially if optional Google Play Billing purchases or child-safe advertising are activated in a later version. Any changes will be posted on this page with an updated revision date.",
          ],
        },
        {
          heading: "12. Developer Contact Information",
          paragraphs: [
            "If you have any questions, privacy inquiries, or support requests regarding Space Impact X, please contact HK Apps at support@calculatorpro.app.",
          ],
        },
      ],
    },
    seo: {
      title: "Space Impact X — Landscape Arcade Space Shooter",
      description:
        "Experience an exciting landscape space shooter adventure in Unity by HK Apps. 30 campaign levels, Endless & Boss Rush modes, Classic LCD & Modern Arcade visuals.",
      keywords: [
        "Space Impact X",
        "arcade space shooter Android",
        "retro space shooter",
        "Classic LCD space game",
        "HK Apps games",
        "offline space shooter",
      ],
    },
  },
];

function withResolvedAssets(app: AppItem): AppItem {
  const assets = getAppAssets(app.slug);
  const verifiedUrl = hasVerifiedPlayStoreUrl(assets.googlePlay)
    ? assets.googlePlay.url
    : undefined;

  return {
    ...app,
    iconImage: assets.icon ?? app.iconImage,
    featureGraphic: assets.featureGraphic ?? app.featureGraphic,
    screenshots:
      assets.screenshots.length > 0 ? assets.screenshots : app.screenshots,
    googlePlay: assets.googlePlay,
    playStoreUrl: verifiedUrl,
    release: assets.release,
    version: assets.release.version ?? app.version,
    releaseDate: assets.release.releaseDate ?? app.releaseDate,
  };
}

const resolvedAppsData: AppItem[] = appsData.map(withResolvedAssets);

export function getAllApps(): AppItem[] {
  return resolvedAppsData;
}

export function getFeaturedApps(): AppItem[] {
  return resolvedAppsData.filter((app) => app.featured);
}

export function getAppBySlug(slug: string): AppItem | undefined {
  return resolvedAppsData.find((app) => app.slug === slug);
}

export function getRelatedApps(currentSlug: string, limit = 3): AppItem[] {
  return resolvedAppsData
    .filter((app) => app.slug !== currentSlug)
    .slice(0, limit);
}

export function getAllCategories(): AppCategory[] {
  return Array.from(new Set(resolvedAppsData.map((app) => app.category)));
}
