import Link from "next/link";
import { Icon } from "./Icon";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 text-ink no-underline" aria-label="CODA home">
      <span className="keycap [--size:2.25rem]">
        <Icon name="bulb" className="size-5" />
      </span>
      <span className="text-xl font-extrabold tracking-tight">CODA</span>
    </Link>
  );
}
