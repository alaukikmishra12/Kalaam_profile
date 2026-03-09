"use client"

import { useState, type ElementType } from "react"
import { Header } from "@/components/dashboard/header"
import { PatientSidebar } from "@/components/dashboard/patient-sidebar"
import { TaskList, type TaskBulkAction } from "@/components/dashboard/task-list"
import { CallHistory } from "@/components/call-history"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import {
  ArrowRightLeft,
  CalendarDays,
  CheckCircle2,
  CircleX,
  FileText,
  ListTodo,
  PenLine,
  PhoneCall,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react"

const patientData = {
  name: "Neha Singh",
  uhid: "PA12193",
  age: 32,
  gender: "Female",
  phone: "9911606692",
  lastVisit: "24 Feb 2026",
  trimester: 1,
  edd: "25-Sep-2026",
  doctor: {
    name: "Divya Aggarwal",
    specialty: "Obs&gynae",
  },
  callSummary: {
    status: "Not Connected",
    coordinator: "Admin",
    outcome: "Follow up",
    calledAt: "11 Feb 2026 \u2022 12.34",
    followUpAt: "28 Feb 2026 \u2022 12.34",
    remarks: "Rnr follow up needed",
  },
  pregnancyTags: ["Pregnancy: Confirmed", "EMP: 2 months"],
  pregnancyEvidence: [
    "Trimester set to T3 based on GA and advised 'Usg growth scan with dopplers'",
    "GA computed from LMP 27~Jul-2025, confirms GA by LMP: 28w 6d",
    "Bilateral wheeze noted during respiratory assessment on admission",
    "SpO2 levels dropped to 95% requiring supplemental oxygen therapy",
    "Heart rate elevated at 150 bpm - continuous cardiac monitoring initiated",
  ],
  assignment: {
    uploadedBy: "Sahil",
    assignedTo: "Kshitiz",
  },
  lmp: "18-Dec-2025",
  g: 1,
  p: 1,
}

const updateActionOptions: Array<{
  id: TaskBulkAction
  title: string
  description: string
  icon: ElementType
  borderColor: string
  iconBg: string
  iconColor: string
  selectedStyle: string
}> = [
    {
      id: "schedule_appointment",
      title: "Schedule Appointment",
      description: "Move tasks into booking stage",
      icon: CalendarDays,
      borderColor: "border-[#bfdbfe]",
      iconBg: "bg-[#eff6ff]",
      iconColor: "text-[#2563eb]",
      selectedStyle: "border-[#2563eb] bg-[#f5f9ff] ring-2 ring-[#bfdbfe]",
    },
    {
      id: "complete_appointment",
      title: "Complete Appointment",
      description: "Mark as visited and close cycle",
      icon: CheckCircle2,
      borderColor: "border-[#bbf7d0]",
      iconBg: "bg-[#ecfdf3]",
      iconColor: "text-[#16a34a]",
      selectedStyle: "border-[#16a34a] bg-[#f0fdf4] ring-2 ring-[#bbf7d0]",
    },
    {
      id: "follow_up",
      title: "Follow Up",
      description: "Queue for next contact",
      icon: RotateCcw,
      borderColor: "border-[#e9d5ff]",
      iconBg: "bg-[#faf5ff]",
      iconColor: "text-[#9333ea]",
      selectedStyle: "border-[#9333ea] bg-[#fbf7ff] ring-2 ring-[#e9d5ff]",
    },
    {
      id: "not_interested",
      title: "Not Interested",
      description: "Close as not interested",
      icon: CircleX,
      borderColor: "border-[#fecdd3]",
      iconBg: "bg-[#fff1f2]",
      iconColor: "text-[#e11d48]",
      selectedStyle: "border-[#e11d48] bg-[#fff5f6] ring-2 ring-[#fecdd3]",
    },
  ]

export default function DashboardPage() {
  const [currentIndex] = useState(8)
  const totalCount = 166
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("tasks")
  const [selectedTaskCount, setSelectedTaskCount] = useState(0)
  const [isActionDrawerOpen, setIsActionDrawerOpen] = useState(false)
  const [selectedBulkAction, setSelectedBulkAction] = useState<TaskBulkAction | null>(null)
  const [bulkActionSignal, setBulkActionSignal] = useState<{ action: TaskBulkAction; requestId: number } | null>(null)

  const openActionDrawer = () => {
    if (selectedTaskCount === 0) return
    setSelectedBulkAction(null)
    setIsActionDrawerOpen(true)
  }

  const closeActionDrawer = () => {
    setIsActionDrawerOpen(false)
    setSelectedBulkAction(null)
  }

  const applySelectedAction = () => {
    if (!selectedBulkAction || selectedTaskCount === 0) return
    setBulkActionSignal({ action: selectedBulkAction, requestId: Date.now() })
    closeActionDrawer()
  }

  return (
    <div className="flex h-screen flex-col bg-background overflow-hidden">
      <Header
        currentIndex={currentIndex}
        totalCount={totalCount}
        onPrev={() => { }}
        onNext={() => { }}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex flex-1 overflow-hidden">
        <PatientSidebar
          patient={patientData}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 flex flex-col min-h-0 overflow-hidden bg-background min-w-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-1 flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#e2e8f0] bg-[#ffffff] px-4 py-2.5 lg:px-6">
              <TabsList className="h-9 bg-secondary rounded-lg p-0.5 lg:h-10 lg:p-1">
                <TabsTrigger value="prescription" className="gap-1 rounded-md px-3 text-sm data-[state=active]:bg-[#1a3a5c] data-[state=active]:text-[#ffffff] text-muted-foreground lg:gap-1.5 lg:px-4">
                  <FileText className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                  <span className="max-sm:hidden">Prescription</span>
                  <span className="sm:hidden">Rx</span>
                </TabsTrigger>
                <TabsTrigger value="tasks" className="gap-1 rounded-md px-3 text-sm data-[state=active]:bg-[#1a3a5c] data-[state=active]:text-[#ffffff] text-muted-foreground lg:gap-1.5 lg:px-4">
                  <ListTodo className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                  Tasks
                </TabsTrigger>
                <TabsTrigger value="call_history" className="gap-1 rounded-md px-3 text-sm data-[state=active]:bg-[#1a3a5c] data-[state=active]:text-[#ffffff] text-muted-foreground lg:gap-1.5 lg:px-4">
                  <PhoneCall className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                  <span className="max-sm:hidden">Call History</span>
                  <span className="sm:hidden">Calls</span>
                </TabsTrigger>
              </TabsList>
              {activeTab === "tasks" && (
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={selectedTaskCount === 0}
                    onClick={openActionDrawer}
                    className={cn(
                      "gap-1.5 text-[12px] h-8 px-3 border-[#e2e8f0]",
                      selectedTaskCount > 0
                        ? "text-[#1a3a5c] bg-[#f8fbff] hover:bg-[#1a3a5c]"
                        : "text-[#94a3b8] bg-[#ffffff] cursor-not-allowed"
                    )}
                  >
                    <PenLine className="h-3.5 w-3.5" />
                    <span className="max-sm:hidden">Update</span>
                    <span className="sm:hidden">Update</span>
                    {selectedTaskCount > 0 && (
                      <span className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-[#dbeafe] px-1.5 text-[10px] font-bold text-[#1e40af]">
                        {selectedTaskCount}
                      </span>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    disabled={selectedTaskCount === 0}
                    className={`gap-1.5 text-[12px] h-8 px-3 ${selectedTaskCount > 0
                        ? "bg-[#ef4444] text-[#ffffff] hover:bg-[#dc2626]"
                        : "bg-[#fecaca] text-[#7f1d1d] hover:bg-[#fecaca] opacity-70 cursor-not-allowed"
                      }`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="max-sm:hidden">Delete</span>
                    <span className="sm:hidden">Del</span>
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1.5 text-[#475569] border-[#e2e8f0] text-[12px] h-8 px-3 hover:bg-[#1a3a5c]">
                    <ArrowRightLeft className="h-3.5 w-3.5" />
                    <span className="max-sm:hidden">Transfer Task</span>
                    <span className="sm:hidden">Transfer</span>
                  </Button>
                  <Button size="sm" className="gap-1.5 bg-[#1a3a5c] text-[#ffffff] hover:bg-[#2b4a6c] text-[12px] h-8 px-3">
                    <Plus className="h-3.5 w-3.5" />
                    <span className="max-sm:hidden">Add Task</span>
                    <span className="sm:hidden">Add</span>
                  </Button>
                </div>
              )}
            </div>

            <TabsContent value="prescription" className="flex-1 flex flex-col min-h-0 overflow-y-auto px-4 py-4 lg:px-6">
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <p className="text-sm">Prescription content will appear here</p>
              </div>
            </TabsContent>

            <TabsContent value="tasks" className="flex-1 flex flex-col min-h-0 overflow-hidden">
              <TaskList
                onSelectionCountChange={setSelectedTaskCount}
                bulkActionSignal={bulkActionSignal}
                onBulkActionApplied={() => setBulkActionSignal(null)}
              />
            </TabsContent>

            <TabsContent value="call_history" className="flex-1 flex flex-col min-h-0 overflow-y-auto px-4 py-4 lg:px-6">
              <CallHistory />
            </TabsContent>
          </Tabs>

          <Sheet open={isActionDrawerOpen} onOpenChange={(open) => (open ? setIsActionDrawerOpen(true) : closeActionDrawer())}>
            <SheetContent
              side="right"
              className="w-[min(92vw,420px)] border-l border-[#dbe2ea] bg-[#f8fafc] p-0 data-[state=open]:duration-300 data-[state=closed]:duration-200"
            >
              <div className="flex h-full flex-col">
                <SheetHeader className="gap-1 border-b border-[#dbe2ea] bg-[#1a3a5c] px-5 py-4 text-left">
                  <SheetTitle className="text-[22px] font-extrabold tracking-tight text-[#ffffff]">Select Action</SheetTitle>
                  <SheetDescription className="text-[12px] font-medium text-[#cbd5e1]">
                    {selectedTaskCount} selected {selectedTaskCount === 1 ? "task" : "tasks"}
                  </SheetDescription>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-4">
                  <div className="grid grid-cols-2 gap-3">
                    {updateActionOptions.map((option) => {
                      const Icon = option.icon
                      const isSelected = selectedBulkAction === option.id

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedBulkAction(option.id)}
                          className={cn(
                            "group rounded-2xl border bg-[#ffffff] px-3 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(15,23,42,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd]",
                            option.borderColor,
                            isSelected && option.selectedStyle
                          )}
                        >
                          <span className={cn("mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-xl", option.iconBg)}>
                            <Icon className={cn("h-5 w-5", option.iconColor)} />
                          </span>
                          <p className="text-[14px] font-bold leading-tight text-[#0f172a]">{option.title}</p>
                          <p className="mt-1 text-[11px] leading-snug text-[#64748b]">{option.description}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <SheetFooter className="border-t border-[#dbe2ea] bg-[#ffffff] p-4">
                  <div className="grid w-full grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={closeActionDrawer}
                      className="h-10 border-[#cbd5e1] text-[13px] font-semibold text-[#334155] hover:bg-[#f8fafc]"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      onClick={applySelectedAction}
                      disabled={!selectedBulkAction || selectedTaskCount === 0}
                      className="h-10 bg-[#1a3a5c] text-[13px] font-semibold text-[#ffffff] hover:bg-[#2a4f77] disabled:bg-[#cbd5e1] disabled:text-[#64748b]"
                    >
                      Update Tasks
                    </Button>
                  </div>
                </SheetFooter>
              </div>
            </SheetContent>
          </Sheet>
        </main>
      </div>
    </div>
  )
}
