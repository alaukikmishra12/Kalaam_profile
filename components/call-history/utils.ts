import type { CallEntry, CallStatus, DateGroupData } from "./types"

interface CallSummary {
  total: number
  connected: number
  notConnected: number
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
})

const dateOnlyFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

const getDateKey = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export const formatDateTime = (value: string) => dateTimeFormatter.format(new Date(value))

export const formatDate = (value: string) => dateOnlyFormatter.format(new Date(value))

export const getStatusTotals = (calls: CallEntry[]): CallSummary => {
  const connected = calls.filter((call) => call.status === "Connected").length
  const notConnected = calls.filter((call) => call.status === "Not Connected").length

  return {
    total: calls.length,
    connected,
    notConnected,
  }
}

export const getPercent = (value: number, total: number) => {
  if (total === 0) return 0
  return Math.round((value / total) * 100)
}

export const groupCallsByDate = (calls: CallEntry[]): DateGroupData[] => {
  const sortedCalls = [...calls].sort((a, b) => new Date(b.calledAt).getTime() - new Date(a.calledAt).getTime())
  const groups = new Map<string, CallEntry[]>()

  for (const call of sortedCalls) {
    const calledDate = new Date(call.calledAt)
    const key = getDateKey(calledDate)
    const existing = groups.get(key)
    if (existing) {
      existing.push(call)
    } else {
      groups.set(key, [call])
    }
  }

  return Array.from(groups.entries()).map(([key, groupedCalls]) => {
    const [year, month, day] = key.split("-").map(Number)
    const date = new Date(year, month - 1, day)
    return {
      key,
      date,
      label: dateFormatter.format(date),
      calls: groupedCalls,
    }
  })
}

export const getGapDays = (currentDate: Date, nextDate: Date) => {
  const millisecondsInADay = 24 * 60 * 60 * 1000
  const currentStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate())
  const nextStart = new Date(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate())
  // Since we are sorting descending, currentDate is more recent than nextDate
  const difference = Math.round((currentStart.getTime() - nextStart.getTime()) / millisecondsInADay) - 1

  return Math.max(0, difference)
}

export const statusPillStyles: Record<CallStatus, string> = {
  Connected:
    "bg-emerald-100/80 text-emerald-600 shadow-sm ring-1 ring-emerald-500/30",
  "Not Connected":
    "bg-rose-100/80 text-red-600 shadow-sm ring-1 ring-rose-500/30",
  "Follow up":
    "bg-slate-200 text-[#0F172A] shadow-sm ring-1 ring-slate-300/80",
  Booking:
    "bg-slate-200 text-[#0F172A] shadow-sm ring-1 ring-slate-300/80",
}
