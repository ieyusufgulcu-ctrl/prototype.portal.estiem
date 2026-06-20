"use client";

import {
  AlertTriangle,
  Camera,
  Check,
  ChevronLeft,
  Clock3,
  Copy,
  ExternalLink,
  Globe2,
  KeyRound,
  Mail,
  MessageCircle,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ankBilBoard,
  ankBilMembers,
  findLocalGroup,
} from "@/lib/portal-data";
import { Avatar, cx, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type AdminTab = "overview" | "profile" | "board" | "members" | "exchange" | "groups" | "settings";
type MemberFilter = "all" | "Board" | "Active" | "Newcomer" | "Alumni" | "Pending";
type PermissionLevel = "lr" | "board" | "members" | "portal";
type GroupVisibility = "Public" | "Private" | "Restricted";
type GroupPolicy = "Open" | "Request access" | "Invite only" | "Admin only";
type GroupSync = "Synced" | "Pending sync" | "Needs review";

type AdminMember = {
  id: string;
  name: string;
  email: string;
  status: MemberFilter;
  roles: string[];
  joined: string;
  active: string;
};

type BoardRole = {
  id: string;
  name: string;
  role: string;
  email: string;
  term: string;
};

type ManagedMailGroup = {
  id: string;
  name: string;
  email: string;
  kind: string;
  visibility: GroupVisibility;
  policy: GroupPolicy;
  sync: GroupSync;
  members: number;
  admin: string;
  description: string;
  primary?: boolean;
};

const tabs: Array<{ key: AdminTab; label: string; sub: string }> = [
  { key: "overview", label: "Overview", sub: "Health, tasks, updates" },
  { key: "profile", label: "Public Profile", sub: "Cover, intro, links" },
  { key: "board", label: "Board & Roles", sub: "Current mandate" },
  { key: "members", label: "Members", sub: "Directory and requests" },
  { key: "exchange", label: "Exchange", sub: "Availability and history" },
  { key: "groups", label: "ESTIEM Groups", sub: "Mailing lists & sync" },
  { key: "settings", label: "Settings", sub: "Permissions & privacy" },
];

function adminMemberStatus(status?: string): MemberFilter {
  if (status === "Board") return "Board";
  if (status === "Alumni") return "Alumni";
  if (status === "New") return "Newcomer";
  return "Active";
}

const memberRows: AdminMember[] = [
  ...ankBilMembers.map((member, index) => ({
    id: `m${index + 1}`,
    name: member.name,
    email: `${member.name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\./, "").replace(/\.$/, "")}@estiem.org`,
    status: adminMemberStatus(member.status),
    roles: member.status === "Board" ? [member.role] : member.status === "Leader" ? [member.role] : [],
    joined: index < 4 ? "Sep 2023" : "Feb 2024",
    active: index % 2 === 0 ? "Active today" : "Active this week",
  })),
  {
    id: "pending-1",
    name: "Ada Erdem",
    email: "ada.erdem@estiem.org",
    status: "Pending",
    roles: [],
    joined: "Requested yesterday",
    active: "Pending approval",
  },
  {
    id: "pending-2",
    name: "Kerem Soylu",
    email: "kerem.soylu@estiem.org",
    status: "Pending",
    roles: [],
    joined: "Requested 2 days ago",
    active: "Pending approval",
  },
];

const initialManagedGroups: ManagedMailGroup[] = [
  {
    id: "lg-main",
    name: "Ankara-Bilkent",
    email: "ankara-bilkent@estiem.org",
    kind: "Local Group mailing list",
    visibility: "Private",
    policy: "Request access",
    sync: "Synced",
    members: 42,
    admin: "Cagan Bozkurt",
    description: "Main mailing list for all active members of Local Group Ankara-Bilkent.",
    primary: true,
  },
  {
    id: "lg-board",
    name: "ankara-bilkent.board",
    email: "board.ankara-bilkent@estiem.org",
    kind: "Board",
    visibility: "Private",
    policy: "Invite only",
    sync: "Synced",
    members: 5,
    admin: "Cagan Bozkurt",
    description: "Current board coordination, handover and internal decisions.",
  },
  {
    id: "lg-exchange",
    name: "ankara-bilkent.exchange",
    email: "exchange.ankara-bilkent@estiem.org",
    kind: "Exchange",
    visibility: "Restricted",
    policy: "Admin only",
    sync: "Pending sync",
    members: 7,
    admin: "Ege Demir",
    description: "Exchange hosts, travel planning and incoming guest coordination.",
  },
  {
    id: "lg-alumni",
    name: "ankara-bilkent.alumni",
    email: "alumni.ankara-bilkent@estiem.org",
    kind: "Alumni",
    visibility: "Restricted",
    policy: "Invite only",
    sync: "Needs review",
    members: 18,
    admin: "Selin Arslan",
    description: "Alumni contacts, mentorship and long-term local support.",
  },
];

function inputClass(className?: string) {
  return cx(
    "w-full rounded-[8px] border border-[#d8dedc] bg-[#fcfdfc] px-3 py-2.5 text-[13px] text-[#16201d] outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]",
    className,
  );
}

function label(text: string, helper?: string) {
  return (
    <span className="mb-1.5 block">
      <span className="block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#7c8584]">{text}</span>
      {helper ? <span className="mt-0.5 block text-[11.5px] text-[#9aa3a1]">{helper}</span> : null}
    </span>
  );
}

function statusTone(status: MemberFilter) {
  if (status === "Board") return "orange";
  if (status === "Pending") return "blue";
  if (status === "Alumni") return "neutral";
  return "green";
}

function syncTone(sync: GroupSync) {
  if (sync === "Synced") return "green";
  if (sync === "Pending sync") return "orange";
  return "red";
}

function permissionText(level: PermissionLevel) {
  if (level === "lr") return "Local Responsible";
  if (level === "board") return "Board members";
  if (level === "members") return "All active members";
  return "Portal admins only";
}

function MemberDrawer({ member, close }: { member: AdminMember; close: () => void }) {
  return (
    <>
      <button className="overlay" aria-label="Close member drawer" onClick={close} />
      <aside className="side-panel">
        <div className="bg-[#205e44] px-5 py-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={member.name} size={46} />
              <div className="min-w-0">
                <h2 className="m-0 truncate text-[18px] font-black">{member.name}</h2>
                <p className="m-0 mt-1 truncate text-[12.5px] text-white/80">{member.email}</p>
              </div>
            </div>
            <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={close} aria-label="Close">
              <X size={17} />
            </button>
          </div>
        </div>
        <div className="space-y-4 p-5">
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-3 flex items-center justify-between">
              <Pill tone={statusTone(member.status)}>{member.status}</Pill>
              <span className="text-[11.5px] font-bold text-[#7c8584]">{member.active}</span>
            </div>
            <div className="text-[12px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Roles</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {member.roles.length ? member.roles.map((role) => <Pill key={role} tone="green">{role}</Pill>) : <span className="text-[12.5px] text-[#7c8584]">No roles assigned yet.</span>}
            </div>
          </div>
          <button className="cta-button w-full justify-center gap-2">
            <Mail size={15} />
            Message member
          </button>
          <button className="back-button w-full justify-center gap-2">
            <ShieldCheck size={15} />
            Edit roles
          </button>
        </div>
      </aside>
    </>
  );
}

export function LocalGroupAdminPage({ slug = "ankara-bilkent" }: { slug?: string }) {
  const group = findLocalGroup(slug);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [profile, setProfile] = useState({
    description:
      "LG Ankara-Bilkent brings together industrial engineering students around a culture of curiosity, hospitality, and getting things done.",
    website: "https://estiem.org/localgroups/ankara-bilkent",
    instagram: "@estiem_ankara_bilkent",
    address: "Bilkent University, Faculty of Engineering, Ankara",
    coverReady: true,
    boardPhoto: false,
    showMembers: false,
    exchangeOpen: group.exchangeOpen,
  });
  const [settings, setSettings] = useState({
    profilePublic: true,
    allowJoinRequests: true,
    workspaceSync: true,
    requireLrApproval: true,
    editProfile: "board" as PermissionLevel,
    manageBoard: "lr" as PermissionLevel,
    manageMembers: "board" as PermissionLevel,
    manageGroups: "lr" as PermissionLevel,
  });
  const [board, setBoard] = useState<BoardRole[]>(
    ankBilBoard.map((person, index) => ({
      id: `b${index + 1}`,
      name: person.name,
      role: person.role,
      email: `${person.name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\./, "").replace(/\.$/, "")}@estiem.org`,
      term: "Sep 2025 - Aug 2026",
    })),
  );
  const [members, setMembers] = useState(memberRows);
  const [managedGroups, setManagedGroups] = useState(initialManagedGroups);
  const [query, setQuery] = useState("");
  const [groupQuery, setGroupQuery] = useState("");
  const [filter, setFilter] = useState<MemberFilter>("all");
  const [selectedMember, setSelectedMember] = useState<AdminMember | null>(null);
  const [toast, setToast] = useState("");
  const [dirty, setDirty] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMember(null);
        setPublishOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pending = members.filter((member) => member.status === "Pending").length;
  const unsyncedGroups = managedGroups.filter((mailGroup) => mailGroup.sync !== "Synced").length;
  const completenessItems = [
    Boolean(profile.description.trim()),
    Boolean(profile.website.trim()),
    Boolean(profile.instagram.trim()),
    Boolean(profile.address.trim()),
    profile.coverReady,
    board.length >= 3,
    profile.exchangeOpen,
  ];
  const completeness = Math.round((completenessItems.filter(Boolean).length / completenessItems.length) * 100);
  const overviewTasks = [
    {
      title: `${pending} member requests need review`,
      detail: "Approve newcomers or ask for more context.",
      action: () => {
        setTab("members");
        setFilter("Pending");
      },
      urgent: pending > 0,
    },
    {
      title: `${unsyncedGroups} ESTIEM Groups need sync attention`,
      detail: "Refresh Google Workspace state and review policy mismatches.",
      action: () => setTab("groups"),
      urgent: unsyncedGroups > 0,
    },
    {
      title: profile.boardPhoto ? "Board photo is ready" : "Board photo is still missing",
      detail: "A current board photo makes the public LG profile feel maintained.",
      action: () => setTab("profile"),
      urgent: !profile.boardPhoto,
    },
  ];

  const filteredMembers = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return members.filter((member) => {
      if (filter !== "all" && member.status !== filter) return false;
      if (!needle) return true;
      return `${member.name} ${member.email} ${member.roles.join(" ")} ${member.status}`.toLowerCase().includes(needle);
    });
  }, [members, query, filter]);

  const filteredGroups = useMemo(() => {
    const needle = groupQuery.trim().toLowerCase();
    if (!needle) return managedGroups;
    return managedGroups.filter((mailGroup) =>
      `${mailGroup.name} ${mailGroup.email} ${mailGroup.kind} ${mailGroup.admin} ${mailGroup.description}`
        .toLowerCase()
        .includes(needle),
    );
  }, [managedGroups, groupQuery]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const setProfileValue = <K extends keyof typeof profile>(key: K, value: (typeof profile)[K]) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setDirty(true);
  };

  const setSettingValue = <K extends keyof typeof settings>(key: K, value: (typeof settings)[K]) => {
    setSettings((current) => ({ ...current, [key]: value }));
    setDirty(true);
  };

  const approveMember = (id: string) => {
    setMembers((current) => current.map((member) => (member.id === id ? { ...member, status: "Newcomer", active: "Approved today" } : member)));
    setDirty(true);
    showToast("Member request approved");
  };

  const removeBoard = (id: string) => {
    setBoard((current) => current.filter((role) => role.id !== id));
    setDirty(true);
    showToast("Board role removed");
  };

  const addBoardMember = () => {
    const candidate = members.find((member) => !board.some((role) => role.name === member.name) && member.status !== "Pending");
    if (!candidate) {
      showToast("No eligible member found");
      return;
    }
    setBoard((current) => [
      ...current,
      {
        id: `b${Date.now()}`,
        name: candidate.name,
        role: "Project Responsible",
        email: candidate.email,
        term: "Sep 2025 - Aug 2026",
      },
    ]);
    setDirty(true);
    showToast(`${candidate.name} added to board roles`);
  };

  const addManagedGroup = () => {
    const nextNumber = managedGroups.length + 1;
    setManagedGroups((current) => [
      ...current,
      {
        id: `lg-new-${Date.now()}`,
        name: `ankara-bilkent.project-${nextNumber}`,
        email: `project-${nextNumber}.ankara-bilkent@estiem.org`,
        kind: "Project",
        visibility: "Private",
        policy: "Invite only",
        sync: "Pending sync",
        members: 0,
        admin: group.localResponsible,
        description: "New project coordination list. Configure policy before inviting members.",
      },
    ]);
    setDirty(true);
    showToast("Project group created as draft");
  };

  const syncManagedGroup = (id: string) => {
    setManagedGroups((current) =>
      current.map((mailGroup) =>
        mailGroup.id === id ? { ...mailGroup, sync: "Synced" as GroupSync } : mailGroup,
      ),
    );
    showToast("Workspace sync refreshed");
  };

  const updateManagedGroup = <K extends keyof ManagedMailGroup>(id: string, key: K, value: ManagedMailGroup[K]) => {
    setManagedGroups((current) =>
      current.map((mailGroup) => (mailGroup.id === id ? { ...mailGroup, [key]: value } : mailGroup)),
    );
    setDirty(true);
  };

  const publish = () => {
    setDirty(false);
    setPublishOpen(false);
    showToast("Local Group profile published");
  };

  return (
    <PortalChrome active="localgroups">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/localgroups/${group.slug}`} className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ChevronLeft size={15} />
          Public LG profile
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className="back-button gap-2" onClick={() => showToast("Draft saved")}>
            <Save size={15} />
            Save draft
          </button>
          <button className="cta-button gap-2" onClick={() => setPublishOpen(true)}>
            <Upload size={15} />
            Publish changes
          </button>
        </div>
      </div>

      <section className="mb-5 overflow-hidden rounded-[12px] border border-[#dbe4e1] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="p-5">
            <div className="eyebrow">Local Group admin</div>
            <h1 className="m-0 mt-1 text-[27px] font-black leading-tight tracking-[-.02em] text-[#15201c]">
              Manage LG {group.name}
            </h1>
            <p className="m-0 mt-2 max-w-[760px] text-[13.5px] leading-6 text-[#6c7674]">
              Maintain the public profile, board roles, member access and exchange availability from one compact workspace.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Pill tone="green">{group.region}</Pill>
              <Pill tone="orange">{group.status} Member</Pill>
              <Pill tone={dirty ? "orange" : "neutral"}>{dirty ? "Unpublished changes" : "Synced"}</Pill>
            </div>
          </div>
          <div className="border-t border-[#eef1f0] bg-[#f8faf9] p-5 lg:border-l lg:border-t-0">
            <div className="mb-2 flex items-center justify-between text-[12px] font-extrabold text-[#586360]">
              <span>Public profile completeness</span>
              <span>{completeness}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e3e9e7]">
              <div className="h-full rounded-full bg-[linear-gradient(90deg,#205e44,#3491bd)]" style={{ width: `${completeness}%` }} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[12px]">
              <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-3">
                <div className="text-[18px] font-black text-[#15201c]">{members.length}</div>
                <div className="font-bold text-[#7c8584]">Members</div>
              </div>
              <button className="rounded-[8px] border border-[#fae6cd] bg-[#fff8ee] p-3 text-left" onClick={() => { setTab("members"); setFilter("Pending"); }}>
                <div className="text-[18px] font-black text-[#a85e08]">{pending}</div>
                <div className="font-bold text-[#7c8584]">Pending</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)_310px]">
        <aside className="space-y-2 lg:sticky lg:top-[86px] lg:self-start">
          {tabs.map((item) => (
            <button
              key={item.key}
              className={cx(
                "flex w-full items-start justify-between gap-3 rounded-[10px] border bg-white p-3 text-left transition hover:border-[#205e44]",
                tab === item.key ? "border-[#205e44] shadow-[0_8px_22px_rgba(16,32,28,.08)]" : "border-[#e4e8e7]",
              )}
              onClick={() => setTab(item.key)}
            >
              <span>
                <span className="block text-[13px] font-black text-[#16201d]">{item.label}</span>
                <span className="block text-[11.5px] leading-4 text-[#7c8584]">{item.sub}</span>
              </span>
              {item.key === "members" && pending ? (
                <span className="rounded-full bg-[#fdf2e2] px-2 py-0.5 text-[10.5px] font-black text-[#a85e08]">{pending}</span>
              ) : item.key === "groups" && unsyncedGroups ? (
                <span className="rounded-full bg-[#f6ece9] px-2 py-0.5 text-[10.5px] font-black text-[#9a3b3d]">{unsyncedGroups}</span>
              ) : null}
            </button>
          ))}
        </aside>

        <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white p-5">
          {tab === "overview" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black text-[#15201c]">Local Group health</h2>
                  <p className="mt-1 text-[12.5px] text-[#7c8584]">
                    A compact control room for profile quality, member requests, group sync and permission hygiene.
                  </p>
                </div>
                <Link href={`/localgroups/${group.slug}`} className="back-button gap-2 no-underline">
                  <ExternalLink size={15} />
                  Open public profile
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Profile", `${completeness}%`, <UserCheck key="profile" size={18} />, completeness >= 85 ? "#205e44" : "#a85e08"],
                  ["Members", String(members.length), <Users key="members" size={18} />, "#205e44"],
                  ["Board roles", String(board.length), <ShieldCheck key="board" size={18} />, "#0c2b5e"],
                  ["Groups", String(managedGroups.length), <Globe2 key="groups" size={18} />, unsyncedGroups ? "#a85e08" : "#205e44"],
                ].map(([metric, value, icon, color]) => (
                  <div key={String(metric)} className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">{metric}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-white" style={{ color: String(color) }}>
                        {icon}
                      </span>
                    </div>
                    <div className="text-[25px] font-black leading-none text-[#15201c]">{value}</div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
                <section className="rounded-[11px] border border-[#e4e8e7] p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="m-0 text-[15px] font-black text-[#15201c]">Needs attention</h3>
                      <p className="m-0 mt-1 text-[12px] text-[#7c8584]">Tasks collected from the unfinished admin panels.</p>
                    </div>
                    <Pill tone={overviewTasks.some((task) => task.urgent) ? "orange" : "green"}>
                      {overviewTasks.filter((task) => task.urgent).length} open
                    </Pill>
                  </div>
                  <div className="space-y-2">
                    {overviewTasks.map((task) => (
                      <button
                        key={task.title}
                        className="flex w-full items-start gap-3 rounded-[9px] border border-[#eef1f0] bg-white p-3 text-left hover:border-[#205e44]"
                        onClick={task.action}
                      >
                        <span
                          className={cx(
                            "mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-[8px]",
                            task.urgent ? "bg-[#fdf2e2] text-[#a85e08]" : "bg-[#e8f3ee] text-[#205e44]",
                          )}
                        >
                          {task.urgent ? <AlertTriangle size={16} /> : <Check size={16} />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-black text-[#16201d]">{task.title}</span>
                          <span className="mt-0.5 block text-[11.5px] leading-5 text-[#7c8584]">{task.detail}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                <section className="rounded-[11px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                  <h3 className="m-0 text-[15px] font-black text-[#15201c]">Public preview</h3>
                  <div className="mt-3 overflow-hidden rounded-[10px] border border-[#e4e8e7] bg-white">
                    <div className="h-20" style={{ background: group.cover }} />
                    <div className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={group.name} size={42} />
                        <div className="min-w-0">
                          <div className="truncate text-[14px] font-black text-[#16201d]">LG {group.name}</div>
                          <div className="truncate text-[11.5px] text-[#7c8584]">{group.region} · {members.length} members</div>
                        </div>
                      </div>
                      <p className="mt-3 line-clamp-3 text-[12.5px] leading-5 text-[#586360]">{profile.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Pill tone="green">{profile.exchangeOpen ? "Exchange open" : "Exchange closed"}</Pill>
                        <Pill tone={profile.showMembers ? "blue" : "neutral"}>{profile.showMembers ? "Members public" : "Members private"}</Pill>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              <section className="rounded-[11px] border border-[#e4e8e7] p-4">
                <h3 className="m-0 text-[15px] font-black text-[#15201c]">Recent admin activity</h3>
                <div className="mt-3 space-y-3">
                  {[
                    ["Today", "Ada Erdem requested to join LG Ankara-Bilkent", "Members"],
                    ["Yesterday", "Exchange list moved to pending Workspace sync", "ESTIEM Groups"],
                    ["2 days ago", `${group.localResponsible} updated public profile text`, "Profile"],
                    ["Last week", "Board term dates were refreshed for Sep 2025 - Aug 2026", "Board"],
                  ].map(([when, title, area]) => (
                    <div key={title} className="grid grid-cols-[82px_1fr_auto] items-start gap-3 border-t border-[#eef1f0] pt-3 first:border-0 first:pt-0 max-[640px]:grid-cols-1">
                      <span className="text-[11.5px] font-black text-[#205e44]">{when}</span>
                      <span className="text-[13px] font-bold leading-5 text-[#2c3633]">{title}</span>
                      <Pill tone="neutral">{area}</Pill>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : null}

          {tab === "profile" ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black text-[#15201c]">Public profile</h2>
                  <p className="mt-1 text-[12.5px] text-[#7c8584]">These fields appear on the public Local Group profile.</p>
                </div>
                <Link href={`/localgroups/${group.slug}`} className="back-button gap-2 no-underline">
                  <ExternalLink size={15} />
                  View public page
                </Link>
              </div>

              <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_250px]">
                <div className="space-y-4">
                  <label className="block">
                    {label("Short description")}
                    <textarea className={inputClass("min-h-[126px] resize-y leading-6")} value={profile.description} onChange={(event) => setProfileValue("description", event.target.value)} />
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label>
                      {label("Website")}
                      <input className={inputClass()} value={profile.website} onChange={(event) => setProfileValue("website", event.target.value)} />
                    </label>
                    <label>
                      {label("Instagram")}
                      <input className={inputClass()} value={profile.instagram} onChange={(event) => setProfileValue("instagram", event.target.value)} />
                    </label>
                  </div>
                  <label>
                    {label("Address / map label")}
                    <input className={inputClass()} value={profile.address} onChange={(event) => setProfileValue("address", event.target.value)} />
                  </label>
                </div>
                <div className="space-y-3">
                  <button className="flex min-h-[120px] w-full items-center justify-center rounded-[10px] border border-dashed border-[#cdd6d3] bg-[#f8faf9] text-center" onClick={() => setProfileValue("coverReady", true)}>
                    <span>
                      <Camera className="mx-auto mb-2 text-[#9aa3a1]" size={28} />
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[.08em] text-[#8a938f]">
                        {profile.coverReady ? "cover image ready" : "upload cover image"}
                      </span>
                    </span>
                  </button>
                  <button className="cta-button w-full justify-center gap-2" onClick={() => setProfileValue("boardPhoto", true)}>
                    <Upload size={15} />
                    {profile.boardPhoto ? "Board photo uploaded" : "Upload board photo"}
                  </button>
                  <button className={cx("chip-button w-full justify-start", profile.showMembers && "active")} onClick={() => setProfileValue("showMembers", !profile.showMembers)}>
                    <span className="check-box">{profile.showMembers ? <Check size={10} color="#fff" /> : null}</span>
                    Show member list publicly
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "board" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black text-[#15201c]">Board & roles</h2>
                  <p className="mt-1 text-[12.5px] text-[#7c8584]">Keep official responsibilities and handover terms current.</p>
                </div>
                <button className="cta-button gap-2" onClick={addBoardMember}>
                  <Plus size={15} />
                  Add board member
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {board.map((role) => (
                  <article key={role.id} className="rounded-[10px] border border-[#e4e8e7] p-4">
                    <div className="mb-3 flex items-start gap-3">
                      <Avatar name={role.name} size={42} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[14px] font-black text-[#16201d]">{role.name}</div>
                        <div className="truncate text-[12px] text-[#7c8584]">{role.email}</div>
                      </div>
                      <button className="icon-button" aria-label={`Remove ${role.name}`} onClick={() => removeBoard(role.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <label>
                      {label("Role")}
                      <input
                        className={inputClass()}
                        value={role.role}
                        onChange={(event) => {
                          setBoard((current) => current.map((item) => (item.id === role.id ? { ...item, role: event.target.value } : item)));
                          setDirty(true);
                        }}
                      />
                    </label>
                    <div className="mt-3 text-[11.5px] font-bold text-[#7c8584]">{role.term}</div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "members" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black text-[#15201c]">Members</h2>
                  <p className="mt-1 text-[12.5px] text-[#7c8584]">Review requests, inspect members and keep roles clean.</p>
                </div>
                <button className="back-button gap-2" onClick={() => showToast("Invitation copied")}>
                  <UserPlus size={15} />
                  Invite member
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(["all", "Board", "Active", "Newcomer", "Alumni", "Pending"] as MemberFilter[]).map((item) => (
                  <button key={item} className={cx("chip-button", filter === item && "active")} onClick={() => setFilter(item)}>
                    {item}
                    {item === "Pending" && pending ? <span className="rounded-full bg-white/70 px-1.5 text-[10px]">{pending}</span> : null}
                  </button>
                ))}
              </div>
              <div className="search-wrap">
                <Search size={15} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
                <input className="event-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search member, role or email..." />
              </div>
              <div className="overflow-hidden rounded-[10px] border border-[#e4e8e7]">
                <div className="grid grid-cols-[minmax(190px,1.3fr)_110px_minmax(120px,1fr)_110px] gap-3 bg-[#f8faf9] px-4 py-3 text-[11px] font-black uppercase tracking-[.05em] text-[#7c8584] max-[820px]:hidden">
                  <span>Member</span>
                  <span>Status</span>
                  <span>Roles</span>
                  <span className="text-right">Actions</span>
                </div>
                {filteredMembers.map((member) => (
                  <div key={member.id} className="grid grid-cols-[minmax(190px,1.3fr)_110px_minmax(120px,1fr)_110px] items-center gap-3 border-t border-[#eef1f0] px-4 py-3 max-[820px]:grid-cols-1">
                    <button className="flex min-w-0 items-center gap-3 text-left" onClick={() => setSelectedMember(member)}>
                      <Avatar name={member.name} size={38} />
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-black text-[#16201d]">{member.name}</span>
                        <span className="block truncate text-[11.5px] text-[#7c8584]">{member.email}</span>
                      </span>
                    </button>
                    <Pill tone={statusTone(member.status)}>{member.status}</Pill>
                    <div className="min-w-0 text-[12px] font-bold text-[#586360]">
                      {member.roles.length ? member.roles.join(", ") : <span className="text-[#9aa3a1]">No roles</span>}
                    </div>
                    <div className="flex justify-end gap-2 max-[820px]:justify-start">
                      {member.status === "Pending" ? (
                        <button className="cta-button px-3 py-2 text-[12px]" onClick={() => approveMember(member.id)}>Approve</button>
                      ) : (
                        <button className="back-button px-3 py-2 text-[12px]" onClick={() => setSelectedMember(member)}>Open</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "exchange" ? (
            <div className="space-y-5">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Exchange availability</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Tell other Local Groups when and how they can visit you.</p>
              </div>
              <button className={cx("chip-button", profile.exchangeOpen && "active")} onClick={() => setProfileValue("exchangeOpen", !profile.exchangeOpen)}>
                <span className="check-box">{profile.exchangeOpen ? <Check size={10} color="#fff" /> : null}</span>
                Incoming exchanges open
              </button>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  {label("Preferred months")}
                  <input className={inputClass()} defaultValue="March, April, May" onChange={() => setDirty(true)} />
                </label>
                <label>
                  {label("Host capacity")}
                  <input className={inputClass()} defaultValue="6 visitors" onChange={() => setDirty(true)} />
                </label>
              </div>
              <label className="block">
                {label("Exchange description")}
                <textarea
                  className={inputClass("min-h-[120px] resize-y leading-6")}
                  defaultValue="We can host members around campus weeks and local training weekends. Visitors usually stay with members and join our local social program."
                  onChange={() => setDirty(true)}
                />
              </label>
              <div className="rounded-[10px] border border-[#e4e8e7]">
                {[
                  ["Aachen", "Spring 2026", "Planning"],
                  ["Vienna", "Winter 2025", "Completed"],
                  ["Istanbul-ITU", "Autumn 2025", "Completed"],
                ].map(([partner, period, state]) => (
                  <div key={partner} className="flex items-center justify-between gap-3 border-b border-[#eef1f0] px-4 py-3 last:border-0">
                    <div>
                      <div className="text-[13px] font-black text-[#16201d]">Exchange with {partner}</div>
                      <div className="text-[11.5px] text-[#7c8584]">{period}</div>
                    </div>
                    <Pill tone={state === "Planning" ? "orange" : "green"}>{state}</Pill>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "groups" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black text-[#15201c]">ESTIEM Groups</h2>
                  <p className="mt-1 text-[12.5px] text-[#7c8584]">
                    Manage Local Group mailing lists and the Workspace sync state attached to this LG.
                  </p>
                </div>
                <button className="cta-button gap-2" onClick={addManagedGroup}>
                  <Plus size={15} />
                  Create group
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Total groups", managedGroups.length, <Globe2 key="g" size={16} color="#205e44" />],
                  ["Unsynced", unsyncedGroups, <RefreshCw key="s" size={16} color="#a85e08" />],
                  ["Private lists", managedGroups.filter((mailGroup) => mailGroup.visibility === "Private").length, <KeyRound key="p" size={16} color="#0c2b5e" />],
                ].map(([metric, value, icon]) => (
                  <div key={String(metric)} className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">{metric}</span>
                      {icon}
                    </div>
                    <div className="text-[20px] font-black text-[#15201c]">{value}</div>
                  </div>
                ))}
              </div>

              <div className="search-wrap">
                <Search size={15} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  className="event-search"
                  value={groupQuery}
                  onChange={(event) => setGroupQuery(event.target.value)}
                  placeholder="Search group, email, admin or policy..."
                />
              </div>

              <div className="space-y-3">
                {filteredGroups.map((mailGroup) => (
                  <article key={mailGroup.id} className="rounded-[11px] border border-[#e4e8e7] bg-white p-4">
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="m-0 truncate text-[15px] font-black text-[#16201d]">{mailGroup.name}</h3>
                          {mailGroup.primary ? <Pill tone="green">Primary</Pill> : null}
                          <Pill tone={syncTone(mailGroup.sync)}>{mailGroup.sync}</Pill>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[12px] text-[#7c8584]">
                          <span className="font-mono text-[#37795d]">{mailGroup.email}</span>
                          <span>·</span>
                          <span>{mailGroup.members} members</span>
                          <span>·</span>
                          <span>{mailGroup.kind}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button className="back-button gap-2 px-3 py-2 text-[12px]" onClick={() => showToast(`${mailGroup.email} copied`)}>
                          <Copy size={14} />
                          Copy
                        </button>
                        <button className="back-button gap-2 px-3 py-2 text-[12px]" onClick={() => syncManagedGroup(mailGroup.id)}>
                          <RefreshCw size={14} />
                          Sync
                        </button>
                      </div>
                    </div>
                    <p className="m-0 mb-4 text-[12.5px] leading-5 text-[#586360]">{mailGroup.description}</p>
                    <div className="grid gap-3 md:grid-cols-3">
                      <label>
                        {label("Visibility")}
                        <select
                          className={inputClass()}
                          value={mailGroup.visibility}
                          onChange={(event) => updateManagedGroup(mailGroup.id, "visibility", event.target.value as GroupVisibility)}
                        >
                          <option>Public</option>
                          <option>Restricted</option>
                          <option>Private</option>
                        </select>
                      </label>
                      <label>
                        {label("Join policy")}
                        <select
                          className={inputClass()}
                          value={mailGroup.policy}
                          onChange={(event) => updateManagedGroup(mailGroup.id, "policy", event.target.value as GroupPolicy)}
                        >
                          <option>Open</option>
                          <option>Request access</option>
                          <option>Invite only</option>
                          <option>Admin only</option>
                        </select>
                      </label>
                      <label>
                        {label("Group admin")}
                        <input
                          className={inputClass()}
                          value={mailGroup.admin}
                          onChange={(event) => updateManagedGroup(mailGroup.id, "admin", event.target.value)}
                        />
                      </label>
                    </div>
                  </article>
                ))}
                {filteredGroups.length === 0 ? (
                  <div className="rounded-[10px] border border-dashed border-[#d3dbd9] p-8 text-center text-[13px] font-bold text-[#7c8584]">
                    No ESTIEM Groups match this search.
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {tab === "settings" ? (
            <div className="space-y-5">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Settings & permissions</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">
                  Control who can maintain the LG profile, approve members and administer Workspace-backed groups.
                </p>
              </div>

              <section className="rounded-[11px] border border-[#e4e8e7] p-4">
                <div className="mb-4 flex items-center gap-2">
                  <Settings size={17} color="#205e44" />
                  <h3 className="m-0 text-[15px] font-black text-[#15201c]">Public profile rules</h3>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {[
                    ["Profile visible to ESTIEMers", "profilePublic"],
                    ["Allow join requests", "allowJoinRequests"],
                    ["Google Workspace sync", "workspaceSync"],
                    ["LR approval required", "requireLrApproval"],
                  ].map(([text, key]) => {
                    const settingKey = key as "profilePublic" | "allowJoinRequests" | "workspaceSync" | "requireLrApproval";
                    const enabled = Boolean(settings[settingKey]);
                    return (
                      <button
                        key={key}
                        className={cx(
                          "flex items-start gap-3 rounded-[9px] border p-3 text-left",
                          enabled ? "border-[#cfe6db] bg-[#f5fbf8]" : "border-[#e4e8e7] bg-white",
                        )}
                        onClick={() => setSettingValue(settingKey, !enabled)}
                      >
                        <span className={cx("mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full", enabled ? "bg-[#205e44] text-white" : "bg-[#eef1f0] text-[#9aa3a1]")}>
                          {enabled ? <Check size={12} /> : null}
                        </span>
                        <span>
                          <span className="block text-[13px] font-black text-[#16201d]">{text}</span>
                          <span className="mt-0.5 block text-[11.5px] leading-5 text-[#7c8584]">
                            {enabled ? "Enabled" : "Disabled"} for this Local Group.
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-[11px] border border-[#e4e8e7] p-4">
                <div className="mb-4 flex items-center gap-2">
                  <SlidersHorizontal size={17} color="#205e44" />
                  <h3 className="m-0 text-[15px] font-black text-[#15201c]">Management permissions</h3>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    ["Edit public profile", "editProfile"],
                    ["Manage board roles", "manageBoard"],
                    ["Approve and edit members", "manageMembers"],
                    ["Manage ESTIEM Groups", "manageGroups"],
                  ].map(([text, key]) => {
                    const settingKey = key as "editProfile" | "manageBoard" | "manageMembers" | "manageGroups";
                    return (
                      <label key={key}>
                        {label(text)}
                        <select
                          className={inputClass()}
                          value={settings[settingKey]}
                          onChange={(event) => setSettingValue(settingKey, event.target.value as PermissionLevel)}
                        >
                          <option value="lr">Local Responsible</option>
                          <option value="board">Board members</option>
                          <option value="members">All active members</option>
                          <option value="portal">Portal admins only</option>
                        </select>
                      </label>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-[11px] border border-[#e4e8e7] p-4">
                <div className="mb-4 flex items-center gap-2">
                  <KeyRound size={17} color="#205e44" />
                  <h3 className="m-0 text-[15px] font-black text-[#15201c]">Access matrix</h3>
                </div>
                <div className="overflow-hidden rounded-[10px] border border-[#e4e8e7]">
                  {[
                    ["Profile edits", permissionText(settings.editProfile), settings.profilePublic ? "Public profile enabled" : "Hidden profile"],
                    ["Board handover", permissionText(settings.manageBoard), `${board.length} active board roles`],
                    ["Member approvals", permissionText(settings.manageMembers), `${pending} pending requests`],
                    ["Group administration", permissionText(settings.manageGroups), `${unsyncedGroups} sync issues`],
                  ].map(([area, owner, note]) => (
                    <div key={area} className="grid grid-cols-[170px_1fr_1fr] gap-3 border-b border-[#eef1f0] px-4 py-3 last:border-0 max-[760px]:grid-cols-1">
                      <span className="text-[12.5px] font-black text-[#16201d]">{area}</span>
                      <span className="text-[12.5px] font-bold text-[#205e44]">{owner}</span>
                      <span className="text-[12.5px] text-[#7c8584]">{note}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[11px] border border-[#f0d4d1] bg-[#fff8f7] p-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-[9px] bg-[#f6ece9] text-[#9a3b3d]">
                    <AlertTriangle size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="m-0 text-[15px] font-black text-[#761214]">Sensitive actions</h3>
                    <p className="m-0 mt-1 text-[12.5px] leading-5 text-[#7a5552]">
                      These are intentionally disabled in the prototype. Production should require portal admin approval and audit logging.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button className="back-button gap-2 opacity-60" disabled>
                        Archive Local Group
                      </button>
                      <button className="back-button gap-2 opacity-60" disabled>
                        Transfer LR ownership
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          ) : null}
        </section>

        <aside className="space-y-4 lg:sticky lg:top-[86px] lg:self-start">
          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-3">
              <Avatar name={group.localResponsible} size={42} />
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-black text-[#16201d]">{group.localResponsible}</div>
                <div className="text-[11.5px] text-[#7c8584]">Local Responsible</div>
              </div>
            </div>
            <button className="flex w-full items-center gap-3 rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3 text-left hover:border-[#205e44]" onClick={() => showToast("Email copied")}>
              <Mail size={16} color="#205e44" />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-[#7c8584]">LR email</span>
                <span className="block truncate font-mono text-[11.5px] text-[#16201d]">{group.email}</span>
              </span>
              <Copy size={14} color="#9aa3a1" />
            </button>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Checklist</div>
            <div className="space-y-2">
              {[
                ["Description", Boolean(profile.description.trim())],
                ["Social links", Boolean(profile.website.trim() && profile.instagram.trim())],
                ["Cover image", profile.coverReady],
                ["Board roles", board.length >= 3],
                ["Exchange info", profile.exchangeOpen],
              ].map(([item, ok]) => (
                <div key={String(item)} className="flex items-center gap-2 text-[12.5px] font-bold text-[#586360]">
                  <span className={cx("inline-flex h-5 w-5 items-center justify-center rounded-full", ok ? "bg-[#205e44] text-white" : "bg-[#eef1f0] text-[#9aa3a1]")}>
                    {ok ? <Check size={12} /> : null}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Quick actions</div>
            <div className="space-y-2">
              <button className="back-button w-full justify-center gap-2" onClick={() => { setTab("members"); setFilter("Pending"); }}>
                <Users size={15} />
                Review requests
              </button>
              <button className="back-button w-full justify-center gap-2" onClick={() => showToast("Contact template opened")}>
                <MessageCircle size={15} />
                Message members
              </button>
              <Link href={`/localgroups/${group.slug}`} className="back-button w-full justify-center gap-2 no-underline">
                <Globe2 size={15} />
                Public profile
              </Link>
            </div>
          </section>
        </aside>
      </div>

      {selectedMember ? <MemberDrawer member={selectedMember} close={() => setSelectedMember(null)} /> : null}

      {publishOpen ? (
        <>
          <button className="overlay" aria-label="Close publish dialog" onClick={() => setPublishOpen(false)} />
          <div className="fixed left-1/2 top-1/2 z-[131] w-[min(520px,calc(100vw-28px))] -translate-x-1/2 -translate-y-1/2 rounded-[12px] border border-[#e0e5e3] bg-white p-5 shadow-[0_24px_70px_rgba(16,32,28,.22)]">
            <h2 className="m-0 text-[17px] font-black text-[#15201c]">Publish Local Group changes?</h2>
            <p className="mt-2 text-[13px] leading-6 text-[#586360]">
              The latest profile, board and exchange updates will become visible on the public LG {group.name} page.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button className="back-button" onClick={() => setPublishOpen(false)}>Cancel</button>
              <button className="cta-button" onClick={publish}>Publish</button>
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
