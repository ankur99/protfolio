interface BarcodeMarkProps {
  className?: string;
  label?: string;
}

const BARS: Array<[number, number]> = [
  [0, 2],
  [4, 1],
  [7, 3],
  [12, 1],
  [15, 2],
  [19, 1],
  [22, 1],
  [26, 3],
  [31, 1],
  [34, 2],
  [38, 1],
  [41, 2],
  [45, 1],
  [48, 3],
  [53, 1],
  [56, 2],
  [60, 1],
  [63, 2],
  [67, 1],
  [70, 3],
  [75, 1],
  [78, 2],
  [82, 1],
  [85, 2],
];

export function BarcodeMark({
  className = "h-7 w-auto",
  label = "ED-2026-IN",
}: BarcodeMarkProps) {
  return (
    <div
      aria-hidden="true"
      className="inline-flex flex-col items-start gap-1 select-none"
    >
      <svg
        viewBox="0 0 88 26"
        className={className}
        fill="currentColor"
        role="presentation"
      >
        {BARS.map(([x, w], i) => (
          <rect key={i} x={x} y={0} width={w} height={26} />
        ))}
      </svg>
      <span className="font-mono text-[9px] tracking-[0.22em] text-ink-muted uppercase">
        {label}
      </span>
    </div>
  );
}
