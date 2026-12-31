import type { Metadata } from "next";
import { Certificate } from "@/components/profile/Certificate";

export const metadata: Metadata = { title: "Certificate" };

export default function CertificatePage() {
  return <Certificate />;
}
