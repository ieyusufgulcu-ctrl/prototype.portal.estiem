"use client";

import {
  AlertTriangle,
  ArrowLeft,
  CalendarPlus,
  Check,
  Clock,
  Mail,
  MessageSquare,
  Save,
  Send,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { MemberApplication, MemberApplicationStatus, memberApplications } from "@/lib/portal-data";
import { appStatus, cx, departmentTone, StatusBadge, StepMark } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

const STATUS_ORDER: MemberApplicationStatus[] = ["draft", "submitted", "review", "accepted", "waitlist", "rejected", "withdrawn"];

function stepsFor(status: MemberApplicationStatus) {
  const decision = status === "accepted" || status === "waitlist" || status === "rejected" || status === "withdrawn";
  const current = status === "draft" ? 0 : status === "submitted" ? 1 : status === "review" || status === "waitlist" ? 2 : 3;
  return ["Draft", "Submitted", "Under review", status === "accepted" ? "Accepted" : status === "waitlist" ? "Waiting list" : status === "rejected" ? "Not selected" : status === "withdrawn" ? "Withdrawn" : "Decision"].map((label, index) => ({
    label,
    done: index < current || (decision && status === "accepted" && index === 3),
    current: index === current && !["accepted", "rejected", "withdrawn"].includes(status),
    rejected: index === 3 && status === "rejected",
  }));
}

function timelineFor(status: MemberApplicationStatus) {
  const base = [
    { label: "Application started", when: "10 Mar 2026", note: "Draft created from the event page." },
    { label: "Draft saved", when: "11 Mar 2026", note: "Motivation and experience sections updated." },
  ];
  if (status === "draft") return base;
  const submitted = [...base, { label: "Submitted", when: "14 Mar 2026", note: "Application sent to organiser review." }];
  if (status === "submitted") return submitted;
  const review = [...submitted, { label: "Review started", when: "18 Mar 2026", note: "Organiser team started screening applications." }];
  if (status === "review") return review;
  const decision = {
    accepted: { label: "Accepted", when: "28 Apr 2026", note: "Participation confirmation required." },
    waitlist: { label: "Moved to waiting list", when: "28 Apr 2026", note: "You are currently position #3." },
    rejected: { label: "Decision sent", when: "28 Apr 2026", note: "Places were limited this round." },
    withdrawn: { label: "Withdrawn", when: "18 Feb 2026", note: "You withdrew this application." },
    attended: { label: "Attended", when: "Nov 2025", note: "Past participation archived." },
    draft: { label: "", when: "", note: "" },
    submitted: { label: "", when: "", note: "" },
    review: { label: "", when: "", note: "" },
  }[status];
  return decision.label ? [...review, decision] : review;
}

function StateBanner({ status, application }: { status: MemberApplicationStatus; application: MemberApplication }) {
  if (status === "accepted") {
    return (
      <div className="rounded-[8px] border border-[#cfe6db] bg-[#e8f3ee] p-4 text-[#1c6647]">
        <div className="font-black">You are accepted. Confirm your participation to lock your place.</div>
        <div className="mt-1 text-[12.5px] font-semibold">Deadline: {application.deadline}</div>
      </div>
    );
  }
  if (status === "waitlist") {
    return (
      <div className="rounded-[8px] border border-[#f3e2c9] bg-[#fbf4ea] p-4 text-[#8a6a3a]">
        <div className="font-black">You are on the waiting list.</div>
        <div className="mt-1 text-[12.5px] font-semibold">Keep the application active if you can still join on short notice.</div>
      </div>
    );
  }
  if (status === "rejected") {
    return (
      <div className="rounded-[8px] border border-[#e6e9e8] bg-[#f6f7f7] p-4 text-[#5f6b68]">
        <div className="font-black">Not selected this time.</div>
        <div className="mt-1 text-[12.5px] font-semibold">The organiser noted that places were limited. Similar events are still open.</div>
      </div>
    );
  }
  if (status === "withdrawn") {
    return (
      <div className="rounded-[8px] border border-[#e6e9e8] bg-[#f6f7f7] p-4 text-[#7c8584]">
        <div className="font-black">Application withdrawn.</div>
        <div className="mt-1 text-[12.5px] font-semibold">This application is archived and cannot be edited.</div>
      </div>
    );
  }
  return (
    <div className="rounded-[8px] border border-[#d3e0f0] bg-[#e9eef6] p-4 text-[#234e8a]">
      <div className="font-black">{application.nextAction}</div>
      <div className="mt-1 text-[12.5px] font-semibold">{application.deadline}</div>
    </div>
  );
}

export function ApplicationFlowPage({ initialApplication }: { initialApplication: MemberApplication }) {
  const [applicationId, setApplicationId] = useState(initialApplication.id);
  const selectedBase = memberApplications.find((application) => application.id === applicationId) ?? initialApplication;
  const [statusMap, setStatusMap] = useState<Record<string, MemberApplicationStatus>>({ [initialApplication.id]: initialApplication.status });
  const status = statusMap[applicationId] ?? selectedBase.status;
  const [motivation, setMotivation] = useState(selectedBase.motivation);
  const [experience, setExperience] = useState(selectedBase.experience);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [prep, setPrep] = useState(["calendar"]);

  const selected = { ...selectedBase, status };
  const department = departmentTone[selected.department];
  const statusTone = appStatus[status];
  const history = useMemo(() => timelineFor(status), [status]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const setStatus = (next: MemberApplicationStatus) => {
    setStatusMap((current) => ({ ...current, [applicationId]: next }));
  };

  const switchApplication = (id: string) => {
    const next = memberApplications.find((application) => application.id === id);
    if (!next) return;
    setApplicationId(id);
    setMotivation(next.motivation);
    setExperience(next.experience);
  };

  const prepItems = [
    "Confirm participation",
    "Add to calendar",
    "Submit travel info",
    "Join participant group",
    "Review packing notes",
  ];

  return (
    <PortalChrome active="events">
      <div className="mb-4">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ArrowLeft size={15} />
          Back to My Applications
        </Link>
      </div>

      <section className="mb-5 rounded-[11px] border border-[#dbe4e1] bg-white p-5 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-[6px] px-2.5 py-1 text-[11px] font-black uppercase tracking-[.04em]" style={{ backgroundColor: department.soft, color: department.color }}>
                {department.label}
              </span>
              <StatusBadge status={status} />
            </div>
            <h1 className="m-0 text-[24px] font-black leading-tight tracking-[-.02em] text-[#15201c]">{selected.title}</h1>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-[#6c7674]">
              <span>{selected.organizer}</span>
              <span>{selected.date}</span>
              <span>{selected.location}</span>
              <span>{selected.fee === 0 ? "Free" : `€${selected.fee}`}</span>
              <span>{selected.deadline}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="cta-button secondary" onClick={() => showToast("Draft saved")}>
              <Save size={15} />
              Save draft
            </button>
            {status === "draft" ? (
              <button
                className="cta-button"
                onClick={() => {
                  setStatus("submitted");
                  showToast("Application submitted");
                }}
              >
                <Send size={15} />
                Submit
              </button>
            ) : null}
            {["submitted", "review", "accepted", "waitlist"].includes(status) ? (
              <button className="cta-button secondary !text-[#9a3b3d]" onClick={() => setWithdrawOpen(true)}>
                <Trash2 size={15} />
                Withdraw
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mb-4 flex flex-wrap gap-2 rounded-[11px] border border-[#e4e8e7] bg-white p-3">
        <select className="event-select !min-w-[250px] !pl-3" value={applicationId} onChange={(event) => switchApplication(event.target.value)}>
          {memberApplications.slice(0, 5).map((application) => (
            <option key={application.id} value={application.id}>
              {application.title}
            </option>
          ))}
        </select>
        {STATUS_ORDER.map((item) => (
          <button key={item} className={cx("rounded-[8px] border px-3 py-2 text-[12px] font-black", status === item ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#e0e5e3] bg-white text-[#5f6b68]")} onClick={() => setStatus(item)}>
            {appStatus[item].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_330px] gap-5 max-[1040px]:grid-cols-1">
        <main className="space-y-5">
          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-5">
            <h2 className="m-0 text-[17px] font-black text-[#15201c]">Application progress</h2>
            <div className="mt-5 flex gap-2">
              {stepsFor(status).map((step, index) => (
                <div key={step.label} className="flex flex-1 flex-col items-center gap-2 text-center">
                  <StepMark done={step.done} current={step.current} rejected={step.rejected} />
                  <div className={cx("text-[11.5px] font-black", index === 3 && status === "rejected" ? "text-[#9a3b3d]" : "text-[#6c7674]")}>{step.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <StateBanner status={status} application={selected} />
            </div>
          </section>

          {status === "draft" ? (
            <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-5">
              <h2 className="m-0 text-[17px] font-black text-[#15201c]">Your application</h2>
              <div className="mt-4 grid gap-4">
                <label className="block">
                  <span className="text-[12px] font-black uppercase tracking-[.06em] text-[#7c8584]">Motivation letter</span>
                  <textarea className="mt-2 min-h-[150px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] leading-6 outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]" value={motivation} onChange={(event) => setMotivation(event.target.value)} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-black uppercase tracking-[.06em] text-[#7c8584]">Relevant experience</span>
                  <textarea className="mt-2 min-h-[110px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] leading-6 outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]" value={experience} onChange={(event) => setExperience(event.target.value)} />
                </label>
                <label className="flex items-start gap-3 rounded-[8px] bg-[#f7faf9] p-3 text-[12.5px] font-bold text-[#2c3633]">
                  <input type="checkbox" className="mt-1" />
                  I confirm that my profile information is up to date and the organiser may contact me about this application.
                </label>
              </div>
            </section>
          ) : (
            <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-5">
              <h2 className="m-0 text-[17px] font-black text-[#15201c]">Your submitted application</h2>
              <div className="mt-4 grid gap-3 text-[13px] leading-6 text-[#4f5b58]">
                <div className="rounded-[8px] border border-[#eef1f0] bg-[#f8faf9] p-4">
                  <div className="text-[11px] font-black uppercase tracking-[.06em] text-[#8a938f]">Motivation</div>
                  <p className="m-0 mt-2">{motivation}</p>
                </div>
                <div className="rounded-[8px] border border-[#eef1f0] bg-[#f8faf9] p-4">
                  <div className="text-[11px] font-black uppercase tracking-[.06em] text-[#8a938f]">Experience</div>
                  <p className="m-0 mt-2">{experience}</p>
                </div>
              </div>
            </section>
          )}

          {status === "accepted" ? (
            <section className="rounded-[11px] border border-[#cfe6db] bg-white p-5">
              <h2 className="m-0 text-[17px] font-black text-[#15201c]">Get ready for the event</h2>
              <div className="mt-4 grid grid-cols-2 gap-2 max-[760px]:grid-cols-1">
                {prepItems.map((item) => {
                  const done = prep.includes(item);
                  return (
                    <button key={item} className={cx("flex items-center gap-3 rounded-[8px] border p-3 text-left", done ? "border-[#cfe6db] bg-[#e8f3ee]" : "border-[#e4e8e7] bg-white")} onClick={() => setPrep((current) => (current.includes(item) ? current.filter((value) => value !== item) : [...current, item]))}>
                      <span className={cx("inline-flex h-5 w-5 items-center justify-center rounded-[5px] border", done ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#c4ccca]")}>{done ? <Check size={13} /> : null}</span>
                      <span className="text-[12.5px] font-black text-[#2c3633]">{item}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ) : null}
        </main>

        <aside className="space-y-5">
          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[16px] font-black text-[#15201c]">What happens next</h2>
            <div className="mt-3 text-[13px] leading-6 text-[#5f6b68]">
              {status === "draft" ? "Submit before the deadline. You can still edit until you submit." : status === "accepted" ? "Confirm participation, submit travel info, and watch for organiser updates." : status === "waitlist" ? "Keep your application active if the dates still work for you." : "The organiser will update the timeline when decisions are sent."}
            </div>
          </section>

          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[16px] font-black text-[#15201c]">Application timeline</h2>
            <div className="mt-4 space-y-3">
              {history.map((item, index) => (
                <div key={`${item.label}-${index}`} className="grid grid-cols-[82px_1fr] gap-3">
                  <div className="text-[11.5px] font-black text-[#205e44]">{item.when}</div>
                  <div className="border-l-2 border-[#cfe6db] pl-3">
                    <div className="text-[12.5px] font-black text-[#16201d]">{item.label}</div>
                    <div className="mt-1 text-[11.5px] leading-5 text-[#7c8584]">{item.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[16px] font-black text-[#15201c]">Organizer contact</h2>
            <p className="mt-2 text-[12.5px] leading-5 text-[#7c8584]">Questions go to {selected.organizer}. Keep messages specific and short.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="back-button !justify-center" onClick={() => setContactOpen(true)}>
                <MessageSquare size={15} />
                Message
              </button>
              <button className="back-button !justify-center" onClick={() => showToast("Calendar menu opened")}>
                <CalendarPlus size={15} />
                Calendar
              </button>
            </div>
          </section>
        </aside>
      </div>

      {withdrawOpen ? (
        <>
          <button className="overlay" aria-label="Close withdraw dialog" onClick={() => setWithdrawOpen(false)} />
          <div className="fixed left-1/2 top-1/2 z-[90] w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-[11px] border border-[#e4e8e7] bg-white p-5 shadow-2xl">
            <AlertTriangle className="text-[#a85e08]" size={22} />
            <h2 className="mt-3 text-[18px] font-black text-[#15201c]">Withdraw application?</h2>
            <p className="mt-2 text-[13px] leading-6 text-[#6c7674]">This tells the organiser you no longer want to be considered. You may not be able to rejoin the review queue.</p>
            <div className="mt-4 flex gap-2">
              <button className="cta-button secondary flex-1" onClick={() => setWithdrawOpen(false)}>
                Keep application
              </button>
              <button
                className="cta-button flex-1 !border-[#761214] !bg-[#761214]"
                onClick={() => {
                  setWithdrawOpen(false);
                  setStatus("withdrawn");
                  showToast("Application withdrawn");
                }}
              >
                Withdraw
              </button>
            </div>
          </div>
        </>
      ) : null}

      {contactOpen ? (
        <>
          <button className="overlay" aria-label="Close contact panel" onClick={() => setContactOpen(false)} />
          <aside className="side-panel">
            <div className="bg-[#205e44] px-5 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black">Contact organiser</h2>
                  <p className="mt-1 text-[12.5px] text-white/80">{selected.organizer}</p>
                </div>
                <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={() => setContactOpen(false)}>
                  <X size={17} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <textarea className="min-h-[150px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] outline-none focus:border-[#205e44] focus:bg-white" defaultValue={`Hi ${selected.organizer}, I have a question about my application for ${selected.title}.`} />
              <button
                className="cta-button mt-3 w-full"
                onClick={() => {
                  setContactOpen(false);
                  showToast("Mock message sent to organiser");
                }}
              >
                <Mail size={15} />
                Send message
              </button>
            </div>
          </aside>
        </>
      ) : null}

      {toast ? <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-[8px] bg-[#15201c] px-4 py-2.5 text-[13px] font-bold text-white shadow-xl">{toast}</div> : null}
    </PortalChrome>
  );
}
