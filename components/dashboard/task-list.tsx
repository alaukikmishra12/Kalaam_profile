"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  Calendar,
  Pill,
  BedDouble,
  Scissors,
  Syringe,
  ScanLine,
  PhoneForwarded,
  TestTubes,
  ArrowRightLeft,
  Baby,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useIsMobile } from "@/components/ui/use-mobile"

const MONTHS: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
}

function toDateTimestamp(dateStr?: string): number {
  if (!dateStr) return Number.MAX_SAFE_INTEGER
  const parts = dateStr.split(" ")
  if (parts.length < 3) return Number.MAX_SAFE_INTEGER
  const day = Number.parseInt(parts[0], 10)
  const month = MONTHS[parts[1]]
  const year = Number.parseInt(parts[2], 10)
  if (Number.isNaN(day) || Number.isNaN(year) || month === undefined) return Number.MAX_SAFE_INTEGER
  return new Date(year, month, day).getTime()
}

function getRelativeTime(dateStr: string): string {
  const target = new Date(toDateTimestamp(dateStr))
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  target.setHours(0, 0, 0, 0)
  const diffMs = today.getTime() - target.getTime()
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return "(today)"
  if (diffDays === 1) return "(1 day ago)"
  if (diffDays === -1) return "(in 1 day)"
  if (diffDays > 1) return `(${diffDays} days ago)`
  return `(in ${Math.abs(diffDays)} days)`
}

type TaskStatus =
  | "follow_up"
  | "visited"
  | "booking"
  | "cost_help"
  | "second_opinion"
  | "insurance_loan_pending"
  | "waiting_doctor_reports"
  | "couldnt_reach"
  | "not_interested"

type SubStatus =
  | "no_number"
  | "busy"
  | "wrong_number"
  | "invalid_number"
  | "closed_inquiry"
  | "switch_off"
  | "patient_expired"
  | "insurance_approval_pending"
  | "loan_approval_pending"
  | "report_pending"
  | "doctor_ok_pending"
  | "discount_asked"
  | "waiting_estimate"
  | null

type TaskType =
  | "obstetrics"
  | "ip_admission"
  | "procedures"
  | "vaccinations"
  | "radiology"
  | "follow_up"
  | "lab_tests"
  | "referrals"
  | "medication"

interface Task {
  id: string
  name: string
  type: TaskType
  status: TaskStatus
  subStatus: SubStatus
  dueDate: string
  relativeDueText?: string
  visitDate: string
  visitDates?: string[]
  isOverdue?: boolean
  isDueToday?: boolean
}

interface TaskCategory {
  id: string
  name: string
  type: TaskType
  tasks: Task[]
}

const taskTypeConfig: Record<TaskType, { icon: React.ElementType; color: string }> = {
  medication: { icon: Pill, color: "#6366f1" },
  ip_admission: { icon: BedDouble, color: "#0891b2" },
  procedures: { icon: Scissors, color: "#be185d" },
  vaccinations: { icon: Syringe, color: "#059669" },
  radiology: { icon: ScanLine, color: "#7c3aed" },
  follow_up: { icon: PhoneForwarded, color: "#d97706" },
  lab_tests: { icon: TestTubes, color: "#0284c7" },
  referrals: { icon: ArrowRightLeft, color: "#dc2626" },
  obstetrics: { icon: Baby, color: "#db2777" },
}

const statusConfig: Record<TaskStatus, { label: string; bg: string; text: string }> = {
  follow_up: { label: "Follow Up", bg: "#fef3c7", text: "#92400e" },
  visited: { label: "Visited", bg: "#d1fae5", text: "#065f46" },
  booking: { label: "Booking", bg: "#dbeafe", text: "#1e40af" },
  cost_help: { label: "Cost Help", bg: "#fce7f3", text: "#9d174d" },
  second_opinion: { label: "Second Opinion", bg: "#e0e7ff", text: "#3730a3" },
  insurance_loan_pending: { label: "Insurance / Loan Pending", bg: "#ffedd5", text: "#9a3412" },
  waiting_doctor_reports: { label: "Waiting For Doctor / Reports", bg: "#f3e8ff", text: "#6b21a8" },
  couldnt_reach: { label: "Couldn't Reach", bg: "#fee2e2", text: "#991b1b" },
  not_interested: { label: "Not Interested", bg: "#fee2e2", text: "#b91c1c" },
}

