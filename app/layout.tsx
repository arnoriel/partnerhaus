import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "./components/nav";
import { Footer } from "./components/footer";

export const metadata: Metadata = {
  title: {
    default: "Partnerhaus — Curated Affiliate Programs for Digital Creators",
    template: "%s | Partnerhaus",
  },
  description:
    "Discover the best affiliate programs for web designers, developers, and digital marketers. Detailed commission rates, cookie durations, and program requirements — all in one place.",
  keywords: [
    "affiliate programs",
    "digital tools",
    "web design affiliates",
    "recurring commission",
    "SaaS affiliate",
  ],
  metadataBase: new URL("https://partnerhaus.co"),
  openGraph: {
    type: "website",
    siteName: "Partnerhaus",
    title: "Partnerhaus — Curated Affiliate Programs for Digital Creators",
    description:
      "Discover the best affiliate programs for web designers, developers, and digital marketers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f5f3ee" />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}