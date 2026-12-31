import type { Metadata } from "next";
import { LearnHome } from "@/components/path/LearnHome";

export const metadata: Metadata = { title: "Your path" };

export default function LearnPage() {
  return <LearnHome />;
}
