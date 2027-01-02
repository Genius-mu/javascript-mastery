import type { Metadata, Viewport } from "next";
import "@fontsource-variable/rubik";
import "@fontsource-variable/jetbrains-mono";
import { SITE_NAME } from "@/lib/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME}: learn JavaScript one key at a time`,
    template: `%s | ${SITE_NAME}`
  },
  description:
    "A free JavaScript course that plays like a game. Run three examples, answer three questions, write the code, and collect your reward."
};

export const viewport: Viewport = {
  themeColor: "#e6f8b2"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
