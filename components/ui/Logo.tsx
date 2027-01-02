import Link from "next/link";
import { SITE_NAME } from "@/lib/brand";
import { Icon } from "./Icon";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 text-ink no-underline" aria-label={`${SITE_NAME} home`}>
      <span data-tone="brand" className="keycap [--size:2rem]">
        <Icon name="bulb" className="size-[1.125rem]" />
      </span>
      <span className="text-lg font-bold tracking-tight">{SITE_NAME}</span>
    </Link>
  );
}
