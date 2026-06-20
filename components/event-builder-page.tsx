"use client";

import {
  Calendar,
  Check,
  ChevronLeft,
  Clock3,
  ClipboardList,
  Eye,
  FileText,
  Globe2,
  Image as ImageIcon,
  MapPin,
  Plus,
  Save,
  Send,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { DEPARTMENT_META, EventDepartment } from "@/lib/events";
import { Avatar, cx, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type BuilderStep = "basics" | "schedule" | "apps" | "capacity" | "media" | "review";
type QuestionType = "short" | "long" | "choice";

type BuilderQuestion = {
  id: number;
  label: string;
  type: QuestionType;
  required: boolean;
  options: string[];
};

type EventDraft = {
  title: string;
  short: string;
  department: EventDepartment;
  organiser: string;
  summary: string;
  startDate: string;
  endDate: string;
  city: string;
  venue: string;
  online: boolean;
  fee: string;
  capacity: string;
  deadline: string;
  selection: "manual" | "first";
  visibility: "members" | "network";
  featured: boolean;
  questions: BuilderQuestion[];
};

const steps: Array<{ key: BuilderStep; label: string; sub: string }> = [
  { key: "basics", label: "Basics", sub: "Name, type & story" },
  { key: "schedule", label: "Schedule", sub: "When and where" },
  { key: "apps", label: "Applications", sub: "Deadline & questions" },
  { key: "capacity", label: "Capacity", sub: "Fee and places" },
  { key: "media", label: "Media", sub: "Cover & visibility" },
  { key: "review", label: "Review", sub: "Checklist & approval" },
];

const initialDraft: EventDraft = {
  title: "IEM Careers Summit",
  short: "Careers Summit",
  department: "career",
  organiser: "LG Krakow",
  summary:
    "A compact career development event connecting ESTIEMers with product, operations and consulting roles in Europe.",
  startDate: "2026-09-17",
  endDate: "2026-09-20",
  city: "Krakow",
  venue: "AGH University of Krakow",
  online: false,
  fee: "95",
  capacity: "28",
  deadline: "2026-08-20",
  selection: "manual",
  visibility: "members",
  featured: true,
  questions: [
    {
      id: 1,
      label: "Why do you want to join this event?",
      type: "long",
      required: true,
      options: [],
    },
    {
      id: 2,
      label: "Which career topic is most relevant for you?",
      type: "choice",
      required: true,
      options: ["Product & operations", "Consulting", "Startups"],
    },
  ],
};

function approvalForDepartment(department: EventDepartment) {
  if (department === "cultural") return { team: "Activity Week Leader", sla: "2 working days", route: "Cultural Development" };
  if (department === "career") return { team: "Corporate Relations / Career Responsible", sla: "3 working days", route: "Career Development" };
  if (department === "personal") return { team: "Training / Personal Development Responsible", sla: "3 working days", route: "Personal Development" };
  if (department === "regional") return { team: "Regional Coordinator", sla: "2 working days", route: "Regional event" };
  if (department === "central") return { team: "Central Board / Committee Lead", sla: "3 working days", route: "Central ESTIEM" };
  if (department === "exchange") return { team: "Sending + receiving Local Responsible", sla: "2 working days", route: "LG exchange" };
  return { team: "Academic Development Responsible", sla: "3 working days", route: "Academic Development" };
}

function fieldLabel(label: string, helper?: string) {
  return (
    <span className="mb-1.5 block">
      <span className="block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#7c8584]">
        {label}
      </span>
      {helper ? <span className="mt-0.5 block text-[11.5px] text-[#9aa3a1]">{helper}</span> : null}
    </span>
  );
}

function inputClass(className?: string) {
  return cx(
    "w-full rounded-[8px] border border-[#d8dedc] bg-[#fcfdfc] px-3 py-2.5 text-[13px] text-[#16201d] outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]",
    className,
  );
}

function sectionValid(step: BuilderStep, draft: EventDraft) {
  if (step === "basics") return Boolean(draft.title.trim() && draft.organiser.trim() && draft.summary.trim());
  if (step === "schedule") return Boolean(draft.startDate && draft.endDate && (draft.online || draft.city.trim()));
  if (step === "apps") {
    return Boolean(
      draft.deadline &&
        draft.questions.every(
          (question) =>
            question.label.trim() &&
            (question.type !== "choice" || question.options.filter((option) => option.trim()).length >= 2),
        ),
    );
  }
  if (step === "capacity") return Boolean(draft.fee.trim() && draft.capacity.trim());
  if (step === "media") return true;
  return true;
}

function BuilderModal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  return (
    <>
      <button className="overlay" aria-label={`Close ${title}`} onClick={close} />
      <div className="fixed left-1/2 top-1/2 z-[131] w-[min(560px,calc(100vw-28px))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[12px] border border-[#e0e5e3] bg-white shadow-[0_24px_70px_rgba(16,32,28,.22)]">
        <div className="flex items-center justify-between border-b border-[#eef1f0] px-5 py-4">
          <h2 className="m-0 text-[17px] font-black text-[#15201c]">{title}</h2>
          <button className="icon-button" aria-label="Close" onClick={close}>
            <X size={17} />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}

export function EventBuilderPage() {
  const [draft, setDraft] = useState<EventDraft>(initialDraft);
  const [active, setActive] = useState<BuilderStep>("basics");
  const [status, setStatus] = useState<"draft" | "submitted" | "approved">("draft");
  const [toast, setToast] = useState("");
  const [approvalOpen, setApprovalOpen] = useState(false);
  const [appPreviewOpen, setAppPreviewOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setApprovalOpen(false);
        setAppPreviewOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const tone = DEPARTMENT_META[draft.department];
  const approval = approvalForDepartment(draft.department);
  const activeIndex = steps.findIndex((step) => step.key === active);
  const completeCount = steps.filter((step) => step.key === "review" || sectionValid(step.key, draft)).length;
  const allRequiredValid = ["basics", "schedule", "apps", "capacity", "media"].every((step) =>
    sectionValid(step as BuilderStep, draft),
  );

  const checklist = useMemo(
    () => [
      { step: "basics" as BuilderStep, label: "Clear title, organiser and short description" },
      { step: "schedule" as BuilderStep, label: "Dates and location are set" },
      { step: "apps" as BuilderStep, label: "Application deadline and questions are ready" },
      { step: "capacity" as BuilderStep, label: "Fee and capacity are visible" },
      { step: "media" as BuilderStep, label: "Cover treatment and visibility are selected" },
    ],
    [],
  );

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const updateDraft = <K extends keyof EventDraft>(key: K, value: EventDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const addQuestion = () => {
    setDraft((current) => ({
      ...current,
      questions: [
        ...current.questions,
        { id: Date.now(), label: "", type: "short", required: false, options: [] },
      ],
    }));
  };

  const updateQuestion = (id: number, update: Partial<BuilderQuestion>) => {
    setDraft((current) => ({
      ...current,
      questions: current.questions.map((question) =>
        question.id === id ? { ...question, ...update } : question,
      ),
    }));
  };

  const updateOption = (id: number, index: number, value: string) => {
    setDraft((current) => ({
      ...current,
      questions: current.questions.map((question) => {
        if (question.id !== id) return question;
        const options = [...question.options];
        options[index] = value;
        return { ...question, options };
      }),
    }));
  };

  const removeQuestion = (id: number) => {
    setDraft((current) => ({ ...current, questions: current.questions.filter((question) => question.id !== id) }));
  };

  const trySubmitForApproval = () => {
    if (!allRequiredValid) {
      const firstInvalid = checklist.find((item) => !sectionValid(item.step, draft));
      setActive(firstInvalid?.step ?? "review");
      showToast("Complete the highlighted required sections first.");
      return;
    }
    setActive("review");
    setApprovalOpen(true);
  };

  const dateRange = draft.startDate && draft.endDate ? `${draft.startDate} - ${draft.endDate}` : "Dates not set";

  return (
    <PortalChrome active="events">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/events" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ChevronLeft size={15} />
          My events
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className="back-button gap-2" onClick={() => showToast("Draft saved")}>
            <Save size={15} />
            Save draft
          </button>
          <button className="back-button gap-2" onClick={() => setAppPreviewOpen(true)}>
            <Eye size={15} />
            Preview form
          </button>
          <button className="cta-button gap-2" onClick={trySubmitForApproval}>
            <Send size={15} />
            Submit for approval
          </button>
        </div>
      </div>

      <section className="mb-5 rounded-[12px] border border-[#dbe4e1] bg-white p-5 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div className="eyebrow">Organizer workspace</div>
            <h1 className="m-0 mt-1 text-[27px] font-black leading-tight tracking-[-.02em] text-[#15201c]">
              Event Builder
            </h1>
            <p className="m-0 mt-2 max-w-[720px] text-[13.5px] leading-6 text-[#6c7674]">
              Create an ESTIEM event with the public page, application questions and review checklist in one compact flow.
            </p>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-2 flex items-center justify-between text-[12px] font-extrabold text-[#586360]">
              <span>Completion</span>
              <span>{Math.round((completeCount / steps.length) * 100)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e3e9e7]">
              <div
                className="h-full rounded-full bg-[#205e44]"
                style={{ width: `${Math.round((completeCount / steps.length) * 100)}%` }}
              />
            </div>
            <div className="mt-3 flex items-center gap-2 text-[12px] font-bold text-[#6c7674]">
              <span className={cx("h-2 w-2 rounded-full", status === "approved" ? "bg-[#22785a]" : status === "submitted" ? "bg-[#3491bd]" : "bg-[#f78f1e]")} />
              {status === "approved" ? "Approved and ready to publish" : status === "submitted" ? `Submitted to ${approval.team}` : "Draft, not visible to members"}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)_330px]">
        <aside className="space-y-2 lg:sticky lg:top-[86px] lg:self-start">
          {steps.map((step, index) => {
            const done = step.key === "review" ? allRequiredValid : sectionValid(step.key, draft);
            return (
              <button
                key={step.key}
                className={cx(
                  "flex w-full items-start gap-3 rounded-[10px] border bg-white p-3 text-left transition hover:border-[#205e44]",
                  active === step.key ? "border-[#205e44] shadow-[0_8px_22px_rgba(16,32,28,.08)]" : "border-[#e4e8e7]",
                )}
                onClick={() => setActive(step.key)}
              >
                <span
                  className={cx(
                    "mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full border text-[11px] font-black",
                    done ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#dbe4e1] bg-[#f8faf9] text-[#7c8584]",
                  )}
                >
                  {done ? <Check size={14} /> : index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-black text-[#16201d]">{step.label}</span>
                  <span className="block text-[11.5px] leading-4 text-[#7c8584]">{step.sub}</span>
                </span>
              </button>
            );
          })}
        </aside>

        <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white p-5">
          {active === "basics" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Basics</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Make the event understandable from the Events listing.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  {fieldLabel("Event title")}
                  <input className={inputClass()} value={draft.title} onChange={(event) => updateDraft("title", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Short name", "Shown in compact preview states")}
                  <input className={inputClass()} value={draft.short} onChange={(event) => updateDraft("short", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Development area")}
                  <select
                    className={inputClass()}
                    value={draft.department}
                    onChange={(event) => updateDraft("department", event.target.value as EventDepartment)}
                  >
                    {(["academic", "career", "cultural", "personal", "exchange", "central"] as EventDepartment[]).map((key) => (
                      <option key={key} value={key}>
                        {DEPARTMENT_META[key].label}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {fieldLabel("Organiser")}
                  <input className={inputClass()} value={draft.organiser} onChange={(event) => updateDraft("organiser", event.target.value)} />
                </label>
              </div>
              <label className="block">
                {fieldLabel("Summary", "One or two sentences; this appears on cards and previews")}
                <textarea
                  className={inputClass("min-h-[110px] resize-y leading-6")}
                  value={draft.summary}
                  onChange={(event) => updateDraft("summary", event.target.value)}
                />
              </label>
            </div>
          ) : null}

          {active === "schedule" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Schedule & location</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Set the date range and where members will gather.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  {fieldLabel("Start date")}
                  <input className={inputClass()} type="date" value={draft.startDate} onChange={(event) => updateDraft("startDate", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("End date")}
                  <input className={inputClass()} type="date" value={draft.endDate} onChange={(event) => updateDraft("endDate", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("City")}
                  <input className={inputClass()} value={draft.city} onChange={(event) => updateDraft("city", event.target.value)} disabled={draft.online} />
                </label>
                <label>
                  {fieldLabel("Venue")}
                  <input className={inputClass()} value={draft.venue} onChange={(event) => updateDraft("venue", event.target.value)} disabled={draft.online} />
                </label>
              </div>
              <button
                className={cx("chip-button", draft.online && "active")}
                onClick={() => updateDraft("online", !draft.online)}
              >
                <span className="check-box">{draft.online ? <Check size={10} color="#fff" /> : null}</span>
                This event is online
              </button>
            </div>
          ) : null}

          {active === "apps" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black text-[#15201c]">Applications</h2>
                  <p className="mt-1 text-[12.5px] text-[#7c8584]">Design the application form members will answer.</p>
                </div>
                <button className="cta-button gap-2" onClick={addQuestion}>
                  <Plus size={15} />
                  Add question
                </button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  {fieldLabel("Application deadline")}
                  <input className={inputClass()} type="date" value={draft.deadline} onChange={(event) => updateDraft("deadline", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Selection mode")}
                  <select className={inputClass()} value={draft.selection} onChange={(event) => updateDraft("selection", event.target.value as EventDraft["selection"])}>
                    <option value="manual">Manual review by organisers</option>
                    <option value="first">First come, first served</option>
                  </select>
                </label>
              </div>
              <div className="space-y-3">
                {draft.questions.map((question, index) => (
                  <div key={question.id} className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[11px] font-black text-[#205e44]">
                        {index + 1}
                      </span>
                      <input
                        className={inputClass("flex-1 bg-white")}
                        value={question.label}
                        placeholder="Question text..."
                        onChange={(event) => updateQuestion(question.id, { label: event.target.value })}
                      />
                      <button className="icon-button" aria-label="Remove question" onClick={() => removeQuestion(question.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="grid gap-3 md:grid-cols-[180px_1fr]">
                      <select
                        className={inputClass("bg-white")}
                        value={question.type}
                        onChange={(event) => {
                          const type = event.target.value as QuestionType;
                          updateQuestion(question.id, { type, options: type === "choice" ? question.options.length ? question.options : ["", ""] : [] });
                        }}
                      >
                        <option value="short">Short answer</option>
                        <option value="long">Long answer</option>
                        <option value="choice">Multiple choice</option>
                      </select>
                      <button className={cx("chip-button bg-white", question.required && "active")} onClick={() => updateQuestion(question.id, { required: !question.required })}>
                        <span className="check-box">{question.required ? <Check size={10} color="#fff" /> : null}</span>
                        Required
                      </button>
                    </div>
                    {question.type === "choice" ? (
                      <div className="mt-3 grid gap-2">
                        {question.options.map((option, optionIndex) => (
                          <input
                            key={optionIndex}
                            className={inputClass("bg-white")}
                            value={option}
                            placeholder={`Option ${optionIndex + 1}`}
                            onChange={(event) => updateOption(question.id, optionIndex, event.target.value)}
                          />
                        ))}
                        <button className="text-left text-[12.5px] font-extrabold text-[#205e44]" onClick={() => updateQuestion(question.id, { options: [...question.options, ""] })}>
                          + Add option
                        </button>
                      </div>
                    ) : null}
                  </div>
                ))}
                {draft.questions.length === 0 ? (
                  <div className="rounded-[10px] border border-dashed border-[#d3dbd9] p-8 text-center text-[13px] font-bold text-[#7c8584]">
                    No custom questions yet.
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {active === "capacity" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Capacity & fee</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Make practical decision details visible before members apply.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  {fieldLabel("Participation fee", "EUR, use 0 for free events")}
                  <input className={inputClass()} inputMode="numeric" value={draft.fee} onChange={(event) => updateDraft("fee", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Capacity")}
                  <input className={inputClass()} inputMode="numeric" value={draft.capacity} onChange={(event) => updateDraft("capacity", event.target.value)} />
                </label>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Selection", draft.selection === "manual" ? "Manual review" : "First come"],
                  ["Applications", draft.deadline || "No deadline"],
                  ["Places", `${draft.capacity || "0"} seats`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                    <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">{label}</div>
                    <div className="mt-1 text-[14px] font-black text-[#16201d]">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {active === "media" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Media & visibility</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Prepare the public presentation without requiring final artwork.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_260px]">
                <div className="flex min-h-[220px] items-center justify-center rounded-[12px] border border-dashed border-[#cdd6d3] bg-[repeating-linear-gradient(135deg,#f6f8f7_0,#f6f8f7_12px,#edf2f0_12px,#edf2f0_24px)] text-center">
                  <div>
                    <ImageIcon className="mx-auto mb-3 text-[#9aa3a1]" size={34} />
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[.08em] text-[#8a938f]">Event cover placeholder</div>
                    <button className="back-button mt-4 gap-2">
                      <Upload size={15} />
                      Upload cover
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  <label>
                    {fieldLabel("Visibility")}
                    <select className={inputClass()} value={draft.visibility} onChange={(event) => updateDraft("visibility", event.target.value as EventDraft["visibility"])}>
                      <option value="members">ESTIEM members only</option>
                      <option value="network">Network visible</option>
                    </select>
                  </label>
                  <button className={cx("chip-button w-full justify-start", draft.featured && "active")} onClick={() => updateDraft("featured", !draft.featured)}>
                    <span className="check-box">{draft.featured ? <Check size={10} color="#fff" /> : null}</span>
                    Request featured placement
                  </button>
                  <div className="rounded-[10px] border border-[#fae6cd] bg-[#fff8ee] p-3 text-[12.5px] leading-5 text-[#6f532b]">
                    Featured placement is reviewed by the network team before it appears on the Events homepage.
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {active === "review" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Review & approval</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Run through the checklist before this appears to members.</p>
              </div>
              <div
                className={cx(
                  "rounded-[11px] border p-4",
                  allRequiredValid ? "border-[#cfe6db] bg-[#f5fbf8]" : "border-[#f5dcb6] bg-[#fff8ee]",
                )}
              >
                <div className={cx("text-[15px] font-black", allRequiredValid ? "text-[#1c6647]" : "text-[#a85e08]")}>
                  {allRequiredValid ? "Ready for approval" : "A few things still need attention"}
                </div>
                <div className="mt-1 text-[12.5px] leading-5 text-[#586360]">
                  {allRequiredValid
                    ? `Submit this draft to ${approval.team}. It will not appear on Events until approved.`
                    : "Resolve the required sections below before submitting."}
                </div>
              </div>
              <div className="rounded-[11px] border border-[#d8e9f2] bg-[#f6fbfd] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#1f6a8c]">
                      Approval route
                    </div>
                    <div className="mt-1 text-[15px] font-black text-[#15201c]">{approval.team}</div>
                    <div className="mt-1 text-[12.5px] leading-5 text-[#586360]">
                      Route: {approval.route} · expected response {approval.sla}
                    </div>
                  </div>
                  <Link href="/organizer/event-approvals" className="back-button gap-2 no-underline">
                    <Clock3 size={15} />
                    Approval queue
                  </Link>
                </div>
              </div>
              <div className="grid gap-2">
                {checklist.map((item) => {
                  const ok = sectionValid(item.step, draft);
                  return (
                    <button
                      key={item.step}
                      className="flex items-center gap-3 rounded-[9px] border border-[#e4e8e7] bg-white p-3 text-left hover:border-[#205e44]"
                      onClick={() => setActive(item.step)}
                    >
                      <span className={cx("inline-flex h-7 w-7 items-center justify-center rounded-full", ok ? "bg-[#205e44] text-white" : "bg-[#fdf2e2] text-[#a85e08]")}>
                        {ok ? <Check size={15} /> : <FileText size={15} />}
                      </span>
                      <span className="text-[13px] font-bold text-[#2c3633]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="mt-6 flex items-center justify-between border-t border-[#eef1f0] pt-4">
            <button
              className="back-button"
              disabled={activeIndex === 0}
              onClick={() => setActive(steps[Math.max(0, activeIndex - 1)].key)}
            >
              Back
            </button>
            <button
              className="cta-button"
              onClick={() => setActive(steps[Math.min(steps.length - 1, activeIndex + 1)].key)}
            >
              {active === "review" ? "Stay on review" : "Next step"}
            </button>
          </div>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-[86px] lg:self-start">
          <section className="overflow-hidden rounded-[12px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
            <div className="p-4" style={{ background: `linear-gradient(135deg,${tone.soft},#fff)` }}>
              <div className="mb-3 flex items-center justify-between">
                <Pill tone={draft.department === "career" ? "blue" : draft.department === "cultural" ? "orange" : "green"}>
                  {tone.label}
                </Pill>
                <span className="text-[11px] font-black uppercase tracking-[.06em] text-[#7c8584]">Preview</span>
              </div>
              <h3 className="m-0 text-[20px] font-black leading-tight text-[#15201c]">{draft.title || "Untitled event"}</h3>
              <p className="mt-2 line-clamp-3 text-[12.5px] leading-5 text-[#586360]">{draft.summary || "Add a short summary to explain the event."}</p>
            </div>
            <div className="space-y-2 p-4 text-[12.5px] font-bold text-[#586360]">
              <div className="flex items-center gap-2">
                <Calendar size={15} color="#9aa3a1" />
                {dateRange}
              </div>
              <div className="flex items-center gap-2">
                {draft.online ? <Globe2 size={15} color="#9aa3a1" /> : <MapPin size={15} color="#9aa3a1" />}
                {draft.online ? "Online" : `${draft.city || "City"}, ${draft.venue || "venue not set"}`}
              </div>
              <div className="flex items-center gap-2">
                <Users size={15} color="#9aa3a1" />
                {draft.capacity || "0"} places · EUR {draft.fee || "0"}
              </div>
              <div className="flex items-center gap-2">
              <ClipboardList size={15} color="#9aa3a1" />
                {draft.questions.length} application questions
              </div>
              <div className="flex items-center gap-2">
                <Clock3 size={15} color="#9aa3a1" />
                Approval: {approval.team}
              </div>
            </div>
            <div className="border-t border-[#eef1f0] p-4">
              <button className="cta-button w-full justify-center gap-2" onClick={() => setAppPreviewOpen(true)}>
                <Eye size={15} />
                Preview application form
              </button>
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-3">
              <Avatar name="Marta Kowalska" size={40} />
              <div>
                <div className="text-[13px] font-black text-[#16201d]">Marta Kowalska</div>
                <div className="text-[11.5px] text-[#7c8584]">Organizer · {draft.organiser}</div>
              </div>
            </div>
            <div className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3 text-[12.5px] leading-5 text-[#586360]">
              Your edits stay as a draft until an approver accepts the event. Approval routing depends on event type.
            </div>
          </section>
        </aside>
      </div>

      {approvalOpen ? (
        <BuilderModal title="Submit event for approval?" close={() => setApprovalOpen(false)}>
          <div className="p-5">
            <p className="m-0 text-[13px] leading-6 text-[#586360]">
              <strong className="text-[#16201d]">{draft.title}</strong> will be sent to <strong className="text-[#16201d]">{approval.team}</strong>. It will not go live until approved.
            </p>
            <div className="mt-4 rounded-[9px] border border-[#d8e9f2] bg-[#f6fbfd] p-3 text-[12.5px] leading-5 text-[#1f5f7f]">
              Approvers can approve, request changes, or reject the event. Requested changes return this draft to the organizer.
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button className="back-button" onClick={() => setApprovalOpen(false)}>
                Cancel
              </button>
              <button
                className="cta-button gap-2"
                onClick={() => {
                  setStatus("submitted");
                  setApprovalOpen(false);
                  showToast("Event submitted for approval");
                }}
              >
                <Send size={15} />
                Submit
              </button>
            </div>
          </div>
        </BuilderModal>
      ) : null}

      {appPreviewOpen ? (
        <BuilderModal title="Application form preview" close={() => setAppPreviewOpen(false)}>
          <div className="max-h-[70vh] overflow-auto p-5">
            <div className="mb-4 rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
              <div className="text-[15px] font-black text-[#16201d]">{draft.title || "Untitled event"}</div>
              <div className="mt-1 text-[12px] text-[#7c8584]">Deadline {draft.deadline || "not set"} · {draft.selection === "manual" ? "Manual review" : "First come, first served"}</div>
            </div>
            <div className="space-y-3">
              {draft.questions.map((question) => (
                <label key={question.id} className="block rounded-[9px] border border-[#e4e8e7] p-3">
                  <span className="mb-2 block text-[12.5px] font-black text-[#16201d]">
                    {question.label || "Untitled question"} {question.required ? <span className="text-[#a85e08]">*</span> : null}
                  </span>
                  {question.type === "long" ? (
                    <textarea className={inputClass("min-h-[92px]")} placeholder="Applicant answer..." />
                  ) : question.type === "choice" ? (
                    <select className={inputClass()}>
                      {question.options.filter(Boolean).map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  ) : (
                    <input className={inputClass()} placeholder="Applicant answer..." />
                  )}
                </label>
              ))}
            </div>
          </div>
        </BuilderModal>
      ) : null}

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-[140] -translate-x-1/2 rounded-full bg-[#16201d] px-4 py-2 text-[12.5px] font-bold text-white shadow-[0_12px_30px_rgba(16,32,28,.25)]">
          {toast}
        </div>
      ) : null}
    </PortalChrome>
  );
}
