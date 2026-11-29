import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://baykava.com"),
  title: { default: "Bay Kava | Kava for Bars & Home", template: "%s" },
  description: "Bay Kava: kava root powder from our family farm in Fiji, and a kava bar in San Bruno, California.",
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "any" },
      { url: "/brand/mark-tile.svg", type: "image/svg+xml" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  manifest: "/brand/site.webmanifest",
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#3b2416" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {/* Ahrefs Web Analytics */}
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="zfE0Tn2YoqNI2p2Di64MzQ" async />
      </head>
      <body>{children}</body>
    </html>
  );
}
