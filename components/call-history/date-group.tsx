"use client"

import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DateGroupData } from "./types"
import { CallCard } from "./call-card"
import { TimelineLine } from "./timeline-line"

interface DateGroupProps {
  group: DateGroupData
  isExpanded: boolean
  onToggle: () => void
}

export function DateGroup({ group, isExpanded, onToggle }: DateGroupProps) {
  return (
    <section className="rounded-xl bg-card shadow-sm ring-1 ring-black/5 dark:ring-white/10 max-sm:rounded-2xl max-sm:border max-sm:border-[#dbe2ea] max-sm:bg-[#ffffff] max-sm:ring-0 max-sm:shadow-[0_10px_24px_-16px_rgba(15,23,42,0.35)]">
      <button
        type="button"
        onClick={onToggle}
        className="group flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left transition-all duration-200 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:rounded-2xl max-sm:px-3.5 max-sm:py-3.5 max-sm:hover:bg-[#f8fbff]"
        aria-expanded={isExpanded}
        aria-controls={`group-${group.key}`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 max-sm:bg-[#dbeafe]">
            <span className="h-2 w-2 rounded-full bg-primary max-sm:bg-[#2563eb]" aria-hidden="true" />
          </div>
          <h3 className="truncate text-[17px] font-extrabold tracking-wide text-foreground max-sm:text-[16px]">{group.label}</h3>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[12px] font-bold text-primary max-sm:bg-[#dbeafe] max-sm:text-[11px] max-sm:text-[#1d4ed8]">
            {group.calls.length} {group.calls.length === 1 ? "call" : "calls"}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground max-sm:text-[#64748b]",
            isExpanded && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <div id={`group-${group.key}`} className={cn("overflow-hidden px-1.5 pb-1.5 max-sm:px-1 max-sm:pb-1", !isExpanded && "hidden")}>
        <div className="space-y-2 border-t border-border pt-2 max-sm:border-[#e2e8f0] max-sm:pt-2.5">
          {group.calls.map((call, index) => (
            <div key={call.id} className="relative pl-12 lg:pl-14 max-sm:pl-10">
              <TimelineLine isLast={index === group.calls.length - 1} status={call.status} />
              <CallCard call={call} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
