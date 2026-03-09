"use client"

import { CalendarClock, CalendarSync, ClipboardList, MessageSquareText, UserRound } from "lucide-react"
import type { ReactNode } from "react"
import type { CallEntry } from "./types"
import { formatDate, formatDateTime, statusPillStyles } from "./utils"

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
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#2c5282]/85 dark:text-blue-400/85">
        <span className="shrink-0 text-[#3182ce]" aria-hidden="true">{icon}</span>
        {label}
      </div>
      <p className="text-[13.5px] font-semibold text-foreground truncate leading-tight mt-px">{value}</p>
    </div>
  )
}

export function CallCard({ call }: CallCardProps) {
  const calledAtValue = formatDateTime(call.calledAt)
  const followUpValue = call.followUpDate ? formatDateTime(call.followUpDate) : "Not set"
  const remarksValue = call.remarks?.trim() ? call.remarks : "No remarks added"
  return (
    <article className="rounded-lg bg-card px-2.5 py-1.5 shadow-[0_1px_8px_-2px_rgba(0,0,0,0.06)] transition-all duration-200 hover:shadow-md ring-1 ring-black/3 dark:ring-white/10">
      {/* Top row: badges + time */}
      <div className="flex items-center justify-between gap-4.5 mb-2">
       <div className="flex items-center gap-2 min-w-0">
  <span className="text-[16px] font-semibold text-[#3182CE] truncate">
    {call.callType}
  </span>

  {(call.status === "Connected" || call.status === "Not Connected") && (
    <span
      className={`inline-flex items-center rounded-full px-2 py-[2px] text-[11px] font-semibold ${statusPillStyles[call.status]}`}
    >
      {call.status}
    </span>
  )}
</div>
        <div className="flex items-center gap-2">
          <span className="text-[#3182CE] text-[14px] font-semibold">Called at :</span>
        <time
          dateTime={call.calledAt}
          className="inline-flex items-center gap-1 text-[13px] font-bold dark:text-blue-300"
        > 
          <CalendarClock className="h-4 w-4" />
          {calledAtValue}
        </time>
      </div>
      </div>

      {/* Bottom row: 4 info items + remarks, all inline */}
      <div className="mt-1 flex flex-col md:flex-row md:items-start gap-1.5 md:gap-3">
        <div className="grid flex-1 grid-cols-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] gap-x-2 lg:gap-x-3 gap-y-1 ">
          <InfoItem label="Staff" value={call.staffName} icon={<UserRound className="h-3.5 w-3.5" />} />
          <InfoItem label="Reason" value={call.reason} icon={<MessageSquareText className="h-3.5 w-3.5" />} />
          <InfoItem label="Sub Reason" value={call.subReason ?? "N/A"} icon={<ClipboardList className="h-3.5 w-3.5" />} />
          <InfoItem label="Follow Up Date" value={followUpValue} icon={<CalendarSync className="h-3.5 w-3.5" />} />
        </div>

        <div className="shrink-0 md:w-[42%] lg:w-[45%] md:border-l md:border-border md:pl-4 mt-2 md:mt-0">
          <p className="text-[12px] font-bold text-[#2c5282]/85 dark:text-blue-400/85">Remarks</p>
          <p className="text-[13.5px] font-medium leading-[1.4] text-foreground mt-px">{remarksValue}</p>
        </div>
      </div>
    </article>
  )
}
