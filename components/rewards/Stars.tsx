import { Icon } from "@/components/ui/Icon";

interface StarsProps {
  count: number;
  size?: string;
  animate?: boolean;
}

export function Stars({ count, size = "size-4", animate = false }: StarsProps) {
  return (
    <span className="inline-flex gap-1" role="img" aria-label={`${count} of 3 stars`}>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={`${n <= count ? "text-yellow" : "text-line"} ${animate && n <= count ? "pop" : ""}`}
          style={animate ? { animationDelay: `${n * 160}ms` } : undefined}
        >
          <Icon name="star" className={size} />
        </span>
      ))}
    </span>
  );
}
