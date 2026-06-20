"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Bug,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  HelpCircle,
  KeyRound,
  LifeBuoy,
  Mail,
  MessageSquare,
  Paperclip,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { ReactNode, useMemo, useState } from "react";
import { PortalChrome } from "./portal-chrome";
import { cx, Pill } from "./portal-ui";

type RequestType = "bug" | "account" | "mailing" | "privacy" | "feature" | "other";
type Priority = "low" | "normal" | "urgent";

type TicketDraft = {
  type: RequestType;
  priority: Priority;
  title: string;
  page: string;
  description: string;
  contact: string;
  canShareDiagnostics: boolean;
};

const requestTypes: Array<{ key: RequestType; label: string; helper: string; icon: ReactNode }> = [
  { key: "bug", label: "Portal bug", helper: "Something is broken or confusing", icon: <Bug size={16} /> },
  { key: "account", label: "Account/access", helper: "Login, permissions or roles", icon: <KeyRound size={16} /> },
  { key: "mailing", label: "Mailing list", helper: "Groups, senders or email sync", icon: <Mail size={16} /> },
  { key: "privacy", label: "Data/privacy request", helper: "Export, deletion or visibility", icon: <ShieldCheck size={16} /> },
  { key: "feature", label: "Feature suggestion", helper: "A portal improvement idea", icon: <Sparkles size={16} /> },
  { key: "other", label: "Other ITC support", helper: "Not sure where it belongs", icon: <HelpCircle size={16} /> },
];

const sampleTickets = [
  { id: "ITC-128", title: "Cannot update Local Group board role", type: "Account/access", status: "Triaged", owner: "Frontend + portal admin", age: "1 day" },
  { id: "ITC-127", title: "Event application email did not arrive", type: "Mailing list", status: "Waiting for logs", owner: "Mail responsible", age: "2 days" },
  { id: "ITC-126", title: "Request export of application history", type: "Data/privacy", status: "Needs VPA/FLC check", owner: "Support intake", age: "3 days" },
];

const initialDraft: TicketDraft = {
  type: "bug",
  priority: "normal",
  title: "Event page does not show application deadline clearly",
  page: "/event/6925",
  description:
    "The deadline exists in the event information, but it is hard to notice when scanning the page on mobile.",
  contact: "marta.kowalska@estiem.org",
  canShareDiagnostics: true,
};

function inputClass(className?: string) {
  return cx(
    "w-full rounded-[8px] border border-[#d8dedc] bg-[#fcfdfc] px-3 py-2.5 text-[13px] text-[#16201d] outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]",
    className,
  );
}

function fieldLabel(label: string, helper?: string) {
  return (
    <span className="mb-1.5 block">
      <span className="block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#7c8584]">{label}</span>
      {helper ? <span className="mt-0.5 block text-[11.5px] text-[#9aa3a1]">{helper}</span> : null}
    </span>
  );
}

function priorityTone(priority: Priority) {
  if (priority === "urgent") return "red" as const;
  if (priority === "low") return "neutral" as const;
  return "green" as const;
}

