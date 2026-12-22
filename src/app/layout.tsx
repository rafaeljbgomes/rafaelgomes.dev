import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

const siteDescription =
  "Backend engineer with a Master’s in Software Engineering, building services with Java and Spring Boot. Looking for a junior role in Porto, hybrid or remote.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Rafael Gomes | Backend Engineer",
    template: "%s | Rafael Gomes",
  },
  description: siteDescription,
  applicationName: "Rafael Gomes Portfolio",
  authors: [{ name: "Rafael Gomes" }],
  keywords: ["backend engineer", "full-stack developer", "software engineer", "Java", "Spring Boot", "Porto", "Rafael Gomes"],
  robots: { index: true, follow: true },
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Rafael Gomes | Backend Engineer",
    description: siteDescription,
    url: siteUrl ? "/" : undefined,
    siteName: "Rafael Gomes Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafael Gomes | Backend Engineer",
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
