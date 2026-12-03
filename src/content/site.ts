// Site-wide text: name, metadata, navigation, footer. Copy source: docs/03-content.md.
// Nothing here is saved or loaded; it is all baked into the static HTML at build time.

const year = 2026; // Written by hand: new Date() in a Server Component breaks the static build.
const team = "UburUbur Team";

export const site = {
  name: "Claire",
  tagline: "Live beyond diabetes",
  year,
  team,
  lang: "en",
  title: "Claire · Live beyond diabetes",
  description:
    "Claire is a cheerful little logbook for type 1 diabetes. Log glucose, insulin, meals and activity by tapping, talking or snapping a photo.",

  // The live website (Vercel, deployed by Aaron on 2026-11-25). Used for metadataBase (absolute link preview images),
  // sitemap.xml and the Sitemap line in robots.txt. Change it here if the site moves to its own domain.
  url: "https://claire-peach.vercel.app" as string | null,

  // Public TestFlight link, read from the QR codes in C5-M01-UburUbur/QR-TestFlight (the QR on the site opens
  // the same link). Confirmed by Aaron on 2026-11-25.
  // Set to null to send "Join the beta" to the #beta section instead.
  testflightUrl: "https://testflight.apple.com/join/utWcPjDc" as string | null,

  // App Store link of Claire. Fill it in once Apple approves the app (copy it from App Store Connect → App Information
  // → "View on App Store"); from then on /app sends everyone to the App Store instead of TestFlight.
  appStoreUrl: null as string | null,

  // /app: the fixed link printed in QR codes (https://claire-peach.vercel.app/app). It forwards to appStoreUrl, or
  // to testflightUrl while appStoreUrl is null, so the same QR keeps working after the App Store release.
  appLink: {
    path: "/app",
    metaTitle: "Get Claire",
    metaDescription: "Opening Claire on the App Store or TestFlight.",
    title: "Opening Claire…",
    text: "If nothing happens, tap the button below.",
    label: "Open Claire",
  },

  // Alt text of the link preview image. Same words as src/app/opengraph-image.alt.txt (Next reads that file for the
  // home page; pages with their own openGraph metadata pass this, see src/app/privacy/page.tsx).
  ogImageAlt: "Claire, live beyond diabetes: a cheerful little logbook for type 1 diabetes.",

  nav: [
    { label: "Story", href: "#story" },
    { label: "Features", href: "#features" },
    { label: "About", href: "#about" },
  ],
  cta: { label: "Join the beta", href: "#beta" },
  // In the footer. The page App Store Connect links to as the app's privacy policy.
  privacyLink: { label: "Privacy Policy", href: "/privacy" },
  // In the footer. The page App Store Connect links to as the app's Support URL.
  supportLink: { label: "Support", href: "/support" },
  // Accessible names for the header and footer navigation and the mobile menu button.
  skipLink: "Skip to features",
  navLabel: "Main",
  menuLabel: "Menu",
  footerNavLabel: "Footer",
  // Accessible name of the header star, the easter egg button (src/components/easter-egg/RainbowStar.tsx).
  starLabel: "Claire's star",

  footer: {
    disclaimer: "Claire helps you keep track. It does not replace advice from your doctor.",
    copyright: `© ${year} Claire · ${team}`,
    trademarks: "Apple, iPhone, Apple Health and TestFlight are trademarks of Apple Inc.",
  },
} as const;
