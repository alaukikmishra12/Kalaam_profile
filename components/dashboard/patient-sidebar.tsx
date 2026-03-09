"use client"

import {
  Phone,
  Copy,
  Calendar,
  Activity,
  User,
  ChevronDown,
  ChevronUp,
  Brain,
  AlertTriangle,
  ShieldAlert,
  Stethoscope,
  HeartPulse,
  Wind,
  Droplets,
  Shield,
  X,
  FileText,
  Cross,
  TrendingUp,
  Scissors,
  Lightbulb,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface PatientData {
  name: string
  uhid: string
  age: number
  gender: string
  phone: string
  lastVisit: string
  trimester: number
  edd: string
  doctor: {
    name: string
    specialty: string
  }
  callSummary: {
    status: string
    coordinator: string
    outcome: string
    calledAt: string
    followUpAt: string
    remarks: string
  }
  pregnancyTags: string[]
  pregnancyEvidence: string[]
  assignment: {
    uploadedBy: string
    assignedTo: string
  }
  lmp: string
  g: number
  p: number
}

/* ── Inline SVG icons ─────────────────────────────────────────────── */
const CopyIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)
const PhoneIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.23h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.12 6.12l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)
const CalIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)
const ShieldIcon = () => (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)
const StarIcon = () => (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

/* ── Chip component ───────────────────────────────────────────────── */
function Chip({ dot, label }: { dot: string; label: string }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "5px",
      fontSize: "10px", fontWeight: 600, letterSpacing: "0.02em",
      padding: "3px 9px", borderRadius: "99px",
      background: "rgba(255,255,255,0.07)",
      border: "1px solid rgba(255,255,255,0.13)",
      color: "#cbd5e1",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: dot, flexShrink: 0 }} />
      {label}
    </span>
  )
}

/* ── Section header ───────────────────────────────────────────────── */
function SectionHeader({
  icon: Icon,
  title,
  expandable = false,
  expanded = false,
  onToggle,
}: {
  icon: React.ElementType
  title: string
  expandable?: boolean
  expanded?: boolean
  onToggle?: () => void
}) {
  const Wrapper = expandable ? "button" : "div"
  return (
    <Wrapper
      onClick={expandable ? onToggle : undefined}
      className={cn(
        "flex items-center gap-2  w-full mb-3 mt-1",
        expandable && "cursor-pointer group"
      )}
    >
      <Icon className="h-4 w-4 shrink-0 text-[#0369a1]" />
      <span className="text-[17px] font-extrabold texl-2xl tracking-wide text-[#223e7e]">
        {title}
      </span>
      <div className="flex-1 h-px bg-[#cbd5e1] ml-1" />
      {expandable && (
        expanded
          ? <ChevronUp className="h-3.5 w-3.5 text-[#94a3b8] shrink-0 group-hover:text-[#475569] transition-colors" />
          : <ChevronDown className="h-3.5 w-3.5 text-[#94a3b8] shrink-0 group-hover:text-[#475569] transition-colors" />
      )}
    </Wrapper>
  )
}

/* ── Static data ──────────────────────────────────────────────────── */
const clinicalIntelligence = [
  { text: "Acute bilateral wheeze", severity: "high" as const, icon: Wind },
  { text: "Low SpO2 (95%)", severity: "high" as const, icon: Droplets },
  { text: "Tachycardia (pulse 150)", severity: "high" as const, icon: HeartPulse },
  { text: "Oxygen and IVF advised", severity: "medium" as const, icon: Activity },
  { text: "IV Ceftriaxone ordered", severity: "medium" as const, icon: Stethoscope },
  { text: "Chest X-ray and infection work-up planned", severity: "medium" as const, icon: Stethoscope },
]

const possibleSymptoms = ["Cough", "Cold", "Wheezing", "Low Oxygen Saturation", "Tachycardia"]

const riskFactors = [
  { label: "Wheezing", level: "high" as const },
  { label: "Infection Risk", level: "high" as const },
  { label: "Hypoxia", level: "critical" as const },

]


