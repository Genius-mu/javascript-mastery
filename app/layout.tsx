import type { Metadata, Viewport } from "next";
import "@fontsource-variable/rubik";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { LearningProvider } from "@/context/LearningContext";
import { AntdProvider } from "@/components/AntdProvider";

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col m-0 p-0">
        <LearningProvider>
          <AntdProvider>{children}</AntdProvider>
        </LearningProvider>
      </body>
    </html>
  );
}