export function SupportRequestPage() {
  const [draft, setDraft] = useState<TicketDraft>(initialDraft);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState("");

  const selectedType = requestTypes.find((type) => type.key === draft.type) ?? requestTypes[0];

  const readiness = useMemo(() => {
    return [
      { label: "Request type selected", done: Boolean(draft.type) },
      { label: "Short title explains the issue", done: draft.title.trim().length >= 12 },
      { label: "Page or workflow context added", done: draft.page.trim().length >= 2 },
      { label: "Description includes expected result", done: draft.description.trim().length >= 30 },
      { label: "Contact email available", done: draft.contact.includes("@") },
    ];
  }, [draft]);

  const readyCount = readiness.filter((item) => item.done).length;
  const ready = readyCount === readiness.length;

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const updateDraft = <K extends keyof TicketDraft>(key: K, value: TicketDraft[K]) => {
    setSubmitted(false);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const submit = () => {
    if (!ready) {
      showToast("Add the missing ticket details first");
      return;
    }
    setSubmitted(true);
    showToast("Support request drafted");
  };

  return (
    <PortalChrome>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/prototype" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ArrowLeft size={15} />
          Prototype navigator
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className="back-button gap-2" onClick={() => showToast("Draft saved")}>
            <Save size={15} />
            Save draft
          </button>
          <button className="cta-button gap-2" onClick={submit}>
            <Send size={15} />
            Submit request
          </button>
        </div>
      </div>

      <section className="mb-5 overflow-hidden rounded-[12px] border border-[#dbe4e1] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="h-1 bg-[linear-gradient(90deg,#205e44_0_24%,#761214_24%_43%,#0c2b5e_43%_62%,#f78f1e_62%_81%,#3491bd_81%_100%)]" />
        <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div>
            <div className="eyebrow">ITC support concept</div>
            <h1 className="m-0 mt-1 text-[27px] font-black leading-tight text-[#15201c]">
              Support Request
            </h1>
            <p className="m-0 mt-2 max-w-[760px] text-[13.5px] leading-6 text-[#6c7674]">
              A lightweight ticket-style intake for portal bugs, account problems, mailing list issues, privacy requests and feature suggestions.
              The goal is to make requests easier to track, assign and learn from.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Pill tone="blue">Goal 5</Pill>
              <Pill tone={priorityTone(draft.priority)}>Priority: {draft.priority}</Pill>
              <Pill tone={ready ? "green" : "orange"}>{readyCount}/{readiness.length} ready</Pill>
              {submitted ? <Pill tone="green">Request drafted</Pill> : null}
            </div>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <LifeBuoy size={16} color="#205e44" />
              Intake model
            </div>
            <div className="grid gap-2 text-[12.5px]">
              {[
                ["Submit", "Member or leader sends structured request"],
                ["Triage", "ITC assigns category, priority and owner"],
                ["Resolve", "Responsible person updates status"],
                ["Learn", "Recurring issues become product backlog input"],
              ].map(([title, desc], index) => (
                <div key={title} className="grid grid-cols-[26px_minmax(0,1fr)] gap-3 rounded-[8px] bg-white p-2.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e8f3ee] text-[11px] font-black text-[#205e44]">{index + 1}</span>
                  <span>
                    <span className="block font-black text-[#15201c]">{title}</span>
                    <span className="mt-0.5 block leading-4 text-[#7c8584]">{desc}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white p-5">
          <div className="mb-4">
            <h2 className="m-0 text-[18px] font-black text-[#15201c]">Request details</h2>
            <p className="m-0 mt-1 text-[12.5px] leading-5 text-[#7c8584]">
              This is a prototype of the information ITC could ask for before a request reaches the team.
            </p>
          </div>

          <div className="grid gap-4">
            <div>
              {fieldLabel("Request type")}
              <div className="grid gap-2 md:grid-cols-2">
                {requestTypes.map((type) => (
                  <button
                    key={type.key}
                    className={cx(
                      "flex items-start gap-3 rounded-[9px] border p-3 text-left transition hover:border-[#205e44]",
                      draft.type === type.key ? "border-[#205e44] bg-[#e8f3ee]" : "border-[#e4e8e7] bg-white",
                    )}
                    onClick={() => updateDraft("type", type.key)}
                  >
                    <span className={cx("inline-flex h-8 w-8 flex-none items-center justify-center rounded-[8px]", draft.type === type.key ? "bg-[#205e44] text-white" : "bg-[#f3f6f5] text-[#205e44]")}>
                      {type.icon}
                    </span>
                    <span>
                      <span className="block text-[13px] font-black text-[#16201d]">{type.label}</span>
                      <span className="mt-0.5 block text-[11.5px] leading-4 text-[#7c8584]">{type.helper}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_190px]">
              <label>
                {fieldLabel("Short title")}
                <input className={inputClass()} value={draft.title} onChange={(event) => updateDraft("title", event.target.value)} />
              </label>
              <label>
                {fieldLabel("Priority")}
                <select className={inputClass()} value={draft.priority} onChange={(event) => updateDraft("priority", event.target.value as Priority)}>
                  <option value="low">Low</option>
                  <option value="normal">Normal</option>
                  <option value="urgent">Urgent</option>
                </select>
              </label>
            </div>

            <label>
              {fieldLabel("Affected page or workflow", "Route, page title or process name")}
              <input className={inputClass()} value={draft.page} onChange={(event) => updateDraft("page", event.target.value)} />
            </label>

            <label>
              {fieldLabel("Description", "What happened, what you expected, and any useful context")}
              <textarea
                className={inputClass("min-h-[132px] resize-y leading-6")}
                value={draft.description}
                onChange={(event) => updateDraft("description", event.target.value)}
              />
            </label>

            <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
              <label>
                {fieldLabel("Contact email")}
                <input className={inputClass()} value={draft.contact} onChange={(event) => updateDraft("contact", event.target.value)} />
              </label>
              <button
                className="mt-auto flex min-h-[42px] items-center justify-center gap-2 rounded-[8px] border border-[#e4e8e7] bg-white px-3 py-2 text-[12.5px] font-black text-[#2c3633] hover:border-[#205e44]"
                onClick={() => showToast("Attachment picker mocked")}
              >
                <Paperclip size={15} />
                Add screenshot
              </button>
            </div>

            <button
              className="flex w-full items-start gap-3 rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3 text-left hover:border-[#205e44]"
              onClick={() => updateDraft("canShareDiagnostics", !draft.canShareDiagnostics)}
            >
              <span className={cx("mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-[6px] border", draft.canShareDiagnostics ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#cdd6d3] bg-white text-transparent")}>
                <Check size={14} />
              </span>
              <span>
                <span className="block text-[13px] font-black text-[#16201d]">Allow ITC to see basic diagnostics for this request</span>
                <span className="mt-0.5 block text-[12px] leading-5 text-[#7c8584]">
                  Example: browser, device type and affected portal route. Sensitive data would still need clear rules.
                </span>
              </span>
            </button>
          </div>
        </section>

        <aside className="min-w-0 space-y-4 lg:sticky lg:top-[86px] lg:self-start">
          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <FileText size={15} color="#205e44" />
              Ticket preview
            </div>
            <div className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3">
              <div className="mb-2 flex flex-wrap gap-2">
                <Pill tone="blue">{selectedType.label}</Pill>
                <Pill tone={priorityTone(draft.priority)}>{draft.priority}</Pill>
              </div>
              <div className="text-[14px] font-black text-[#15201c]">{draft.title || "Untitled request"}</div>
              <div className="mt-1 text-[12px] font-bold text-[#7c8584]">{draft.page || "No page added"}</div>
              <p className="m-0 mt-3 line-clamp-5 text-[12.5px] leading-5 text-[#586360]">{draft.description}</p>
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 text-[13px] font-black text-[#15201c]">Submission readiness</div>
            <div className="grid gap-2">
              {readiness.map((item) => (
                <div key={item.label} className="flex items-center gap-2 rounded-[8px] bg-[#f8faf9] px-3 py-2 text-[12.5px] font-bold text-[#586360]">
                  <span className={cx("inline-flex h-5 w-5 items-center justify-center rounded-full", item.done ? "bg-[#205e44] text-white" : "bg-[#e0e5e3] text-[#8a938f]")}>
                    {item.done ? <Check size={12} /> : <X size={12} />}
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <Clock3 size={15} color="#205e44" />
              Example queue
            </div>
            <div className="grid gap-2">
              {sampleTickets.map((ticket) => (
                <div key={ticket.id} className="rounded-[8px] border border-[#eef1f0] bg-[#f8faf9] p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-[12px] font-black text-[#205e44]">{ticket.id}</div>
                    <div className="text-[10.5px] font-bold text-[#8a938f]">{ticket.age}</div>
                  </div>
                  <div className="mt-1 text-[12.5px] font-black text-[#15201c]">{ticket.title}</div>
                  <div className="mt-1 flex items-center gap-1 text-[11.5px] text-[#7c8584]">
                    {ticket.status}
                    <ChevronRight size={12} />
                    {ticket.owner}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[12px] border border-[#fae6cd] bg-[#fffaf4] p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 flex-none" size={16} color="#a85e08" />
              <p className="m-0 text-[12.5px] leading-5 text-[#7a5b2f]">
                Privacy and account deletion requests should be routed with the responsible board member and FLC, not treated as a normal bug ticket.
              </p>
            </div>
          </section>
        </aside>
      </div>

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-[140] -translate-x-1/2 rounded-full bg-[#16201d] px-4 py-2 text-[12.5px] font-bold text-white shadow-[0_12px_30px_rgba(16,32,28,.25)]">
          {toast}
        </div>
      ) : null}
    </PortalChrome>
  );
}
