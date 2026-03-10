"use client"

import { PhoneCall, PhoneIncoming, PhoneOff } from "lucide-react"
import { getPercent } from "./utils"

interface SummaryCardsProps {
  total: number
  connected: number
  notConnected: number
}
const cardStyles = [
  {
    id: "total",
    label: "Total Calls",
    icon: PhoneCall,
    iconClassName:
      "text-sky-700 bg-sky-500/15 ring-1 ring-sky-500/30 dark:text-sky-300 dark:bg-sky-500/20 dark:ring-sky-400/35",
    progressClassName: "bg-sky-500",
    chipClassName: "bg-sky-500/15 text-sky-700 dark:bg-sky-500/25 dark:text-sky-200",
    gradientClassName: "from-sky-500/10 via-sky-500/0 to-transparent",
   
  },
  {
    id: "connected",
    label: "Connected",
    icon: PhoneIncoming,
    iconClassName:
      "text-emerald-700 bg-emerald-500/15 ring-1 ring-emerald-500/30 dark:text-emerald-300 dark:bg-emerald-500/20 dark:ring-emerald-400/35",
    progressClassName: "bg-emerald-500",
    chipClassName: "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/25 dark:text-emerald-200",
    gradientClassName: "from-emerald-500/10 via-emerald-500/0 to-transparent",
  },
  {
    id: "notConnected",
    label: "Not Connected",
    icon: PhoneOff,
    iconClassName:
      "text-rose-700 bg-rose-500/15 ring-1 ring-rose-500/30 dark:text-rose-300 dark:bg-rose-500/20 dark:ring-rose-400/35",
    progressClassName: "bg-rose-500",
    chipClassName: "bg-rose-500/15 text-rose-700 dark:bg-rose-500/25 dark:text-rose-200",
    gradientClassName: "from-rose-500/10 via-rose-500/0 to-transparent",
  },
] as const

export function SummaryCards({ total, connected, notConnected }: SummaryCardsProps) {
  const connectedPercent = getPercent(connected, total)
  const notConnectedPercent = getPercent(notConnected, total)

  const cardValues = {
    total: {
      value: total,
      percent: total > 0 ? 100 : 0,
    },
    connected: {
      value: connected,
      percent: connectedPercent,
    },
    notConnected: {
      value: notConnected,
      percent: notConnectedPercent,
    },
  } as const

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {cardStyles.map((card) => {
        const Icon = card.icon
        const metric = cardValues[card.id]

        return (
          <section
            key={card.id}
            className="group relative overflow-hidden rounded-2xl border border-border/70 bg-white px-4 py-4 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-20px_rgba(15,23,42,0.95)] dark:shadow-[0_12px_24px_-18px_rgba(2,6,23,0.9)] max-sm:min-h-[94px] max-sm:rounded-xl max-sm:border-[#dbe2ea] max-sm:px-2.5 max-sm:py-2.5"
            aria-label={card.label}
          >
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.gradientClassName}`} />

            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1 max-sm:min-h-[50px]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground max-sm:text-[9px] max-sm:leading-[1.1] max-sm:tracking-[0.08em]">
                    {card.label}
                  </p>
                  <p className="text-[30px] font-bold leading-none tracking-tight text-foreground max-sm:text-[36px]">{metric.value}</p>
                </div>

                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 max-sm:h-8 max-sm:w-8 max-sm:rounded-lg ${card.iconClassName}`}
                >
                  <Icon className="h-5 w-5 max-sm:h-4 max-sm:w-4" />
                </span>
              </div>

              <div className="mt-2 max-sm:mt-1.5">
                <span
                  className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums max-sm:px-1.5 max-sm:text-[10px] ${card.chipClassName}`}
                >
                  {metric.percent}%
                </span>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
