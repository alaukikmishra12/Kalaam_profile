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
    <section className="rounded-xl bg-card shadow-sm ring-1 ring-black/5 dark:ring-white/10">
      <button
        type="button"
        onClick={onToggle}
        className="group flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition-all duration-200 hover:bg-muted/50 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-expanded={isExpanded}
        aria-controls={`group-${group.key}`}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          </div>
          <h3 className="text-[17px] font-extrabold text-foreground tracking-wide">{group.label}</h3>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[12px] font-bold text-primary">
            {group.calls.length} {group.calls.length === 1 ? "call" : "calls"}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-foreground",
            isExpanded && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <div id={`group-${group.key}`} className={cn("overflow-hidden px-1.5 pb-1.5", !isExpanded && "hidden")}>
        <div className="space-y-2 border-t border-border pt-2">
          {group.calls.map((call, index) => (
            <div key={call.id} className="relative pl-12 lg:pl-14">
              <TimelineLine isLast={index === group.calls.length - 1} status={call.status} />
              <CallCard call={call} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
