import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "TalkCaptain product UI kit", template: "%s · TalkCaptain product UI kit" },
  description:
    "The screens inside TalkCaptain's product and its conversation widgets: parts, samples and help pages.",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/small-mark.svg" },
};

export const viewport: Viewport = { themeColor: "#F6F4EF", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        {/* Satoshi, licensed from Fontshare: loaded from their API, never committed */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
