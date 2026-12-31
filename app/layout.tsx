import type { Metadata, Viewport } from "next";
import "@fontsource-variable/rubik";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CODA: learn JavaScript one key at a time",
    template: "%s | CODA"
  },
  description:
    "A free JavaScript course that plays like a game. Run three examples, answer three questions, write the code, and collect your reward."
};

export const viewport: Viewport = {
  themeColor: "#1b1026"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
