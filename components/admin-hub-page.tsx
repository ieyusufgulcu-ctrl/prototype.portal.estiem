"use client";

import {
  AlertTriangle,
  Calendar,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileText,
  Filter,
  Globe2,
  LayoutGrid,
  Mail,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Avatar, cx, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type RoleView = "mine" | "lr" | "approver" | "group" | "central";
type WorkStatus = "attention" | "ready" | "waiting" | "synced";

type Responsibility = {
  id: string;
  title: string;
  kind: string;
  scope: string;
  owner: string;
  status: WorkStatus;
  due: string;
  href: string;
  metric: string;
  description: string;
  permissions: string[];
  blockers: string[];
  roles: RoleView[];
};

const roleViews: Array<{ key: RoleView; label: string; helper: string }> = [
  { key: "mine", label: "My roles", helper: "Current user" },
  { key: "lr", label: "LR", helper: "Local Group" },
  { key: "approver", label: "Approver", helper: "Event approval" },
  { key: "group", label: "Group admin", helper: "Mailing lists" },
  { key: "central", label: "Central", helper: "Network ops" },
];

const responsibilities: Responsibility[] = [
  {
    id: "lg-admin",
    title: "LG Ankara-Bilkent admin",
    kind: "Local Group management",
    scope: "Local Responsible",
    owner: "Cagan Bozkurt",
    status: "attention",
    due: "2 profile edits waiting",
    href: "/localgroups/ankara-bilkent/admin",
    metric: "42 members",
    description: "Update public LG profile, board roles, members, exchange status and local permission settings.",
    permissions: ["Edit LG public profile", "Manage board roles", "Invite/remove members", "Publish LG changes"],
    blockers: ["Board handover needs confirmation", "Exchange note is still draft"],
    roles: ["mine", "lr", "central"],
  },
  {
    id: "event-builder",
    title: "IEM Careers Summit draft",
    kind: "Event creation",
    scope: "Event Organizer",
    owner: "Marta Kowalska",
    status: "ready",
    due: "Ready for approval",
    href: "/events/builder",
    metric: "28 places",
    description: "Create and edit event page, application form, capacity, fee and media before submitting for approval.",
    permissions: ["Save event draft", "Edit application questions", "Preview public page", "Submit for approval"],
    blockers: [],
    roles: ["mine", "lr", "central"],
  },
  {
    id: "event-approval",
    title: "Event approval queue",
    kind: "Approval workflow",
    scope: "Activity Week / Career / Region",
    owner: "Approver teams",
    status: "attention",
    due: "3 open decisions",
    href: "/organizer/event-approvals",
    metric: "4 submitted",
    description: "Approve, reject or request changes from events submitted by LRs and event organizers.",
    permissions: ["Review submitted events", "Approve publication", "Request changes", "Notify organizer"],
    blockers: ["One Activity Week schedule is incomplete"],
    roles: ["mine", "approver", "central"],
  },
  {
    id: "applicant-review",
    title: "Taste of Bosphorus applicants",
    kind: "Participant selection",
    scope: "Event Organizer",
    owner: "Organizer team",
    status: "waiting",
    due: "Decision window open",
    href: "/organizer/review",
    metric: "9 applicants",
    description: "Review applications, rate fit, shortlist participants and send decisions to members.",
    permissions: ["Read application answers", "Rate applicants", "Accept/waitlist/reject", "Message applicants"],
    blockers: ["Two applicants need travel clarification"],
    roles: ["mine", "lr", "central"],
  },
  {
    id: "group-admin",
    title: "Active Members group",
    kind: "ESTIEM Group admin",
    scope: "Mailing list / access",
    owner: "Group admin",
    status: "synced",
    due: "Healthy sync",
    href: "/groups/active",
    metric: "731 members",
    description: "Inspect group visibility, join policy, authorized senders and membership sync state.",
    permissions: ["Review group members", "Manage authorized senders", "Check sync state", "Contact group admin"],
    blockers: [],
    roles: ["mine", "group", "central"],
  },
  {
    id: "member-directory",
    title: "Member directory oversight",
    kind: "Member support",
    scope: "Central / Privacy-aware",
    owner: "Portal admins",
    status: "ready",
    due: "Directory healthy",
    href: "/estiemers",
    metric: "6 sample members",
    description: "Find members by role, Local Group, region and interests while keeping contact visibility explicit.",
    permissions: ["Search members", "Open member profiles", "Use contact shortcuts", "Respect visibility settings"],
    blockers: [],
    roles: ["central"],
  },
];

const permissionRows = [
  {
    role: "Member",
    scope: "Own account",
    canManage: "Own profile, own applications",
    canApprove: "-",
    guard: "Privacy/contact visibility",
  },
  {
    role: "Local Responsible",
    scope: "Own Local Group",
    canManage: "LG profile, board, members, exchanges, local events",
    canApprove: "LG exchange participation",
    guard: "Scoped to assigned LG",
  },
  {
    role: "Event Organizer",
    scope: "Assigned event",
    canManage: "Event draft, questions, applicants, messages",
    canApprove: "Participant selection",
    guard: "Event must be approved before public publishing",
  },
  {
    role: "Event Approver",
    scope: "Development area / region",
    canManage: "Review notes and publication state",
    canApprove: "Approve, reject, request changes",
    guard: "Route depends on event type",
  },
  {
    role: "ESTIEM Group Admin",
    scope: "Assigned group",
    canManage: "Members, authorized senders, visibility policy",
    canApprove: "Join/access requests",
    guard: "Mailing list sync must stay auditable",
  },
  {
    role: "Central Admin",
    scope: "Network-wide",
    canManage: "Fallback admin, audits, emergency fixes",
    canApprove: "Central/exception flows",
    guard: "Strong audit trail required",
  },
];

function statusTone(status: WorkStatus) {
  if (status === "attention") return { label: "Needs attention", tone: "orange" as const, icon: AlertTriangle };
  if (status === "waiting") return { label: "Waiting", tone: "blue" as const, icon: Clock3 };
  if (status === "synced") return { label: "Synced", tone: "green" as const, icon: Check };
  return { label: "Ready", tone: "green" as const, icon: ShieldCheck };
}

function ResponsibilityCard({
  item,
  selected,
  onSelect,
}: {
  item: Responsibility;
  selected: boolean;
  onSelect: () => void;
}) {
  const status = statusTone(item.status);
  const Icon = status.icon;

  return (
    <button
      className={cx(
        "grid w-full grid-cols-[40px_minmax(0,1fr)_auto] items-start gap-3 rounded-[10px] border bg-white p-4 text-left transition hover:border-[#205e44] max-[560px]:grid-cols-[36px_minmax(0,1fr)]",
        selected ? "border-[#205e44] shadow-[0_8px_24px_rgba(16,32,28,.08)]" : "border-[#e4e8e7]",
      )}
      onClick={onSelect}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[9px] bg-[#e8f3ee] text-[#205e44] max-[560px]:h-9 max-[560px]:w-9">
        <Icon size={18} />
      </span>
      <span className="min-w-0">
        <span className="mb-2 flex flex-wrap items-center gap-2">
          <Pill tone={status.tone}>{status.label}</Pill>
          <span className="rounded-[6px] bg-[#f3f4f4] px-2 py-1 text-[10.5px] font-black uppercase tracking-[.04em] text-[#5f6b68]">
            {item.kind}
          </span>
        </span>
        <span className="block truncate text-[15px] font-black text-[#16201d]">{item.title}</span>
        <span className="mt-1 block text-[12px] font-semibold text-[#7c8584]">
          {item.scope} · {item.due}
        </span>
      </span>
      <span className="text-right max-[560px]:col-span-2 max-[560px]:ml-[52px] max-[560px]:text-left">
        <span className="block text-[13px] font-black text-[#205e44]">{item.metric}</span>
        <span className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#8a938f]">
          Open
          <ChevronRight size={14} />
        </span>
      </span>
    </button>
  );
}

export function AdminHubPage() {
  const [roleView, setRoleView] = useState<RoleView>("mine");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | WorkStatus>("all");
  const [selectedId, setSelectedId] = useState(responsibilities[0].id);
  const [matrixOpen, setMatrixOpen] = useState(true);
  const [toast, setToast] = useState("");

  const visibleResponsibilities = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return responsibilities.filter((item) => {
      if (!item.roles.includes(roleView)) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!needle) return true;
      return `${item.title} ${item.kind} ${item.scope} ${item.owner}`.toLowerCase().includes(needle);
    });
  }, [query, roleView, statusFilter]);

  const selected =
    responsibilities.find((item) => item.id === selectedId && item.roles.includes(roleView)) ??
    visibleResponsibilities[0] ??
    responsibilities[0];
  const openItems = visibleResponsibilities.filter((item) => item.status === "attention" || item.status === "waiting");
  const selectedStatus = statusTone(selected.status);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <PortalChrome>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ChevronRight className="rotate-180" size={15} />
          My dashboard
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className="back-button gap-2" onClick={() => showToast("Permission sync checked")}>
            <ShieldCheck size={15} />
            Check permissions
          </button>
          <Link className="cta-button gap-2 no-underline" href="/events/builder">
            <FileText size={15} />
            New event draft
          </Link>
        </div>
      </div>

      <section className="mb-5 rounded-[12px] border border-[#dbe4e1] bg-white p-5 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="eyebrow">Admin workspace</div>
            <h1 className="m-0 mt-1 text-[27px] font-black leading-tight tracking-[-.02em] text-[#15201c]">
              My Responsibilities
            </h1>
            <p className="m-0 mt-2 max-w-[760px] text-[13.5px] leading-6 text-[#6c7674]">
              One place for role-based ESTIEM work: Local Group admin, event drafts, approval queues, applicant review and group permissions.
            </p>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-3 flex items-center gap-3">
              <Avatar name="Marta Kowalska" size={42} />
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-black text-[#16201d]">Marta Kowalska</div>
                <div className="text-[11.5px] font-semibold text-[#7c8584]">Member · LG Krakow · prototype role view</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-[8px] bg-white p-2">
                <div className="text-[18px] font-black text-[#15201c]">{visibleResponsibilities.length}</div>
                <div className="text-[10.5px] font-bold text-[#7c8584]">Responsibilities</div>
              </div>
              <div className="rounded-[8px] bg-white p-2">
                <div className="text-[18px] font-black text-[#15201c]">{openItems.length}</div>
                <div className="text-[10.5px] font-bold text-[#7c8584]">Open</div>
              </div>
              <div className="rounded-[8px] bg-white p-2">
                <div className="text-[18px] font-black text-[#15201c]">6</div>
                <div className="text-[10.5px] font-bold text-[#7c8584]">Role types</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-5 rounded-[12px] border border-[#e4e8e7] bg-white p-4">
        <div className="mb-4 flex flex-wrap gap-2">
          {roleViews.map((role) => (
            <button
              key={role.key}
              className={cx(
                "rounded-[9px] border px-3 py-2 text-left transition hover:border-[#205e44]",
                roleView === role.key ? "border-[#205e44] bg-[#e8f3ee]" : "border-[#e0e5e3] bg-white",
              )}
              onClick={() => setRoleView(role.key)}
            >
              <span className="block text-[12.5px] font-black text-[#16201d]">{role.label}</span>
              <span className="block text-[10.5px] font-bold text-[#7c8584]">{role.helper}</span>
            </button>
          ))}
        </div>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="search-wrap !min-w-0">
            <Search size={15} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              className="event-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search role, scope, queue or Local Group..."
            />
          </div>
          <div className="select-wrap min-w-0">
            <Filter size={15} color="#7c8584" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              className="event-select w-full !min-w-0"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as "all" | WorkStatus)}
            >
              <option value="all">All statuses</option>
              <option value="attention">Needs attention</option>
              <option value="ready">Ready</option>
              <option value="waiting">Waiting</option>
              <option value="synced">Synced</option>
            </select>
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <section className="min-w-0 space-y-3">
          {visibleResponsibilities.length ? (
            visibleResponsibilities.map((item) => (
              <ResponsibilityCard
                key={item.id}
                item={item}
                selected={selected.id === item.id}
                onSelect={() => setSelectedId(item.id)}
              />
            ))
          ) : (
            <div className="rounded-[12px] border border-dashed border-[#d3dbd9] bg-white p-10 text-center text-[13px] font-bold text-[#7c8584]">
              No responsibilities match this view.
            </div>
          )}

          <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white">
            <button
              className="flex w-full items-center justify-between gap-3 border-b border-[#eef1f0] p-4 text-left"
              onClick={() => setMatrixOpen((open) => !open)}
            >
              <span>
                <span className="block text-[17px] font-black text-[#15201c]">Role & Permission Matrix</span>
                <span className="mt-1 block text-[12.5px] text-[#7c8584]">Prototype contract for who can manage, approve and audit.</span>
              </span>
              <span className={cx("inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#e0e5e3] transition", matrixOpen && "rotate-90")}>
                <ChevronRight size={17} />
              </span>
            </button>
            {matrixOpen ? (
              <div className="max-w-full overflow-auto">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#f8faf9] text-[10.5px] font-black uppercase tracking-[.06em] text-[#7c8584]">
                      <th className="border-b border-[#eef1f0] px-4 py-3">Role</th>
                      <th className="border-b border-[#eef1f0] px-4 py-3">Scope</th>
                      <th className="border-b border-[#eef1f0] px-4 py-3">Can manage</th>
                      <th className="border-b border-[#eef1f0] px-4 py-3">Can approve</th>
                      <th className="border-b border-[#eef1f0] px-4 py-3">Guardrail</th>
                    </tr>
                  </thead>
                  <tbody className="text-[12.5px]">
                    {permissionRows.map((row) => (
                      <tr key={row.role} className="align-top hover:bg-[#fbfdfc]">
                        <td className="border-b border-[#eef1f0] px-4 py-3 font-black text-[#16201d]">{row.role}</td>
                        <td className="border-b border-[#eef1f0] px-4 py-3 font-bold text-[#586360]">{row.scope}</td>
                        <td className="border-b border-[#eef1f0] px-4 py-3 text-[#586360]">{row.canManage}</td>
                        <td className="border-b border-[#eef1f0] px-4 py-3 text-[#586360]">{row.canApprove}</td>
                        <td className="border-b border-[#eef1f0] px-4 py-3 text-[#7c8584]">{row.guard}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        </section>

        <aside className="sticky top-[86px] min-w-0 max-h-[calc(100vh-108px)] overflow-auto rounded-[12px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)] max-xl:static max-xl:max-h-none">
          <div className="p-5" style={{ background: "linear-gradient(135deg,#e8f3ee,#fff)" }}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Pill tone={selectedStatus.tone}>{selectedStatus.label}</Pill>
              <Pill tone="neutral">{selected.scope}</Pill>
            </div>
            <h2 className="m-0 text-[21px] font-black leading-tight text-[#15201c]">{selected.title}</h2>
            <p className="mt-2 text-[13px] leading-6 text-[#586360]">{selected.description}</p>
          </div>

          <div className="space-y-4 p-5">
            <section className="grid grid-cols-2 gap-2">
              {[
                ["Owner", selected.owner],
                ["Status", selected.due],
                ["Type", selected.kind],
                ["Metric", selected.metric],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[8px] border border-[#e4e8e7] bg-[#f8faf9] p-3">
                  <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">{label}</div>
                  <div className="mt-1 truncate text-[12.5px] font-black text-[#16201d]">{value}</div>
                </div>
              ))}
            </section>

            <section className="rounded-[9px] border border-[#e4e8e7] p-4">
              <h3 className="m-0 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
                <UserCheck size={15} color="#205e44" />
                Granted actions
              </h3>
              <div className="mt-3 grid gap-2">
                {selected.permissions.map((permission) => (
                  <div key={permission} className="flex items-center gap-2 text-[12.5px] font-bold text-[#586360]">
                    <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#e8f3ee] text-[#205e44]">
                      <Check size={12} />
                    </span>
                    {permission}
                  </div>
                ))}
              </div>
            </section>

            {selected.blockers.length ? (
              <section className="rounded-[9px] border border-[#fae6cd] bg-[#fff8ee] p-4">
                <h3 className="m-0 flex items-center gap-2 text-[13px] font-black text-[#a85e08]">
                  <AlertTriangle size={15} />
                  Needs attention
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.blockers.map((blocker) => <Pill key={blocker} tone="orange">{blocker}</Pill>)}
                </div>
              </section>
            ) : (
              <section className="rounded-[9px] border border-[#cfe6db] bg-[#f5fbf8] p-4 text-[12.5px] font-bold leading-5 text-[#1c6647]">
                No blocker is attached to this responsibility in the prototype.
              </section>
            )}

            <section className="grid grid-cols-2 gap-2">
              <Link className="cta-button justify-center gap-2 no-underline" href={selected.href}>
                Open workspace
                <ChevronRight size={15} />
              </Link>
              <button className="back-button justify-center gap-2" onClick={() => showToast("Owner message draft opened")}>
                <Mail size={15} />
                Message
              </button>
              <button className="back-button justify-center gap-2" onClick={() => showToast("Audit note added")}>
                <ClipboardCheck size={15} />
                Audit note
              </button>
              <button className="back-button justify-center gap-2" onClick={() => showToast("Settings request queued")}>
                <Settings size={15} />
                Settings
              </button>
            </section>

            <section className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
              <h3 className="m-0 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
                <LayoutGrid size={15} color="#205e44" />
                Connected workspaces
              </h3>
              <div className="mt-3 grid gap-2 text-[12.5px]">
                <Link className="flex items-center gap-2 rounded-[8px] bg-white px-3 py-2 font-bold text-[#2c3633] no-underline hover:text-[#205e44]" href="/localgroups/ankara-bilkent/admin">
                  <Users size={15} color="#7c8584" />
                  Local Group Admin
                </Link>
                <Link className="flex items-center gap-2 rounded-[8px] bg-white px-3 py-2 font-bold text-[#2c3633] no-underline hover:text-[#205e44]" href="/organizer/event-approvals">
                  <Calendar size={15} color="#7c8584" />
                  Event Approval Queue
                </Link>
                <Link className="flex items-center gap-2 rounded-[8px] bg-white px-3 py-2 font-bold text-[#2c3633] no-underline hover:text-[#205e44]" href="/groups/active">
                  <Globe2 size={15} color="#7c8584" />
                  ESTIEM Group Detail
                </Link>
              </div>
            </section>
          </div>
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