const subStatusLabels: Record<string, string> = {
  no_number: "No Number",
  busy: "Busy",
  wrong_number: "Wrong Number",
  invalid_number: "Invalid Number",
  closed_inquiry: "Closed Inquiry",
  switch_off: "Switch Off",
  patient_expired: "Patient Expired",
  insurance_approval_pending: "Insurance Approval Pending",
  loan_approval_pending: "Loan Approval Pending",
  report_pending: "Report Pending",
  doctor_ok_pending: "Doctor OK Pending",
  discount_asked: "Discount Asked",
  waiting_estimate: "Waiting Estimate",
}

function StatusBadge({ status }: { status: TaskStatus }) {
  const cfg = statusConfig[status]
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-[12px] font-bold whitespace-nowrap max-sm:px-2.5 max-sm:py-0.5 max-sm:text-[10px]"
      style={{ backgroundColor: cfg.bg, color: cfg.text }}
    >
      {cfg.label}
    </span>
  )
}

function SubStatusBadge({ subStatus }: { subStatus: SubStatus }) {
  if (!subStatus) return null
  const label = subStatusLabels[subStatus] || subStatus
  return (
    <span className="inline-flex items-center rounded-full bg-[#f8fafc] border border-[#e2e8f0] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b] whitespace-nowrap">
      {label}
    </span>
  )
}

function TaskCheckbox({
  checked,
  disabled,
  onChange,
}: {
  checked: boolean
  disabled?: boolean
  onChange: () => void
}) {
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 disabled:cursor-not-allowed",
        checked
          ? "border-[#16a34a] bg-[#16a34a] text-[#ffffff]"
          : "border-[#cbd5e1] bg-[#ffffff]",
        !disabled && !checked && "hover:border-[#16a34a]"
      )}
    >
      {checked && (
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </button>
  )
}

