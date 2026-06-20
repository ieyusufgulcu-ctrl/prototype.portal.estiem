"use client";

import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Search,
  Settings,
  ShieldCheck,
  Upload,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { dashboardTasks, MemberApplication, memberApplications } from "@/lib/portal-data";
import { appStatus, Avatar, cx, departmentTone, StatusBadge, StepMark } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type AppTab = "all" | "drafts" | "submitted" | "accepted" | "past";

const profileChecklist = [
  { id: "photo", label: "Add a profile photo" },
  { id: "bio", label: "Write a short bio" },
  { id: "social", label: "Add phone or social link" },
  { id: "skills", label: "Select skills and interests" },
  { id: "role", label: "Confirm Local Group role" },
];

function applicationBucket(application: MemberApplication, tab: AppTab) {
  if (tab === "all") return !["rejected", "withdrawn", "attended"].includes(application.status);
  if (tab === "drafts") return application.status === "draft";
  if (tab === "submitted") return application.status === "submitted" || application.status === "review" || application.status === "waitlist";
  if (tab === "accepted") return application.status === "accepted";
  return ["rejected", "withdrawn", "attended"].includes(application.status);
}

function applicationSteps(status: MemberApplication["status"]) {
  const terminal = status === "accepted" || status === "waitlist" || status === "rejected" || status === "attended";
  const currentIndex =
    status === "draft" ? 0 : status === "submitted" ? 1 : status === "review" || status === "waitlist" ? 2 : terminal ? 3 : 1;
  return ["Draft", "Submitted", "Review", status === "accepted" ? "Accepted" : status === "rejected" ? "Not selected" : status === "waitlist" ? "Waitlist" : "Decision"].map((label, index) => ({
    label,
    done: index < currentIndex || (index === 3 && status === "accepted"),
    current: index === currentIndex && status !== "accepted" && status !== "rejected",
    rejected: index === 3 && status === "rejected",
  }));
}

