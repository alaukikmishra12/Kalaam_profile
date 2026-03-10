"use client"

import { useEffect, useMemo, useState } from "react"
import { DateGroup } from "./date-group"
import { GapIndicator } from "./gap-indicator"
import { mockCallHistory } from "./mock-data"
import { SummaryCards } from "./summary-cards"
import type { CallEntry } from "./types"
import { getGapDays, getStatusTotals, groupCallsByDate } from "./utils"

interface CallHistoryProps {
  calls?: CallEntry[]
}

export function CallHistory({ calls = mockCallHistory }: CallHistoryProps) {
  const groups = useMemo(() => groupCallsByDate(calls), [calls])
  const summary = useMemo(() => getStatusTotals(calls), [calls])

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((group) => [group.key, true]))
  )

  useEffect(() => {
    setExpandedGroups((previous) => {
      const next: Record<string, boolean> = {}
      for (const group of groups) {
        next[group.key] = previous[group.key] ?? true
      }
      return next
    })
  }, [groups])

  const toggleGroup = (groupKey: string) => {
    setExpandedGroups((previous) => ({
      ...previous,
      [groupKey]: !previous[groupKey],
    }))
  }

  if (groups.length === 0) {
    return (
      <section className="rounded-2xl border border-border/70 bg-card px-5 py-10 text-center shadow-sm">
        <p className="text-sm font-medium text-muted-foreground">No call history available for this patient.</p>
      </section>
    )
  }

  return (
    <section className="mx-2 flex h-full flex-col gap-4 text-foreground md:mx-4">
      <div className="pb-2 md:sticky md:top-0 md:z-20 md:-mx-1 md:px-1 md:pt-1">
        <div className="rounded-2xl border border-border/70 bg-white p-3 shadow-[0_14px_28px_-24px_rgba(15,23,42,0.9)] backdrop-blur max-sm:rounded-[18px] max-sm:border-[#dbe2ea] max-sm:p-2.5 sm:p-4">
          <div className="mb-3 hidden items-center justify-between gap-3 md:flex">
            <div>
              
              <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-foreground sm:text-xl">Call Timeline</h2>
            </div>
            <span className="inline-flex shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
              {summary.total} {summary.total === 1 ? "record" : "records"}
            </span>
          </div>
          <SummaryCards total={summary.total} connected={summary.connected} notConnected={summary.notConnected} />
        </div>
      </div>

      <div className="space-y-2.5 pb-4">
        {groups.map((group, index) => {
          const nextGroup = groups[index + 1]
          const gapDays = nextGroup ? getGapDays(group.date, nextGroup.date) : 0

          return (
            <div key={group.key} className="space-y-2">
              <DateGroup
                group={group}
                isExpanded={Boolean(expandedGroups[group.key])}
                onToggle={() => toggleGroup(group.key)}
              />
              {gapDays > 0 && <GapIndicator days={gapDays} />}
            </div>
          )
        })}
      </div>
    </section>
  )
}
