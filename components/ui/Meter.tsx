interface MeterProps {
  value: number;
  max: number;
  label: string;
  /** Any CSS colour. */
  color?: string;
  className?: string;
}

export function Meter({ value, max, label, color = "var(--color-brand)", className = "" }: MeterProps) {
  const filled = Math.min(value, max);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={filled}
      className={`h-3 overflow-hidden rounded-full bg-raised ${className}`}
    >
      <div
        className="h-full rounded-full transition-[width] duration-500"
        style={{ width: `${max ? (filled / max) * 100 : 0}%`, background: color }}
      />
    </div>
  );
}
