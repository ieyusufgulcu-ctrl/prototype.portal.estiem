"use client";

import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronLeft,
  Clock3,
  FileText,
  Filter,
  Mail,
  MessageSquare,
  Search,
  Send,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { DEPARTMENT_META, EventDepartment } from "@/lib/events";
import { Avatar, cx, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type ApprovalStatus = "submitted" | "changes" | "approved" | "rejected";
type ApprovalTab = "all" | ApprovalStatus;

type ApprovalEvent = {
  id: string;
  title: string;
  organizer: string;
  localGroup: string;
  department: EventDepartment;
  eventKind: string;
  route: string;
  approver: string;
  submittedBy: string;
  submittedAt: string;
  date: string;
  location: string;
  fee: string;
  capacity: number;
  questions: number;
  status: ApprovalStatus;
  summary: string;
  risk: string[];
  lastNote: string;
};

const approvalEvents: ApprovalEvent[] = [
  {
    id: "aw-bilkent",
    title: "Ankara Activity Week: City, Campus & Careers",
    organizer: "LG Ankara-Bilkent",
    localGroup: "Ankara-Bilkent",
    department: "cultural",
    eventKind: "Activity Week",
    route: "Activity Week Leader",
    approver: "Zeynep Kurt",
    submittedBy: "Cagan Bozkurt",
    submittedAt: "Today, 14:22",
    date: "17 - 22 Sep 2026",
    location: "Ankara, Turkey",
    fee: "€115",
    capacity: 18,
    questions: 4,
    status: "submitted",
    summary:
      "A cultural Activity Week combining Ankara city life, campus visits, Turkish food and IEM community sessions.",
    risk: ["Cover image missing", "Schedule needs final day"],
    lastNote: "Please review whether this fits Activity Week requirements before applications open.",
  },
  {
    id: "career-krakow",
    title: "IEM Careers Summit",
    organizer: "LG Krakow",
    localGroup: "Krakow",
    department: "career",
    eventKind: "Career event",
    route: "Corporate Relations / Career Responsible",
    approver: "CRC Leader",
    submittedBy: "Marta Kowalska",
    submittedAt: "Yesterday, 18:05",
    date: "17 - 20 Sep 2026",
    location: "Krakow, Poland",
    fee: "€95",
    capacity: 28,
    questions: 2,
    status: "submitted",
    summary:
      "A compact career development event connecting ESTIEMers with product, operations and consulting roles in Europe.",
    risk: ["Sponsor logo pending"],
    lastNote: "Organizer asks for featured placement after approval.",
  },
  {
    id: "training-aachen",
    title: "Local Trainer Weekend Aachen",
    organizer: "LG Aachen",
    localGroup: "Aachen",
    department: "personal",
    eventKind: "Training",
    route: "Training / Personal Development Responsible",
    approver: "Training Responsible",
    submittedBy: "Alexandra Lang",
    submittedAt: "2 days ago",
    date: "8 - 10 Oct 2026",
    location: "Aachen, Germany",
    fee: "€60",
    capacity: 24,
    questions: 3,
    status: "changes",
    summary:
      "Weekend for new trainers and local board members focused on facilitation, feedback and session design.",
    risk: ["Requested changes open"],
    lastNote: "Clarify trainer prerequisites and add a cancellation deadline.",
  },
  {
    id: "regional-delta",
    title: "Delta Regional Coordination Meeting",
    organizer: "Delta Region",
    localGroup: "Belgrade",
    department: "regional",
    eventKind: "Regional event",
    route: "Regional Coordinator",
    approver: "Delta Regional Coordinator",
    submittedBy: "Nikola Petrovic",
    submittedAt: "Last week",
    date: "11 - 13 Nov 2026",
    location: "Belgrade, Serbia",
    fee: "€45",
    capacity: 32,
    questions: 1,
    status: "approved",
    summary: "Coordination weekend for Local Responsibles and regional project owners across Delta region.",
    risk: [],
    lastNote: "Approved. Publish window opens after agenda upload.",
  },
];

function approvalTone(status: ApprovalStatus) {
  if (status === "approved") return { label: "Approved", tone: "green" as const };
  if (status === "changes") return { label: "Changes requested", tone: "orange" as const };
  if (status === "rejected") return { label: "Rejected", tone: "red" as const };
  return { label: "Submitted", tone: "blue" as const };
}

function ApprovalBadge({ status }: { status: ApprovalStatus }) {
  const tone = approvalTone(status);
  return <Pill tone={tone.tone}>{tone.label}</Pill>;
}

export function EventApprovalsPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<ApprovalTab>("all");
  const [route, setRoute] = useState("all");
  const [selectedId, setSelectedId] = useState(approvalEvents[0].id);
  const [statusMap, setStatusMap] = useState<Record<string, ApprovalStatus>>(
    Object.fromEntries(approvalEvents.map((event) => [event.id, event.status])),
  );
  const [decisionOpen, setDecisionOpen] = useState<ApprovalStatus | null>(null);
  const [decisionNote, setDecisionNote] = useState("");
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return approvalEvents.filter((event) => {
      const status = statusMap[event.id] ?? event.status;
      if (tab !== "all" && status !== tab) return false;
      if (route !== "all" && event.route !== route) return false;
      if (!needle) return true;
      return `${event.title} ${event.organizer} ${event.localGroup} ${event.eventKind} ${event.route}`
        .toLowerCase()
        .includes(needle);
    });
  }, [query, route, statusMap, tab]);

  const selected = approvalEvents.find((event) => event.id === selectedId) ?? filtered[0] ?? approvalEvents[0];
  const selectedStatus = statusMap[selected.id] ?? selected.status;
  const selectedTone = DEPARTMENT_META[selected.department];
  const routes = Array.from(new Set(approvalEvents.map((event) => event.route)));
  const openCount = Object.values(statusMap).filter((status) => status === "submitted" || status === "changes").length;

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const applyDecision = () => {
    if (!decisionOpen) return;
    setStatusMap((current) => ({ ...current, [selected.id]: decisionOpen }));
    setDecisionOpen(null);
    showToast(
      decisionOpen === "approved"
        ? "Event approved"
        : decisionOpen === "changes"
          ? "Changes requested"
          : "Event rejected",
    );
  };

  return (
    <PortalChrome active="events">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/events/builder" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ChevronLeft size={15} />
          Event Builder
        </Link>
        <div className="flex flex-wrap gap-2">
          <Link href="/events/builder" className="back-button gap-2 no-underline">
            <FileText size={15} />
            Open draft builder
          </Link>
          <button className="cta-button gap-2" onClick={() => showToast("Digest sent to approvers")}>
            <Send size={15} />
            Send digest
          </button>
        </div>
      </div>

      <section className="mb-5 rounded-[12px] border border-[#dbe4e1] bg-white p-5 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div>
            <div className="eyebrow">Approval workspace</div>
            <h1 className="m-0 mt-1 text-[27px] font-black leading-tight tracking-[-.02em] text-[#15201c]">
              Event Approval Queue
            </h1>
            <p className="m-0 mt-2 max-w-[760px] text-[13.5px] leading-6 text-[#6c7674]">
              Review event drafts submitted by LRs and organizers before they become visible on the Events page.
            </p>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[12px] font-extrabold text-[#586360]">Queue health</span>
              <Pill tone={openCount ? "orange" : "green"}>{openCount} open</Pill>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                ["Submitted", Object.values(statusMap).filter((status) => status === "submitted").length],
                ["Changes", Object.values(statusMap).filter((status) => status === "changes").length],
                ["Approved", Object.values(statusMap).filter((status) => status === "approved").length],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[8px] bg-white p-2">
                  <div className="text-[18px] font-black text-[#15201c]">{value}</div>
                  <div className="text-[10.5px] font-bold text-[#7c8584]">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
        <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white">
          <div className="border-b border-[#eef1f0] p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {(["all", "submitted", "changes", "approved", "rejected"] as ApprovalTab[]).map((item) => (
                <button key={item} className={cx("chip-button capitalize", tab === item && "active")} onClick={() => setTab(item)}>
                  {item === "changes" ? "Changes requested" : item}
                </button>
              ))}
            </div>
            <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div className="search-wrap !min-w-0">
                <Search size={15} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="event-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search event, LG, organizer or approver..."
                />
              </div>
              <div className="select-wrap min-w-0">
                <Filter size={15} color="#7c8584" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
                <select className="event-select w-full !min-w-0" value={route} onChange={(event) => setRoute(event.target.value)}>
                  <option value="all">All approval routes</option>
                  {routes.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#eef1f0]">
            {filtered.map((event) => {
              const status = statusMap[event.id] ?? event.status;
              const tone = DEPARTMENT_META[event.department];
              return (
                <button
                  key={event.id}
                  className={cx(
                    "grid w-full grid-cols-[minmax(0,1fr)_150px_130px] items-start gap-4 p-4 text-left hover:bg-[#f8faf9] max-[840px]:grid-cols-1",
                    selected.id === event.id && "bg-[#fbfdfc]",
                  )}
                  onClick={() => setSelectedId(event.id)}
                >
                  <span className="min-w-0">
                    <span className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-[6px] px-2 py-1 text-[10.5px] font-black uppercase tracking-[.04em]" style={{ backgroundColor: tone.soft, color: tone.text }}>
                        {event.eventKind}
                      </span>
                      <ApprovalBadge status={status} />
                      {event.risk.length ? <Pill tone="orange">{event.risk.length} flags</Pill> : null}
                    </span>
                    <span className="block truncate text-[15px] font-black text-[#16201d]">{event.title}</span>
                    <span className="mt-1 block text-[12px] font-semibold text-[#7c8584]">
                      {event.organizer} · submitted by {event.submittedBy}
                    </span>
                  </span>
                  <span className="text-[12.5px] font-bold text-[#586360]">
                    <span className="mb-1 flex items-center gap-1.5"><Calendar size={14} color="#9aa3a1" />{event.date}</span>
                    <span className="flex items-center gap-1.5"><Users size={14} color="#9aa3a1" />{event.capacity} places</span>
                  </span>
                  <span className="text-[12px] font-bold text-[#205e44]">
                    {event.route}
                    <span className="mt-1 block text-[11.5px] font-semibold text-[#8a938f]">{event.submittedAt}</span>
                  </span>
                </button>
              );
            })}
            {filtered.length === 0 ? (
              <div className="p-10 text-center text-[13px] font-bold text-[#7c8584]">No events match this approval queue.</div>
            ) : null}
          </div>
        </section>

        <aside className="sticky top-[86px] max-h-[calc(100vh-108px)] overflow-auto rounded-[12px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)] max-xl:static max-xl:max-h-none">
          <div className="p-5" style={{ background: `linear-gradient(135deg,${selectedTone.soft},#fff)` }}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Pill tone={selected.department === "career" ? "blue" : selected.department === "cultural" ? "orange" : "green"}>
                {DEPARTMENT_META[selected.department].label}
              </Pill>
              <ApprovalBadge status={selectedStatus} />
            </div>
            <h2 className="m-0 text-[21px] font-black leading-tight text-[#15201c]">{selected.title}</h2>
            <p className="mt-2 text-[13px] leading-6 text-[#586360]">{selected.summary}</p>
          </div>

          <div className="space-y-4 p-5">
            <section className="grid grid-cols-2 gap-2">
              {[
                ["Route", selected.route],
                ["Approver", selected.approver],
                ["Organizer", selected.organizer],
                ["Submitted", selected.submittedAt],
                ["Fee", selected.fee],
                ["Questions", `${selected.questions}`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[8px] border border-[#e4e8e7] bg-[#f8faf9] p-3">
                  <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">{label}</div>
                  <div className="mt-1 truncate text-[12.5px] font-black text-[#16201d]">{value}</div>
                </div>
              ))}
            </section>

            <section className="rounded-[9px] border border-[#e4e8e7] p-4">
              <div className="mb-3 flex items-center gap-3">
                <Avatar name={selected.submittedBy} size={38} />
                <div>
                  <div className="text-[13px] font-black text-[#16201d]">{selected.submittedBy}</div>
                  <div className="text-[11.5px] text-[#7c8584]">Submitted from {selected.localGroup}</div>
                </div>
              </div>
              <div className="rounded-[8px] bg-[#f8faf9] p-3 text-[12.5px] leading-5 text-[#586360]">
                {selected.lastNote}
              </div>
            </section>

            {selected.risk.length ? (
              <section className="rounded-[9px] border border-[#fae6cd] bg-[#fff8ee] p-4">
                <h3 className="m-0 flex items-center gap-2 text-[13px] font-black text-[#a85e08]">
                  <AlertTriangle size={15} />
                  Review flags
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.risk.map((flag) => <Pill key={flag} tone="orange">{flag}</Pill>)}
                </div>
              </section>
            ) : null}

            <section>
              <h3 className="m-0 text-[13px] font-black uppercase tracking-[.06em] text-[#7c8584]">Decision note</h3>
              <textarea
                className="mt-2 min-h-[96px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] leading-6 outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]"
                value={decisionNote}
                onChange={(event) => setDecisionNote(event.target.value)}
                placeholder="Add a note for the organizer..."
              />
            </section>

            <section className="grid grid-cols-2 gap-2">
              <button className="cta-button gap-2" onClick={() => setDecisionOpen("approved")}>
                <Check size={15} />
                Approve
              </button>
              <button className="cta-button secondary gap-2" onClick={() => setDecisionOpen("changes")}>
                <MessageSquare size={15} />
                Changes
              </button>
              <button className="cta-button secondary !text-[#9a3b3d]" onClick={() => setDecisionOpen("rejected")}>
                Reject
              </button>
              <button className="back-button justify-center gap-2" onClick={() => showToast("Organizer message draft opened")}>
                <Mail size={15} />
                Message
              </button>
            </section>

            <section className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
              <h3 className="m-0 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
                <Clock3 size={15} color="#205e44" />
                Approval timeline
              </h3>
              <div className="mt-3 space-y-3 text-[12.5px]">
                <div className="grid grid-cols-[80px_1fr] gap-3">
                  <span className="font-black text-[#205e44]">{selected.submittedAt}</span>
                  <span className="font-bold text-[#586360]">Draft submitted to {selected.route}</span>
                </div>
                {selectedStatus === "approved" ? (
                  <div className="grid grid-cols-[80px_1fr] gap-3">
                    <span className="font-black text-[#205e44]">Done</span>
                    <span className="font-bold text-[#586360]">Approved for publishing</span>
                  </div>
                ) : selectedStatus === "changes" ? (
                  <div className="grid grid-cols-[80px_1fr] gap-3">
                    <span className="font-black text-[#a85e08]">Open</span>
                    <span className="font-bold text-[#586360]">Waiting for organizer changes</span>
                  </div>
                ) : null}
              </div>
            </section>
          </div>
        </aside>
      </div>

      {decisionOpen ? (
        <>
          <button className="overlay" aria-label="Close decision dialog" onClick={() => setDecisionOpen(null)} />
          <div className="fixed left-1/2 top-1/2 z-[131] w-[min(500px,calc(100vw-28px))] -translate-x-1/2 -translate-y-1/2 rounded-[12px] border border-[#e0e5e3] bg-white p-5 shadow-[0_24px_70px_rgba(16,32,28,.22)]">
            <h2 className="m-0 text-[17px] font-black text-[#15201c]">
              {decisionOpen === "approved" ? "Approve event?" : decisionOpen === "changes" ? "Request changes?" : "Reject event?"}
            </h2>
            <p className="mt-2 text-[13px] leading-6 text-[#586360]">
              This decision will update <strong className="text-[#16201d]">{selected.title}</strong> and notify {selected.submittedBy}.
            </p>
            {decisionOpen === "changes" && !decisionNote.trim() ? (
              <div className="mt-3 rounded-[8px] border border-[#fae6cd] bg-[#fff8ee] p-3 text-[12.5px] font-bold text-[#a85e08]">
                Add a note so the organizer knows what to change.
              </div>
            ) : null}
            <div className="mt-5 flex justify-end gap-2">
              <button className="back-button" onClick={() => setDecisionOpen(null)}>Cancel</button>
              <button
                className="cta-button"
                onClick={applyDecision}
                disabled={decisionOpen === "changes" && !decisionNote.trim()}
              >
                Confirm
              </button>
            </div>
          </div>
        </>
      ) : null}

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-[140] -translate-x-1/2 rounded-full bg-[#16201d] px-4 py-2 text-[12.5px] font-bold text-white shadow-[0_12px_30px_rgba(16,32,28,.25)]">
          {toast}
        </div>
      ) : null}
    </PortalChrome>
  );
}
