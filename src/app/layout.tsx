import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { PORTFOLIO } from "@/data/portfolio";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/ToastProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { RecruiterBriefModal } from "@/components/RecruiterBriefModal";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO.siteUrl),
  title: {
    default: `${PORTFOLIO.profile.fullName} — ${PORTFOLIO.profile.role}`,
    template: `%s | ${PORTFOLIO.profile.fullName}`,
  },
  description: PORTFOLIO.profile.subheadline,
  keywords: [
    "React UI Developer",
    "Senior Frontend Engineer",
    "Next.js",
    "TypeScript",
    "Design Systems",
    "Web Accessibility",
    "Core Web Vitals",
    PORTFOLIO.profile.fullName,
  ],
  authors: [{ name: PORTFOLIO.profile.fullName }],
  creator: PORTFOLIO.profile.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PORTFOLIO.siteUrl,
    siteName: `${PORTFOLIO.profile.fullName} — Portfolio`,
    title: `${PORTFOLIO.profile.fullName} — ${PORTFOLIO.profile.role}`,
    description: PORTFOLIO.profile.subheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.profile.fullName} — ${PORTFOLIO.profile.role}`,
    description: PORTFOLIO.profile.subheadline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO.profile.fullName,
    jobTitle: PORTFOLIO.profile.role,
    url: PORTFOLIO.siteUrl,
    email: `mailto:${PORTFOLIO.profile.email}`,
    sameAs: [PORTFOLIO.profile.linkedin, PORTFOLIO.profile.github],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Design Systems",
      "Web Accessibility",
      "Performance Engineering",
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <ToastProvider>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <CommandPalette />
            <RecruiterBriefModal />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