function TaskRow({
  task,
  checked,
  isVisited,
  onToggle,
  enableRowTapSelect = false,
}: {
  task: Task
  checked: boolean
  isVisited: boolean
  onToggle: (id: string) => void
  enableRowTapSelect?: boolean
}) {
  const relativeDueText = task.relativeDueText ?? getRelativeTime(task.dueDate)
  const isOneDayAgo = relativeDueText === "(1 day ago)"
  const isInTwoDays = relativeDueText === "(in 2 days)"
  const isToday = task.isDueToday || relativeDueText === "(today)"
  const dueDateTone = "text-[#1e293b] font-semibold"
  const relativeTone = isOneDayAgo
    ? "text-[#ef4444]"
    : isToday
      ? "text-[#a16207]"
      : isInTwoDays
        ? "text-[#16a34a]"
        : "text-[#64748b]"
  const compactRelativeDueText = relativeDueText.replace(/[()]/g, "")

  return (
    <div
      onClick={(event) => {
        if (!enableRowTapSelect || isVisited) return
        const target = event.target as HTMLElement
        if (target.closest("button")) return
        onToggle(task.id)
      }}
      className={cn(
        "group flex items-start gap-2.5 pl-4 pr-6 py-3.5 border-b border-[#f1f5f9] transition-colors",
        "max-sm:flex-nowrap max-sm:items-start max-sm:gap-2 max-sm:px-3.5 max-sm:py-3",
        enableRowTapSelect && !isVisited && "max-sm:cursor-pointer",
        isVisited
          ? "bg-[#f0fdf4]"
          : checked
            ? "bg-[#f8fbff]"
            : "bg-[#ffffff] hover:bg-[#fafbfc]"
      )}
    >
      {/* Selection checkbox */}
      <div className="pt-0.5">
        <TaskCheckbox checked={checked} disabled={isVisited} onChange={() => onToggle(task.id)} />
      </div>

      {/* Task + badges */}
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <div className="min-w-0 flex items-center gap-2.5 max-sm:items-start max-sm:justify-between max-sm:gap-2">
          <span
            className={cn(
              "text-[15px] leading-snug max-sm:text-[14px] max-sm:font-semibold text-[#0f172a] truncate max-sm:truncate-none max-sm:whitespace-normal",
              isVisited
                ? "line-through decoration-[#0f172a]/30 font-medium"
                : "font-medium"
            )}
          >
            {task.name}
          </span>
          <div className="shrink-0 flex items-center gap-2 max-sm:justify-end max-sm:pt-0.5">
            <StatusBadge status={task.status} />
          </div>
        </div>

        <div className="hidden max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:gap-x-1.5 max-sm:gap-y-0.5 max-sm:text-[11px] max-sm:leading-tight">
          <span className="font-medium text-[#64748b]">Due:</span>
          <span className="tabular-nums font-medium text-[#1e293b]">{task.dueDate}</span>
          <span className={cn("font-semibold", relativeTone)}>{compactRelativeDueText}</span>
        </div>
      </div>

      {/* Due Date */}
      <div className="ml-auto shrink-0 flex items-center max-sm:hidden">
        <div className="min-w-[160px] text-right max-sm:min-w-0 max-sm:w-full max-sm:text-left">
          <span className="text-[12px] font-semibold text-[#64748b] mr-1">Due:</span>
          <span className={cn("text-[14px] tabular-nums max-sm:text-[13px]", dueDateTone)}>
            {task.dueDate}
          </span>
          <span className={cn("ml-1.5 text-[14px] font-semibold", relativeTone)}>{relativeDueText}</span>
        </div>
      </div>
    </div>
  )
}

function getPrimaryVisitTimestamp(task: Task): number {
  const visitDates = task.visitDates?.length ? task.visitDates : task.visitDate ? [task.visitDate] : []
  if (visitDates.length === 0) return Number.MAX_SAFE_INTEGER
  return Math.min(...visitDates.map((date) => toDateTimestamp(date)))
}

function getPrimaryVisitDate(task: Task): string {
  const visitDates = (task.visitDates?.length ? task.visitDates : task.visitDate ? [task.visitDate] : [])
    .slice()
    .sort((a, b) => toDateTimestamp(a) - toDateTimestamp(b))
  return visitDates[0] ?? "-"
}

