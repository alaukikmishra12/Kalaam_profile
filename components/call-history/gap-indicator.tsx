"use client"

interface GapIndicatorProps {
  days: number
}

export function GapIndicator({ days }: GapIndicatorProps) {
  const isHighlightedGap = days >= 5

  return (
    <div className="relative py-1 pl-6">
      <div
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[13.5px] font-semibold ${
          isHighlightedGap
            ? "border-amber-300 bg-amber-100 text-amber-900 shadow-sm ring-1 ring-amber-300/70 dark:border-amber-500/60 dark:bg-amber-900/30 dark:text-amber-100 dark:ring-amber-500/50"
            : "border-border bg-muted text-[#0F172A]/85"
        }`}
      >
        +{days} {days === 1 ? "day" : "days"} gap
      </div>
    </div>
  )
}