function ApplicationCard({ application, selected, onSelect }: { application: MemberApplication; selected: boolean; onSelect: () => void }) {
  const department = departmentTone[application.department];
  return (
    <article
      role="button"
      tabIndex={0}
      className={cx(
        "w-full cursor-pointer rounded-[8px] border bg-white p-4 text-left transition hover:border-[#205e44]",
        selected ? "border-[#cbd6d2] shadow-[0_8px_22px_rgba(16,32,28,.08)]" : "border-[#e9edec]",
      )}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
    >
      <div className="flex items-start gap-3">
        <div className="h-12 w-12 flex-none rounded-[8px] border" style={{ background: department.soft, borderColor: `${department.color}22` }}>
          <span className="block h-full w-1.5 rounded-l-[8px]" style={{ backgroundColor: department.color }} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[6px] px-2 py-1 text-[10.5px] font-black uppercase tracking-[.04em]" style={{ backgroundColor: department.soft, color: department.color }}>
              {department.label}
            </span>
            <StatusBadge status={application.status} />
          </div>
          <h3 className="m-0 mt-2 text-[15px] font-black leading-snug text-[#16201d]">{application.title}</h3>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-semibold text-[#6c7674]">
            <span>{application.organizer}</span>
            <span>{application.date}</span>
            <span>{application.location}</span>
            <span>{application.fee === 0 ? "Free" : `€${application.fee}`}</span>
          </div>
        </div>
        <ChevronDown className={cx("mt-1 flex-none text-[#9aa3a1] transition", selected && "rotate-180")} size={17} />
      </div>
      {selected ? (
        <div className="mt-4 border-t border-[#eef1f0] pt-4">
          <div className="mb-3 flex items-center gap-2">
            {applicationSteps(application.status).map((step) => (
              <div key={step.label} className="flex flex-1 flex-col items-center gap-1 text-center">
                <StepMark done={step.done} current={step.current} rejected={step.rejected} />
                <span className="text-[10.5px] font-bold text-[#6c7674]">{step.label}</span>
              </div>
            ))}
          </div>
          <div className="rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[12.5px] font-bold leading-5 text-[#2c3633]">
            {application.nextAction}
            <div className="mt-1 text-[11.5px] font-semibold text-[#7c8584]">{application.deadline}</div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link className="cta-button no-underline" href={`/applications/${application.id}`}>
              {application.status === "draft" ? "Continue application" : "View application"}
            </Link>
            {application.status !== "draft" && application.status !== "rejected" && application.status !== "withdrawn" ? (
              <button className="cta-button secondary">Contact organiser</button>
            ) : null}
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function MemberDashboardPage() {
  const [tab, setTab] = useState<AppTab>("all");
  const [selectedId, setSelectedId] = useState("bos");
  const [tasks, setTasks] = useState(dashboardTasks);
  const [checks, setChecks] = useState<string[]>(["bio", "role"]);
  const [toast, setToast] = useState("");

  const filtered = useMemo(() => memberApplications.filter((application) => applicationBucket(application, tab)), [tab]);
  const selected = memberApplications.find((application) => application.id === selectedId) ?? memberApplications[0];
  const unread = tasks.filter((task) => task.unread).length;
  const doneProfile = checks.length;
  const pct = Math.round((doneProfile / profileChecklist.length) * 100);

  const counts = {
    all: memberApplications.filter((application) => applicationBucket(application, "all")).length,
    drafts: memberApplications.filter((application) => applicationBucket(application, "drafts")).length,
    submitted: memberApplications.filter((application) => applicationBucket(application, "submitted")).length,
    accepted: memberApplications.filter((application) => applicationBucket(application, "accepted")).length,
    past: memberApplications.filter((application) => applicationBucket(application, "past")).length,
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const markRead = (id: string) => setTasks((items) => items.map((task) => (task.id === id ? { ...task, unread: false } : task)));
  const toggleCheck = (id: string) => setChecks((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id]));

  return (
    <PortalChrome active="events">
      <div className="page-head">
        <div>
          <div className="eyebrow">Wednesday, 17 June</div>
          <h1 className="page-title !text-[27px]">Good afternoon, Marta</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] text-[#7c8584]">
            <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e4e8e7] bg-white px-2.5 py-1 font-bold text-[#2c3633]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#205e44]" />
              LG Krakow
            </span>
            Here's what needs attention across your portal.
          </div>
        </div>
        <Link className="back-button" href="/events">
          <Search size={15} />
          Browse all events
        </Link>
      </div>

      <div className="mb-5 grid grid-cols-4 gap-3 max-[980px]:grid-cols-2 max-[620px]:grid-cols-1">
        <button className="flex items-center gap-3 rounded-[10px] border border-[#e4e8e7] bg-white p-4 text-left shadow-[0_1px_2px_rgba(16,32,28,.04)] hover:border-[#205e44]" onClick={() => setTab("all")}>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] bg-[#e8f3ee] text-[#205e44]">
            <FileText size={20} />
          </span>
          <span>
            <span className="block text-[23px] font-black text-[#15201c]">{counts.all}</span>
            <span className="block text-[12px] font-bold text-[#6c7674]">Active applications</span>
          </span>
        </button>
        <div className="flex items-center gap-3 rounded-[10px] border border-[#e4e8e7] bg-white p-4 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] bg-[#e8f2f7] text-[#2c7aa0]">
            <Calendar size={20} />
          </span>
          <span>
            <span className="block text-[23px] font-black text-[#15201c]">2</span>
            <span className="block text-[12px] font-bold text-[#6c7674]">Upcoming events</span>
          </span>
        </div>
        <button className="flex items-center gap-3 rounded-[10px] border border-[#e4e8e7] bg-white p-4 text-left shadow-[0_1px_2px_rgba(16,32,28,.04)] hover:border-[#f78f1e]" onClick={() => showToast("Notifications reviewed")}>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] bg-[#fdf2e2] text-[#a85e08]">
            <Bell size={20} />
          </span>
          <span>
            <span className="block text-[23px] font-black text-[#15201c]">{unread}</span>
            <span className="block text-[12px] font-bold text-[#6c7674]">Tasks and notifications</span>
          </span>
        </button>
        <div className="flex items-center gap-3 rounded-[10px] border border-[#e4e8e7] bg-white p-4 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[11px] font-black text-[#15201c]" style={{ background: `conic-gradient(#205e44 ${pct * 3.6}deg,#e7eceb 0)` }}>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white">{pct}%</span>
          </span>
          <span>
            <span className="block text-[14px] font-black text-[#15201c]">Profile</span>
            <span className="block text-[12px] font-bold text-[#6c7674]">{profileChecklist.length - doneProfile} items left</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_330px] gap-5 max-[1040px]:grid-cols-1">
        <div className="space-y-5">
          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="m-0 text-[17px] font-black text-[#15201c]">My Applications</h2>
                <p className="m-0 mt-1 text-[12.5px] text-[#7c8584]">Track every draft, submission, review and decision in one place.</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {([
                  ["all", "All", counts.all],
                  ["drafts", "Drafts", counts.drafts],
                  ["submitted", "Submitted", counts.submitted],
                  ["accepted", "Accepted", counts.accepted],
                  ["past", "Past", counts.past],
                ] as Array<[AppTab, string, number]>).map(([key, label, count]) => (
                  <button key={key} className={cx("rounded-[8px] border px-3 py-2 text-[12px] font-black", tab === key ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#e0e5e3] bg-white text-[#5f6b68]")} onClick={() => setTab(key)}>
                    {label} <span className={cx("ml-1 rounded-full px-1.5 py-0.5 text-[10px]", tab === key ? "bg-white/20" : "bg-[#f1f4f3]")}>{count}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {filtered.length ? (
                filtered.map((application) => (
                  <ApplicationCard key={application.id} application={application} selected={selectedId === application.id} onSelect={() => setSelectedId(application.id)} />
                ))
              ) : (
                <div className="empty-state !p-8">No applications in this view.</div>
              )}
            </div>
          </section>

          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[17px] font-black text-[#15201c]">Upcoming participation</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 max-[780px]:grid-cols-1">
              {memberApplications
                .filter((application) => application.status === "accepted" || application.status === "review")
                .slice(0, 2)
                .map((application) => (
                  <div key={application.id} className="rounded-[8px] border border-[#e9edec] p-4">
                    <StatusBadge status={application.status} />
                    <h3 className="m-0 mt-3 text-[14px] font-black text-[#16201d]">{application.title}</h3>
                    <div className="mt-1 text-[12px] font-semibold text-[#7c8584]">
                      {application.date} - {application.location}
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Link className="cta-button secondary no-underline" href={`/applications/${application.id}`}>
                        View event
                      </Link>
                      <button className="cta-button secondary" onClick={() => showToast("Calendar action queued")}>
                        Add to calendar
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="m-0 text-[16px] font-black text-[#15201c]">Tasks</h2>
              <button className="text-[12px] font-black text-[#205e44]" onClick={() => setTasks((items) => items.map((task) => ({ ...task, unread: false })))}>
                Mark all read
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {tasks.map((task) => (
                <button key={task.id} className={cx("flex w-full items-start gap-3 rounded-[8px] p-3 text-left hover:bg-[#f3f6f5]", task.unread && "bg-[#f3f9f6]")} onClick={() => markRead(task.id)}>
                  <span className={cx("mt-1 h-2 w-2 flex-none rounded-full", task.unread ? "bg-[#f78f1e]" : "bg-[#cdd6d2]")} />
                  <span className="min-w-0">
                    <span className={cx("block text-[12.5px] text-[#1b2624]", task.unread ? "font-black" : "font-bold")}>{task.title}</span>
                    <span className="mt-1 block text-[11.5px] leading-5 text-[#7c8584]">{task.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[16px] font-black text-[#15201c]">Profile completeness</h2>
            <p className="mt-1 text-[12.5px] leading-5 text-[#7c8584]">A complete profile helps organisers evaluate applications faster.</p>
            <div className="mt-3 space-y-2">
              {profileChecklist.map((item) => {
                const done = checks.includes(item.id);
                return (
                  <button key={item.id} className="flex w-full items-center gap-3 rounded-[8px] p-2 text-left hover:bg-[#f3f6f5]" onClick={() => toggleCheck(item.id)}>
                    <span className={cx("inline-flex h-[18px] w-[18px] flex-none items-center justify-center rounded-[5px] border", done ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#c4ccca] bg-white")}>{done ? <Check size={12} /> : null}</span>
                    <span className={cx("text-[12.5px] font-bold", done ? "text-[#9aa3a1] line-through" : "text-[#2c3633]")}>{item.label}</span>
                  </button>
                );
              })}
            </div>
            <Link className="cta-button secondary mt-3 w-full no-underline" href="/estiemers/marta-kowalska">
              Edit profile
            </Link>
          </section>

          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[16px] font-black text-[#15201c]">My Local Group and roles</h2>
            <div className="mt-3 flex items-center gap-3 rounded-[8px] bg-[#f7faf9] p-3">
              <Avatar name="LG Krakow" size={38} />
              <div className="min-w-0">
                <div className="font-black text-[#16201d]">LG Krakow</div>
                <div className="text-[12px] font-semibold text-[#7c8584]">Local Responsible - Education Committee</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link className="back-button !justify-center no-underline" href="/localgroups/ankara-bilkent">
                <Users size={15} />
                View LG
              </Link>
              <Link className="back-button !justify-center no-underline" href="/groups/active">
                <ShieldCheck size={15} />
                Groups
              </Link>
              <button className="back-button !justify-center" onClick={() => showToast("Role tasks opened")}>
                <ClipboardCheck size={15} />
                Tasks
              </button>
              <button className="back-button !justify-center" onClick={() => showToast("Settings opened")}>
                <Settings size={15} />
                Settings
              </button>
            </div>
          </section>
        </aside>
      </div>

      {toast ? <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-[8px] bg-[#15201c] px-4 py-2.5 text-[13px] font-bold text-white shadow-xl">{toast}</div> : null}
    </PortalChrome>
  );
}