const badges = [
  {
    label: "Critical Risk",
    icon: <Shield className="h-3 w-3" />,
    bg: "bg-rose-50",
    border: "border-rose-200",
    iconColor: "text-rose-700",
    textColor: "text-rose-700",
    glow: "shadow-rose-900/10",
    dot: "bg-rose-500",
  },
  {
    label: "IP Potential",
    icon: <Lightbulb className="h-3 w-3" />,
    bg: "bg-violet-50",
    border: "border-violet-200",
    iconColor: "text-violet-700",
    textColor: "text-violet-700",
    glow: "shadow-violet-900/10",
    dot: "bg-violet-500",
  },
  {
    label: "Surgical",
    icon: <Scissors className="h-3 w-3" />,
    bg: "bg-cyan-50",
    border: "border-cyan-200",
    iconColor: "text-cyan-700",
    textColor: "text-cyan-700",
    glow: "shadow-cyan-900/10",
    dot: "bg-cyan-500",
  },
  {
    label: "High Revenue",
    icon: <TrendingUp className="h-3 w-3" />,
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    iconColor: "text-emerald-700",
    textColor: "text-emerald-700",
    glow: "shadow-emerald-900/10",
    dot: "bg-emerald-500",
  },
];
/* ── Main component ── */
export function PatientSidebar({ patient, open, onClose }: { patient: PatientData; open?: boolean; onClose?: () => void }) {
  const [evidenceExpanded, setEvidenceExpanded] = useState(false)
  const [clinicalExpanded, setClinicalExpanded] = useState(true)
  const [callExpanded, setCallExpanded] = useState(true)
  const [prescriptionExpanded, setPrescriptionExpanded] = useState(true)
  const [copied, setCopied] = useState<"uhid" | "phone" | null>(null)

  // Derived
  const initials = patient.name.split(" ").map(n => n[0]).slice(0, 2).join("")

  function copy(text: string, key: "uhid" | "phone") {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-[#000000]/40 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={cn(
          "w-[420px] shrink-0 overflow-y-auto bg-[#ffffff] border-r border-[#e2e8f0] flex flex-col",
          "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-50 max-lg:w-[380px] max-lg:shadow-2xl max-lg:transition-transform max-lg:duration-300",
          open === false && "max-lg:-translate-x-full",
          open === true && "max-lg:translate-x-0",
          open === undefined && "max-lg:-translate-x-full"
        )}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 lg:hidden flex h-7 w-7 items-center justify-center rounded-full bg-[#ffffff]/80 hover:bg-[#ffffff] text-foreground shadow"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>

        {/* ===== PATIENT PROFILE CARD ===== */}
        <div className="bg-gradient-to-b from-[#3f6f9e] via-[#2f5f8f] to-[#254e77] border-b border-[#86b6dd]/35 px-4 pt-4  shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_18px_rgba(8,36,62,0.24)]">

          {/* === ROW 1: Name + UHID with copy === */}
          <div className="flex items-center gap-2 mb-2  pl-2">
            <h2 className="text-[27px] font-extrabold text-[#f8fcff] leading-tight tracking-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]">
              {patient.name}
            </h2>
            <span className="inline-flex items-center gap-1 text-[13px] font-mono font-bold text-[#f8fcff] bg-[#0b5f8a]/95 rounded-full px-2 py-0.5 border border-[#9dd2f1]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_6px_rgba(2,22,40,0.25)]">
              {patient.uhid}
              <button className="text-[#d7edff]/85 hover:text-[#ffffff] transition-colors" aria-label="Copy UHID">
                <Copy className="h-3 w-3" />
              </button>
            </span>
          </div>

          {/* === ROW 2: Demographics + Phone === */}
          <div className="flex items-center gap-2 mb-2.5 text-[14px] pl-2">
            <span className="font-bold text-[#f8fcff]">{patient.age}y</span>
            <span className="text-[#d0e5f7]">|</span>
            <span className="font-semibold text-[#e8f3fb]">{patient.gender}</span>
            <span className="text-[#bbd6eb] mx-1">|</span>
            <Phone className="h-4 w-4 text-[#9fdcff]" />
            <span className="font-mono text-[14px] font-semibold tracking-wide text-[#f8fcff]">{patient.phone}</span>
            <button className="text-[#c9e6fb]/85 hover:text-[#f8fcff] transition-colors" aria-label="Copy phone">
              <Copy className="h-3 w-3" />
            </button>
          </div>

          {/* === ROW 3: Doctor Card with Medical Plus (Red) === */}
          <div className="flex items-center gap-2.5 bg-[#ffffff]/10 rounded-2xl px-2.5 py-2 mb-2.5 border border-[#c5def1]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[1px]">
            <div className="flex items-center justify-center h-9 w-9 rounded-full bg-red-700 shrink-0 shadow-[0_4px_10px_rgba(127,29,29,0.38)]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="6.5" y="2" width="3" height="12" rx="1.5" fill="white" />
                <rect x="2" y="6.5" width="12" height="3" rx="1.5" fill="white" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-bold text-[#f8fcff] leading-tight">
                Dr. {patient.doctor.name}
              </p>
              <p className="text-[14px] text-[#ffffff] font-semibold">{patient.doctor.specialty}</p>
            </div>
            <div className="text-right shrink-0 rounded-md px-2 py-0.5">
              <p className="text-[12px] tracking-[0.08em] text-[#e3f2ff] pr-2 font-semibold ">Last Visit</p>
              <p className="mt-0.5 inline-flex items-center rounded-full border border-[#9dd7fb]/45 bg-[#0b4f74]/65 px-2 py-0.5 text-[12px] font-extrabold text-[#ffffff] shadow-[0_1px_4px_rgba(5,29,46,0.35)]">
                {patient.lastVisit}
              </p>
            </div>
          </div>

          {/* === ROW 4: Medical Tags - All solid sky blue === */}
          {/* <div className="flex flex-wrap gap-1.5 my-3">
            <span className="inline-flex items-center whitespace-nowrap rounded-full bg-gradient-to-b from-[#f8fdff] via-[#ecf8ff] to-[#ddf1ff] px-3 py-0.5 text-[12px] font-extrabold tracking-[0.01em] text-[#0b4b6f] border border-[#b6e2fb] ring-1 ring-[#ffffff]/70 shadow-[0_1px_0_rgba(255,255,255,0.7),0_4px_12px_rgba(3,30,48,0.3)]">
              T{patient.trimester}
            </span>
            <span className="inline-flex items-center whitespace-nowrap rounded-full bg-gradient-to-b from-[#f8fdff] via-[#ecf8ff] to-[#ddf1ff] px-3 py-0.5 text-[12px] font-extrabold tracking-[0.01em] text-[#0b4b6f] border border-[#b6e2fb] ring-1 ring-[#ffffff]/70 shadow-[0_1px_0_rgba(255,255,255,0.7),0_4px_12px_rgba(3,30,48,0.3)]">
              EDD: {patient.edd}
            </span>
            <span className="inline-flex items-center whitespace-nowrap rounded-full bg-gradient-to-b from-[#f8fdff] via-[#ecf8ff] to-[#ddf1ff] px-3 py-0.5 text-[12px] font-extrabold tracking-[0.01em] text-[#0b4b6f] border border-[#b6e2fb] ring-1 ring-[#ffffff]/70 shadow-[0_1px_0_rgba(255,255,255,0.7),0_4px_12px_rgba(3,30,48,0.3)]">
              LMP: {patient.lmp}
            </span>
          </div> */}

          {/* === ROW 5: Status badges === */}

        </div>

        {/* ===== SCROLLABLE CONTENT ===== */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">

          <div className="flex flex-wrap gap-1.5">
            {badges.map(({ label, icon, bg, border, iconColor, textColor, glow, dot }) => (
              <span
                key={label}
                className={`
            inline-flex items-center gap-1.5
            rounded-full
            ${bg}
            px-2.5 py-1
            text-[11px] font-bold tracking-wide
            ${textColor}
            shadow-[0_1px_2px_rgba(15,23,42,0.08)] ${glow}
            border ${border}
            transition-colors duration-200

            cursor-default select-none
          `}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${dot} shadow-[0_0_0_2px_rgba(255,255,255,0.75)] animate-[pulse_1.9s_ease-in-out_infinite]`} />

                <span className={iconColor}>{icon}</span>

                {label}
              </span>
            ))}
          </div>

          {/* --- Assignment Details --- */}
          <div className="">
            <SectionHeader icon={User} title="Assignment Details" />
            <div className="flex space-between justify-between mx-4">
              <div>
                <p className="text-[13px] text-[#64748b] texl-2xl tracking-wider font-semibold ">Uploaded By</p>
                <p className="text-[16px] font-bold text-[#0f172a]">{patient.assignment.uploadedBy}</p>
              </div>
              <div>
                <p className="text-[13px] text-[#64748b] texl-2xl tracking-wider font-semibold ">Assigned To</p>
                <p className="text-[16px] font-bold text-[#0f172a]">{patient.assignment.assignedTo}</p>
              </div>
            </div>
          </div>

          {/* --- Last Call Summary --- */}
          <div>
            <SectionHeader
              icon={Phone}
              title="Last Call Summary"
              expandable
              expanded={callExpanded}
              onToggle={() => setCallExpanded(!callExpanded)}
            />
            {callExpanded && (
              <div>
                {[
                  { label: "Call Status", value: patient.callSummary.status },
                  { label: "Coordinator", value: patient.callSummary.coordinator },
                  { label: "Outcome", value: patient.callSummary.outcome, isOutcome: true },
                  { label: "Called at", value: patient.callSummary.calledAt },
                  { label: "Follow up at", value: patient.callSummary.followUpAt },
                  { label: "Remarks", value: patient.callSummary.remarks },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-2 border-b border-[#f1f5f9] last:border-0">
                    <span className="text-[14px] font-bold text-[#475569]">{row.label}</span>
                    {row.isOutcome ? (
                      <span className="inline-flex items-center rounded-full border border-[#bfdbfe] bg-[#dbeafe] px-2.5 py-0.5 text-[13px] font-normal text-[#1d4ed8]">
                        {row.value}
                      </span>
                    ) : (
                      <span className="text-[14px] font-normal text-[#0f172a] text-right">
                        {row.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* --- Prescription Details --- */}
          <div>
            <SectionHeader
              icon={FileText}
              title="Prescription Details"
              expandable
              expanded={prescriptionExpanded}
              onToggle={() => setPrescriptionExpanded(!prescriptionExpanded)}

            />
            {prescriptionExpanded && (
              <div>
                <p className="text-[14px] font-bold text-[#1e293b] mb-2">Pregnancy Tags</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {patient.pregnancyTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[13px] font-semibold text-[#0369a1] border border-[#7dd3fc] rounded-full px-3 py-1 bg-[#f0f9ff]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-[14px] font-bold text-[#1e293b] mb-2">Pregnancy Evidence</p>
                <div className="space-y-1.5">
                  {(evidenceExpanded ? patient.pregnancyEvidence : patient.pregnancyEvidence.slice(0, 2)).map((ev, i) => (
                    <div key={i} className="flex items-start gap-2 py-0.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0ea5e9] shrink-0" />
                      <p className="text-[14px] leading-relaxed text-[#334155]">{ev}</p>
                    </div>
                  ))}
                  {patient.pregnancyEvidence.length > 2 && (
                    <button
                      className="text-[13px] hidden font-semibold text-[#3182ce] hover:underline flex items-center gap-1 mt-1"
                      onClick={() => setEvidenceExpanded(!evidenceExpanded)}
                    >
                      {evidenceExpanded ? "Show less" : `Show ${patient.pregnancyEvidence.length - 2} more`}
                      {evidenceExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* --- Clinical Intelligence --- */}
          <div>
            <SectionHeader
              icon={Brain}
              title="Clinical Intelligence"
              expandable
              expanded={clinicalExpanded}
              onToggle={() => setClinicalExpanded(!clinicalExpanded)}
            />
            {clinicalExpanded && (
              <div>
                {clinicalIntelligence.map((item, i) => {
                  const ItemIcon = item.icon
                  const isHigh = item.severity === "high"
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 py-2 border-b border-[#f1f5f9] last:border-0"
                    >
                      <ItemIcon
                        className="h-4 w-4 shrink-0"
                        style={{ color: isHigh ? "#1a3a5c" : "#64748b" }}
                      />
                      <span className={cn(
                        "text-[14px] flex-1 leading-snug",
                        isHigh ? "font-bold text-[#0f172a]" : "font-medium text-[#334155]"
                      )}>
                        {item.text}
                      </span>
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: isHigh ? "#dc2626" : "#22c55e" }}
                      />
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* --- Possible Symptoms --- */}
          <div>
            <SectionHeader icon={Stethoscope} title="Possible Symptoms" />
            <div className="flex flex-wrap gap-1.5">
              {possibleSymptoms.map((symptom) => (
                <span
                  key={symptom}
                  className="text-[13px] font-semibold text-[#0c4a6e] border border-[#bae6fd] rounded-full px-3 py-1 bg-[#f0f9ff]"
                >
                  {symptom}
                </span>
              ))}
            </div>
          </div>

          {/* --- Risk Factors --- */}
          <div>
            <SectionHeader icon={ShieldAlert} title="Risk Factors" />
            <div className="flex flex-wrap gap-2">
              {riskFactors.map((rf) => {
                const isCritical = rf.level === "critical"
                return (
                  <span
                    key={rf.label}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-bold",
                      isCritical
                        ? "bg-[#dc2626] text-[#ffffff]"
                        : "bg-[#fef2f2] text-[#dc2626] border border-[#fecaca]"
                    )}
                  >
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {rf.label}
                  </span>
                )
              })}
            </div>
          </div>


        </div>
      </aside>
    </>
  )
}