function CategorySection({
  category,
  selectedTasks,
  onSelectTask,
  onSelectAll,
  onSelectVisitDate,
  allSelected,
  enableRowTapSelect = false,
}: {
  category: TaskCategory
  selectedTasks: Set<string>
  onSelectTask: (id: string) => void
  onSelectAll: (categoryId: string) => void
  onSelectVisitDate: (taskIds: string[]) => void
  allSelected: boolean
  enableRowTapSelect?: boolean
}) {
  const cfg = taskTypeConfig[category.type]
  const Icon = cfg.icon
  const headerColor = "#3182ce"
  const completedCount = category.tasks.filter((t) => t.status === "visited").length
  const selectableTaskCount = category.tasks.filter((t) => t.status !== "visited").length
  const taskOrder = new Map(category.tasks.map((task, index) => [task.id, index]))

  const tasksByVisitDate = category.tasks.reduce<Record<string, Task[]>>((acc, task) => {
    const visitKey = getPrimaryVisitDate(task)
    if (!acc[visitKey]) acc[visitKey] = []
    acc[visitKey].push(task)
    return acc
  }, {})

  const sortedVisitGroups = Object.keys(tasksByVisitDate)
    .sort((a, b) => toDateTimestamp(a) - toDateTimestamp(b))
    .map((visitDate) => ({
      visitDate,
      tasks: tasksByVisitDate[visitDate].slice().sort((a, b) => {
        const byVisit = getPrimaryVisitTimestamp(a) - getPrimaryVisitTimestamp(b)
        if (byVisit !== 0) return byVisit
        return (taskOrder.get(a.id) ?? 0) - (taskOrder.get(b.id) ?? 0)
      }),
    }))

  return (
    <div className="mx-2 mb-5 overflow-hidden rounded-2xl border border-[#bfdbfe] bg-[#ffffff] shadow-[0_10px_24px_rgba(148,163,184,0.16)] max-sm:mx-1.5">
      {/* Category header */}
      <div className="flex items-center gap-2.5 border-b border-[#bfdbfe] bg-[#f8fbff] px-4 pt-3 pb-1 max-sm:flex-nowrap max-sm:gap-2 max-sm:px-3.5 max-sm:py-2.5">
        <TaskCheckbox
          checked={allSelected}
          disabled={selectableTaskCount === 0}
          onChange={() => onSelectAll(category.id)}
        />
        <Icon className="h-5 w-5 shrink-0" style={{ color: headerColor }} strokeWidth={2.5} />
        <h3 className="min-w-0 flex-1 truncate text-[26px] leading-tight font-extrabold tracking-tight text-[#3182ce] max-sm:text-[15px]">
          {category.name}
        </h3>
        <span className="pt-1 text-[15px] font-semibold text-[#334155] max-sm:pt-0 max-sm:text-[11px] max-sm:whitespace-nowrap">
          Tasks : {category.tasks.length}
        </span>
        {completedCount > 0 && (
          <>
            <span className="h-4 w-px bg-[#64748b]/45 pt-1 max-sm:hidden" />
            <span className="pt-1 text-[15px] font-semibold text-[#16a34a] max-sm:pt-0 max-sm:text-[11px] max-sm:whitespace-nowrap">
              {completedCount} done
            </span>
          </>
        )}
      </div>

      {/* Task rows */}
      <div>
        {sortedVisitGroups.map((group) => {
          const visitSelectableTaskIds = group.tasks
            .filter((task) => task.status !== "visited")
            .map((task) => task.id)
          const allVisitTasksSelected =
            visitSelectableTaskIds.length > 0 && visitSelectableTaskIds.every((id) => selectedTasks.has(id))

          return (
            <div key={`${category.id}-${group.visitDate}`}>
              <div className="flex items-center gap-2.5 bg-[#ffffff] px-4 py-1.5 max-sm:grid max-sm:grid-cols-[20px_1fr] max-sm:items-center max-sm:gap-2 max-sm:px-3.5 max-sm:py-2">
                <TaskCheckbox
                  checked={allVisitTasksSelected}
                  disabled={visitSelectableTaskIds.length === 0}
                  onChange={() => onSelectVisitDate(visitSelectableTaskIds)}
                />
                <div className="h-px flex-1 bg-[#bfdbfe] max-sm:hidden" />
                <div className="mx-2 inline-flex items-center gap-1.5 max-sm:mx-0 max-sm:w-full max-sm:justify-center">
                  <Calendar className="h-3.5 w-3.5 text-[#3182ce]" />
                  <span className="text-[13px] font-semibold text-[#475569] max-sm:text-[12px]">Visit: {group.visitDate}</span>
                </div>
                <div className="h-px flex-1 bg-[#bfdbfe] max-sm:hidden" />
              </div>
              {group.tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  checked={task.status === "visited" || selectedTasks.has(task.id)}
                  isVisited={task.status === "visited"}
                  onToggle={onSelectTask}
                  enableRowTapSelect={enableRowTapSelect}
                />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const initialCategories: TaskCategory[] = [
  {
    id: "obstetrics",
    name: "Obstetrics",
    type: "obstetrics",
    tasks: [
      { id: "ob1", name: "Antenatal Check-up - Week 28", type: "obstetrics", status: "cost_help", subStatus: null, dueDate: "01 Mar 2026", visitDate: "25 Feb 2026", visitDates: ["25 Feb 2026", "27 Feb 2026"] },
      { id: "ob2", name: "Fetal Movement Assessment", type: "obstetrics", status: "waiting_doctor_reports", subStatus: "report_pending", dueDate: "25 Feb 2026", relativeDueText: "(1 day ago)", visitDate: "25 Feb 2026", visitDates: ["25 Feb 2026", "26 Feb 2026"], isOverdue: true },
      { id: "ob3", name: "Growth Scan - Third Trimester", type: "obstetrics", status: "booking", subStatus: null, dueDate: "01 Mar 2026", visitDate: "25 Feb 2026", visitDates: ["25 Feb 2026"] },
      { id: "ob4", name: "Maternal Weight & BP Review", type: "obstetrics", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "25 Feb 2026", visitDates: ["25 Feb 2026", "27 Feb 2026"] },
      { id: "ob5", name: "Anomaly Scan Report Discussion", type: "obstetrics", status: "waiting_doctor_reports", subStatus: "report_pending", dueDate: "01 Mar 2026", visitDate: "27 Feb 2026", visitDates: ["27 Feb 2026"] },
      { id: "ob6", name: "Birth Plan Counseling Session", type: "obstetrics", status: "booking", subStatus: null, dueDate: "01 Mar 2026", visitDate: "27 Feb 2026", visitDates: ["27 Feb 2026"] },
    ],
  },
  {
    id: "ip_admission",
    name: "IP Admission",
    type: "ip_admission",
    tasks: [
      { id: "ip1", name: "PICU Admission - Acute Bronchiolitis", type: "ip_admission", status: "insurance_loan_pending", subStatus: "insurance_approval_pending", dueDate: "25 Feb 2026", relativeDueText: "(1 day ago)", visitDate: "24 Feb 2026", visitDates: ["24 Feb 2026", "26 Feb 2026"], isOverdue: true },
      { id: "ip2", name: "Observation Ward - 24hr Monitoring", type: "ip_admission", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
    ],
  },
  {
    id: "procedures",
    name: "Procedures",
    type: "procedures",
    tasks: [
      { id: "pr1", name: "IV Cannulation & Fluid Administration", type: "procedures", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "pr2", name: "Nebulization - Salbutamol + Ipratropium", type: "procedures", status: "follow_up", subStatus: null, dueDate: "27 Feb 2026", relativeDueText: "(today)", visitDate: "24 Feb 2026", isDueToday: true },
    ],
  },
  {
    id: "vaccinations",
    name: "Vaccinations",
    type: "vaccinations",
    tasks: [
      { id: "v1", name: "Tdap Booster (Pregnancy)", type: "vaccinations", status: "booking", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "v2", name: "Influenza Vaccine", type: "vaccinations", status: "cost_help", subStatus: "discount_asked", dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
    ],
  },
  {
    id: "radiology",
    name: "Radiology",
    type: "radiology",
    tasks: [
      { id: "r1", name: "USG NT/NB Scan (Nuchal translucency/Nasal bone)", type: "radiology", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "r2", name: "USG Growth Scan with Doppler", type: "radiology", status: "follow_up", subStatus: null, dueDate: "25 Feb 2026", relativeDueText: "(1 day ago)", visitDate: "24 Feb 2026", isOverdue: true },
      { id: "r3", name: "Chest X-Ray PA View", type: "radiology", status: "waiting_doctor_reports", subStatus: "doctor_ok_pending", dueDate: "01 Mar 2026", visitDate: "24 Feb 2026", visitDates: ["24 Feb 2026", "26 Feb 2026", "27 Feb 2026"], isOverdue: true },
    ],
  },
  {
    id: "follow_up_cat",
    name: "Follow Up",
    type: "follow_up",
    tasks: [
      { id: "fu1", name: "Post-Discharge Follow Up - Day 7", type: "follow_up", status: "couldnt_reach", subStatus: "switch_off", dueDate: "01 Mar 2026", visitDate: "24 Feb 2026", isOverdue: true },
      { id: "fu2", name: "Medication Compliance Check", type: "follow_up", status: "follow_up", subStatus: null, dueDate: "27 Feb 2026", relativeDueText: "(today)", visitDate: "24 Feb 2026", isDueToday: true },
    ],
  },
  {
    id: "lab_tests",
    name: "Lab Tests",
    type: "lab_tests",
    tasks: [
      { id: "l1", name: "Double Marker Test", type: "lab_tests", status: "booking", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "l2", name: "Urine Culture & Sensitivity", type: "lab_tests", status: "couldnt_reach", subStatus: "no_number", dueDate: "01 Mar 2026", visitDate: "24 Feb 2026", isOverdue: true },
      { id: "l3", name: "CBC with Differential", type: "lab_tests", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "l4", name: "CRP & Blood Culture", type: "lab_tests", status: "waiting_doctor_reports", subStatus: "report_pending", dueDate: "01 Mar 2026", visitDate: "24 Feb 2026", isOverdue: true },
    ],
  },
  {
    id: "referrals",
    name: "Referrals",
    type: "referrals",
    tasks: [
      { id: "ref1", name: "Pulmonology Consult - Dr. Mehta", type: "referrals", status: "second_opinion", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026", isOverdue: true },
      { id: "ref2", name: "Nutritionist Referral - Diet Plan", type: "referrals", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
    ],
  },
  {
    id: "medication",
    name: "Medication/Pharmacy",
    type: "medication",
    tasks: [
      { id: "m1", name: "Tablet Pantop (40 mg)", type: "medication", status: "booking", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "m2", name: "Tablet Back Up SR 300", type: "medication", status: "follow_up", subStatus: null, dueDate: "27 Feb 2026", relativeDueText: "(today)", visitDate: "24 Feb 2026", isDueToday: true },
      { id: "m3", name: "Capsule Lumia 60 K", type: "medication", status: "visited", subStatus: null, dueDate: "01 Mar 2026", visitDate: "24 Feb 2026" },
      { id: "m4", name: "Injection Proluton Depot (500 mg)", type: "medication", status: "couldnt_reach", subStatus: "busy", dueDate: "01 Mar 2026", visitDate: "24 Feb 2026", isOverdue: true },
    ],
  },
]

interface TaskListProps {
  onSelectionCountChange?: (count: number) => void
  bulkActionSignal?: {
    action: TaskBulkAction
    requestId: number
  } | null
  onBulkActionApplied?: () => void
  deleteSignal?: {
    requestId: number
  } | null
  onDeleteApplied?: () => void
}

export type TaskBulkAction =
  | "schedule_appointment"
  | "complete_appointment"
  | "follow_up"
  | "not_interested"

const actionToStatusMap: Record<TaskBulkAction, { status: TaskStatus; subStatus: SubStatus }> = {
  schedule_appointment: { status: "booking", subStatus: null },
  complete_appointment: { status: "visited", subStatus: null },
  follow_up: { status: "follow_up", subStatus: null },
  not_interested: { status: "not_interested", subStatus: null },
}

export function TaskList({
  onSelectionCountChange,
  bulkActionSignal,
  onBulkActionApplied,
  deleteSignal,
  onDeleteApplied,
}: TaskListProps) {
  const isMobile = useIsMobile()
  const [categories, setCategories] = useState<TaskCategory[]>(initialCategories)
  const [selectedTasks, setSelectedTasks] = useState<Set<string>>(() => new Set())
  const handledActionRequestRef = useRef<number | null>(null)
  const handledDeleteRequestRef = useRef<number | null>(null)
  const taskLookup = useMemo(
    () =>
      new Map(
        categories.flatMap((category) =>
          category.tasks.map((task) => [task.id, task] as const)
        )
      ),
    [categories]
  )

  useEffect(() => {
    onSelectionCountChange?.(selectedTasks.size)
  }, [onSelectionCountChange, selectedTasks.size])

  useEffect(() => {
    if (!bulkActionSignal) return
    if (handledActionRequestRef.current === bulkActionSignal.requestId) return
    handledActionRequestRef.current = bulkActionSignal.requestId

    if (selectedTasks.size === 0) {
      onBulkActionApplied?.()
      return
    }

    const actionPayload = actionToStatusMap[bulkActionSignal.action]
    const selectedTaskIds = new Set(selectedTasks)

    setCategories((prev) =>
      prev.map((category) => ({
        ...category,
        tasks: category.tasks.map((task) =>
          selectedTaskIds.has(task.id)
            ? { ...task, status: actionPayload.status, subStatus: actionPayload.subStatus }
            : task
        ),
      }))
    )
    setSelectedTasks(new Set())
    onBulkActionApplied?.()
  }, [bulkActionSignal, onBulkActionApplied, selectedTasks])

  useEffect(() => {
    if (!deleteSignal) return
    if (handledDeleteRequestRef.current === deleteSignal.requestId) return
    handledDeleteRequestRef.current = deleteSignal.requestId

    if (selectedTasks.size === 0) {
      onDeleteApplied?.()
      return
    }

    const selectedTaskIds = new Set(selectedTasks)
    setCategories((prev) =>
      prev
        .map((category) => ({
          ...category,
          tasks: category.tasks.filter((task) => !selectedTaskIds.has(task.id)),
        }))
        .filter((category) => category.tasks.length > 0)
    )
    setSelectedTasks(new Set())
    onDeleteApplied?.()
  }, [deleteSignal, onDeleteApplied, selectedTasks])

  const selectTask = (taskId: string) => {
    const task = taskLookup.get(taskId)
    if (!task || task.status === "visited") return

    const willSelect = !selectedTasks.has(taskId)
    setSelectedTasks((prev) => {
      const next = new Set(prev)
      if (willSelect) next.add(taskId)
      else next.delete(taskId)
      return next
    })
  }

  const toggleTaskSelectionByIds = (taskIds: string[]) => {
    if (taskIds.length === 0) return
    const uniqueTaskIds = Array.from(new Set(taskIds)).filter((id) => taskLookup.get(id)?.status !== "visited")
    if (uniqueTaskIds.length === 0) return

    const allSelectedForIds = uniqueTaskIds.every((id) => selectedTasks.has(id))
    const willSelectAll = !allSelectedForIds

    setSelectedTasks((prev) => {
      const next = new Set(prev)
      if (willSelectAll) {
        uniqueTaskIds.forEach((id) => next.add(id))
      } else {
        uniqueTaskIds.forEach((id) => next.delete(id))
      }
      return next
    })
  }

  const selectAllInCategory = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId)
    if (!cat) return
    toggleTaskSelectionByIds(cat.tasks.filter((task) => task.status !== "visited").map((task) => task.id))
  }

  const selectAllInVisitDate = (taskIds: string[]) => {
    toggleTaskSelectionByIds(taskIds)
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* Scrollable task categories */}
      <div className="flex-1 overflow-y-auto bg-[#f8fafc]">
        <div className="py-3">
          {categories.map((cat) => {
            const selectableIds = cat.tasks
              .filter((task) => task.status !== "visited")
              .map((task) => task.id)
            const allSelected =
              selectableIds.length > 0 &&
              selectableIds.every((id) => selectedTasks.has(id))
            return (
              <CategorySection
                key={cat.id}
                category={cat}
                selectedTasks={selectedTasks}
                onSelectTask={selectTask}
                onSelectAll={selectAllInCategory}
                onSelectVisitDate={selectAllInVisitDate}
                allSelected={allSelected}
                enableRowTapSelect={isMobile}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
