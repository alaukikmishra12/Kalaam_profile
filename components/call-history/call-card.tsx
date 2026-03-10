"use client"

import { CalendarClock, CalendarSync, ClipboardList, MessageSquareText, UserRound } from "lucide-react"
import type { ReactNode } from "react"
import type { CallEntry } from "./types"
import { formatDateTime, statusPillStyles } from "./utils"

interface CallCardProps {
  call: CallEntry
}

interface InfoItemProps {
  label: string
  value: string
  icon: ReactNode
}

function InfoItem({ label, value, icon }: InfoItemProps) {
  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#2c5282]/85 dark:text-blue-400/85 max-sm:text-[11px]">
        <span className="shrink-0 text-[#3182ce]" aria-hidden="true">{icon}</span>
        {label}
      </div>
      <p className="mt-px truncate text-[13.5px] font-semibold leading-tight text-foreground max-sm:text-[13px]">{value}</p>
    </div>
  )
}

export function CallCard({ call }: CallCardProps) {
  const calledAtValue = formatDateTime(call.calledAt)
  const followUpValue = call.followUpDate ? formatDateTime(call.followUpDate) : "Not set"
  const remarksValue = call.remarks?.trim() ? call.remarks : "No remarks added"
  return (
    <article className="rounded-lg bg-card px-2.5 py-1.5 shadow-[0_1px_8px_-2px_rgba(0,0,0,0.06)] transition-all duration-200 hover:shadow-md ring-1 ring-black/3 dark:ring-white/10 max-sm:rounded-xl max-sm:border max-sm:border-[#dbe2ea] max-sm:bg-[#ffffff] max-sm:px-3 max-sm:py-2.5 max-sm:ring-0 max-sm:shadow-[0_6px_16px_-12px_rgba(15,23,42,0.45)]">
      {/* Desktop/tablet top row */}
      <div className="mb-2 hidden items-center justify-between gap-4 sm:flex">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-[16px] font-semibold text-[#3182CE]">{call.callType}</span>
          {(call.status === "Connected" || call.status === "Not Connected") && (
            <span
              className={`inline-flex items-center rounded-full px-2 py-[2px] text-[11px] font-semibold ${statusPillStyles[call.status]}`}
            >
              {call.status}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-semibold text-[#3182CE]">Called at</span>
          <time dateTime={call.calledAt} className="inline-flex items-center gap-1 text-[13px] font-bold dark:text-blue-300">
            <CalendarClock className="h-4 w-4" />
            {calledAtValue}
          </time>
        </div>
      </div>

      {/* Mobile top row */}
      <div className="mb-2 border-b border-[#edf2f7] pb-2 sm:hidden">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64748b]">Task</p>
          <time dateTime={call.calledAt} className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[#475569]">
            <span>Called at</span>
            <CalendarClock className="h-3.5 w-3.5" />
            {calledAtValue}
          </time>
        </div>
        <div className="mt-1.5 flex min-w-0 items-center gap-2">
          <span className="truncate text-[15px] font-semibold text-[#0f172a]">{call.callType}</span>
          {(call.status === "Connected" || call.status === "Not Connected") && (
            <span
              className={`inline-flex shrink-0 items-center rounded-full px-2 py-[2px] text-[10px] font-semibold ${statusPillStyles[call.status]}`}
            >
              {call.status}
            </span>
          )}
        </div>
      </div>

      {/* Bottom row: 4 info items + remarks, all inline */}
      <div className="mt-1 flex flex-col gap-1.5 md:flex-row md:items-start md:gap-3 max-sm:gap-2">
        <div className="grid flex-1 grid-cols-2 gap-x-2 gap-y-1 lg:gap-x-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] max-sm:gap-x-3 max-sm:gap-y-2">
          <InfoItem label="Staff" value={call.staffName} icon={<UserRound className="h-3.5 w-3.5" />} />
          <InfoItem label="Reason" value={call.reason} icon={<MessageSquareText className="h-3.5 w-3.5" />} />
          <InfoItem label="Sub Reason" value={call.subReason ?? "N/A"} icon={<ClipboardList className="h-3.5 w-3.5" />} />
          <InfoItem label="Follow Up Date" value={followUpValue} icon={<CalendarSync className="h-3.5 w-3.5" />} />
        </div>

        <div className="mt-2 shrink-0 border-t border-[#e2e8f0] pt-2 md:mt-0 md:w-[42%] md:border-l md:border-t-0 md:border-border md:pl-4 md:pt-0 lg:w-[45%]">
          <p className="text-[12px] font-bold text-[#2c5282]/85 dark:text-blue-400/85 max-sm:text-[11px]">Remarks</p>
          <p className="mt-px text-[13.5px] font-medium leading-[1.4] text-foreground max-sm:text-[13px]">{remarksValue}</p>
        </div>
      </div>
    </article>
  )
}
