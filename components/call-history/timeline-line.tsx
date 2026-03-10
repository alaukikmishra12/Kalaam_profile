"use client"

import { CalendarPlus, PhoneForwarded, PhoneIncoming, PhoneOff } from "lucide-react"
import type { CallStatus } from "./types"

interface TimelineLineProps {
  isLast: boolean
  status: CallStatus
}

export function TimelineLine({ isLast, status }: TimelineLineProps) {
  const getStatusContent = () => {
    switch (status) {
      case "Connected":
        return {
          icon: <PhoneIncoming className="h-4 w-4" />,
          colors: "bg-emerald-100 text-emerald-600 border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/50",
        }
      case "Not Connected":
        return {
          icon: <PhoneOff className="h-4 w-4" />,
          colors: "bg-rose-100 text-rose-600 border-rose-500 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/50",
        }
      case "Follow up":
        return {
          icon: <PhoneForwarded className="h-4 w-4" />,
          colors: "bg-slate-100 text-slate-500 border-slate-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-600",
        }
      case "Booking":
        return {
          icon: <CalendarPlus className="h-4 w-4" />,
          colors: "bg-blue-50 text-blue-600 border-blue-400 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-500/50",
        }
      default:
        return {
          icon: <PhoneIncoming className="h-4 w-4" />,
          colors: "bg-primary/20 text-primary border-primary/50",
        }
    }
  }

  const { icon, colors } = getStatusContent()

  return (
    <div className="absolute inset-y-0 left-0 flex w-9 flex-col items-center sm:w-10">
      <div className={`z-10 mt-3 flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-sm ring-[3px] ring-background sm:h-9 sm:w-9 ${colors}`}>
        {icon}
      </div>
      {!isLast && <span className="mt-1 w-px flex-1 bg-[#dbe2ea]" />}
    </div>
  )
}
