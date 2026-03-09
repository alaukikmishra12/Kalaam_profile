export type CallStatus = "Connected" | "Not Connected" | "Follow up" | "Booking"

export interface CallEntry {
  id: string
  callType: string
  status: CallStatus
  staffName: string
  calledAt: string
  reason: string
  subReason?: string
  followUpDate?: string
  remarks?: string
}

export interface DateGroupData {
  key: string
  date: Date
  label: string
  calls: CallEntry[]
}
