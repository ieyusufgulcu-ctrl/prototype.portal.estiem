"use client";

import {
  AlertTriangle,
  Check,
  ChevronLeft,
  Copy,
  Globe2,
  History,
  Lock,
  Mail,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Shield,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EstiemGroup, findGroup, groupMembers, initials } from "@/lib/portal-data";
import { PortalChrome } from "./portal-chrome";

type Tab = "overview" | "members" | "access" | "management" | "audit";
type RoleMode = "member" | "groupAdmin" | "portalAdmin";
type MemberRole = "all" | "Owner" | "Admin" | "Member" | "Authorized sender";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function typeColor(group: EstiemGroup) {
  if (group.type === "Committee") return "#205e44";
  if (group.type === "Admin") return "#761214";
  if (group.type === "Local Group") return "#3491bd";
  if (group.type === "Project") return "#a85e08";
  return "#3f514b";
}

function primaryLabel(group: EstiemGroup) {
  if (group.relation === "admin") return "Manage group";
  if (group.relation === "member") return "Exit Group";
  if (group.relation === "pending") return "Request pending";
  if (group.policy === "Open") return "Join group";
  if (group.policy === "Request access") return "Request access";
  return "Contact admin";
}

function TabButton({
  tab,
  active,
  setTab,
  children,
}: {
  tab: Tab;
  active: Tab;
  setTab: (tab: Tab) => void;
  children: React.ReactNode;
}) {
  return (
    <button className={cx("tool-button", active === tab && "active")} onClick={() => setTab(tab)}>
      {children}
    </button>
  );
}

export function EstiemGroupDetailPage({ slug = "active" }: { slug?: string }) {
  const group = findGroup(slug);
  const accent = typeColor(group);
  const [tab, setTab] = useState<Tab>("overview");
  const [roleMode, setRoleMode] = useState<RoleMode>("groupAdmin");
  const [memberQuery, setMemberQuery] = useState("");
  const [memberRole, setMemberRole] = useState<MemberRole>("all");
  const [copied, setCopied] = useState(false);
  const [synced, setSynced] = useState(false);

  const canManage = roleMode !== "member" || group.relation === "admin";
  const memberList = useMemo(() => {
    const needle = memberQuery.trim().toLowerCase();
    return groupMembers.filter((member) => {
      if (memberRole !== "all" && member.role !== memberRole) return false;
      if (!needle) return true;
      return `${member.name} ${member.role} ${member.localGroup}`.toLowerCase().includes(needle);
    });
  }, [memberQuery, memberRole]);

  const copy = async () => {
    await navigator.clipboard?.writeText(group.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <PortalChrome active="groups">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/groups" className="inline-flex items-center gap-2 text-[13px] font-extrabold text-[#5f6b68] no-underline hover:text-[#205e44]">
          <ChevronLeft size={16} />
          All ESTIEM Groups
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">Viewing as</span>
          <div className="segmented">
            {[
              ["member", "Member"],
              ["groupAdmin", "Group admin"],
              ["portalAdmin", "Portal admin"],
            ].map(([value, label]) => (
              <button
                key={value}
                className={cx("tool-button", roleMode === value && "active")}
                onClick={() => setRoleMode(value as RoleMode)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {group.sync !== "Healthy" && !synced ? (
        <div className="mb-4 flex items-center gap-3 rounded-[11px] border border-[#f3e2c0] bg-[#fdf6ea] p-3">
          <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-[9px] bg-[#f9ecd2] text-[#a3741a]">
            <AlertTriangle size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-extrabold text-[#16201d]">Workspace sync needs review</div>
            <div className="text-[12px] text-[#7c8584]">
              Some membership changes may not have reached Google Workspace yet.
            </div>
          </div>
          {canManage ? (
            <button className="cta-button secondary gap-2" onClick={() => setSynced(true)}>
              <RefreshCw size={15} />
              Sync now
            </button>
          ) : null}
        </div>
      ) : null}

      <section className="overflow-hidden rounded-[14px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.03)]">
        <div className="h-[5px]" style={{ background: `linear-gradient(90deg, ${accent}, #e8f3ee)` }} />
        <div className="flex flex-wrap items-start gap-5 p-6">
          <span className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-[15px] bg-[#e8f3ee]" style={{ color: accent }}>
            <Mail size={28} />
          </span>
          <div className="min-w-[240px] flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="m-0 text-[30px] font-black leading-none tracking-[-.035em] text-[#15201c]">{group.name}</h1>
              <span className="rounded-full bg-[#e8f3ee] px-2.5 py-1 text-[11px] font-extrabold text-[#1c6647]">
                {group.relation === "none" ? "Not joined" : group.relation}
              </span>
            </div>
            <button className="mt-2 inline-flex items-center gap-2 font-mono text-[13px] text-[#37795d]" onClick={copy}>
              {group.email}
              <Copy size={14} />
            </button>
            <p className="mt-3 max-w-2xl text-[14px] leading-6 text-[#586360]">{group.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-[7px] border border-[#e9edec] bg-[#f4f6f5] px-2.5 py-1 text-[12px] font-extrabold text-[#3f4744]">
                {group.type}
              </span>
              <span className="rounded-[7px] border border-[#e9edec] bg-white px-2.5 py-1 text-[12px] font-extrabold text-[#586360]">
                {group.visibility}
              </span>
              <span className="rounded-[7px] border border-[#e9edec] bg-white px-2.5 py-1 text-[12px] font-extrabold text-[#586360]">
                {group.policy}
              </span>
            </div>
          </div>
          <div className="min-w-[220px] space-y-2">
            <button className={cx("cta-button w-full p-3", group.relation === "pending" && "secondary")} disabled={group.relation === "pending"}>
              {primaryLabel(group)}
            </button>
            <div className="grid grid-cols-3 gap-2">
              <button className="ghost-button flex justify-center border border-[#e0e5e3] p-2 text-[#3f4744]" onClick={copy}>
                <Copy size={15} />
              </button>
              <button className="ghost-button flex justify-center border border-[#e0e5e3] p-2 text-[#3f4744]">
                <MessageCircle size={15} />
              </button>
              <button className="ghost-button flex justify-center border border-[#e0e5e3] p-2 text-[#3f4744]">
                <Settings size={15} />
              </button>
            </div>
          </div>
        </div>
        <div className="grid border-t border-[#eef1f0] sm:grid-cols-2 lg:grid-cols-6">
          {[
            ["Members", group.members, <Users key="m" size={15} />],
            ["Group admin", group.admin, <Shield key="a" size={15} />],
            ["Subscription", group.policy === "Open" ? "Enabled" : "Restricted", <Globe2 key="s" size={15} />],
            ["Sender restriction", "Authorized", <Lock key="l" size={15} />],
            ["Last synced", synced ? "Just now" : "2 h ago", <History key="h" size={15} />],
            ["Workspace sync", synced ? "Healthy" : group.sync, <RefreshCw key="r" size={15} />],
          ].map(([label, value, icon]) => (
            <div key={String(label)} className="border-b border-r border-[#eef1f0] p-4 lg:border-b-0">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">{label}</div>
              <div className="mt-1 flex min-w-0 items-center gap-2 text-[13px] font-black text-[#16201d]">
                <span className="text-[#5f6b68]">{icon}</span>
                <span className="truncate">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="sticky top-[66px] z-30 my-4 rounded-[11px] border border-[#e4e8e7] bg-white p-1.5 shadow-[0_1px_2px_rgba(16,32,28,.03)]">
        <div className="flex gap-1 overflow-x-auto">
          <TabButton tab="overview" active={tab} setTab={setTab}><Globe2 size={15} />Overview</TabButton>
          <TabButton tab="members" active={tab} setTab={setTab}><Users size={15} />Members<span className="rounded-full bg-[#eef1f0] px-2 text-[10px]">{group.members}</span></TabButton>
          <TabButton tab="access" active={tab} setTab={setTab}><Lock size={15} />Access Rules</TabButton>
          {canManage ? <TabButton tab="management" active={tab} setTab={setTab}><SlidersHorizontal size={15} />Management</TabButton> : null}
          <TabButton tab="audit" active={tab} setTab={setTab}><History size={15} />Audit Log</TabButton>
        </div>
      </div>

      {tab === "overview" ? (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_330px]">
          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
            <h2 className="m-0 text-[18px] font-black text-[#15201c]">What this group is for</h2>
            <p className="mt-3 text-[14px] leading-7 text-[#586360]">
              This address keeps communication stable while responsibilities rotate. Any e-mail sent to{" "}
              <strong className="font-mono text-[#16201d]">{group.email}</strong> reaches the current people
              responsible for this scope.
            </p>
            <h3 className="mt-6 text-[14px] font-black text-[#15201c]">Who should be in it</h3>
            <p className="mt-2 text-[13.5px] leading-6 text-[#586360]">
              Current role holders, committee members, authorized senders, and handover contacts. Alumni or previous
              members should stay only when continuity is required.
            </p>
            <h3 className="mt-6 text-[14px] font-black text-[#15201c]">How communication works</h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                <Mail size={18} color="#205e44" />
                <p className="mt-2 text-[13px] leading-6 text-[#586360]">Messages are delivered through a Google Workspace alias.</p>
              </div>
              <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                <Lock size={18} color="#205e44" />
                <p className="mt-2 text-[13px] leading-6 text-[#586360]">Sender restrictions prevent accidental network-wide emails.</p>
              </div>
            </div>
          </section>
          <aside className="space-y-4">
            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Group admin</div>
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#205e44] text-[12px] font-black text-white">
                  {initials(group.admin)}
                </span>
                <div>
                  <div className="text-[13.5px] font-black text-[#16201d]">{group.admin}</div>
                  <div className="font-mono text-[11.5px] text-[#37795d]">admin.{group.slug}@estiem.org</div>
                </div>
              </div>
            </div>
            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">At a glance</div>
              {[
                ["Visibility", group.visibility],
                ["Join policy", group.policy],
                ["Public subscription", group.policy === "Open" ? "Enabled" : "Disabled"],
                ["Created", "2018"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 border-b border-[#f1f4f3] py-2 last:border-b-0">
                  <span className="text-[12.5px] text-[#7c8584]">{label}</span>
                  <span className="text-[12.5px] font-black text-[#16201d]">{value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      ) : null}

      {tab === "members" ? (
        <section className="overflow-hidden rounded-[12px] border border-[#e4e8e7] bg-white">
          <div className="flex flex-wrap gap-3 border-b border-[#eef1f0] p-4">
            <div className="search-wrap min-w-[240px] flex-1">
              <Search size={16} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="event-search"
                value={memberQuery}
                onChange={(event) => setMemberQuery(event.target.value)}
                placeholder="Search members by name, e-mail or Local Group..."
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "Owner", "Admin", "Member", "Authorized sender"] as MemberRole[]).map((role) => (
                <button key={role} className={cx("chip-button", memberRole === role && "active")} onClick={() => setMemberRole(role)}>
                  {role === "all" ? "All roles" : role}
                </button>
              ))}
            </div>
            {canManage ? (
              <button className="cta-button gap-2">
                <Plus size={15} />
                Add member
              </button>
            ) : null}
          </div>
          {memberList.map((member) => (
            <div key={member.name} className="flex flex-wrap items-center gap-3 border-b border-[#f1f4f3] p-4 last:border-b-0 hover:bg-[#f8faf9]">
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#205e44] text-[12px] font-black text-white">
                {initials(member.name)}
              </span>
              <div className="min-w-[180px] flex-1">
                <div className="text-[13.5px] font-black text-[#16201d]">{member.name}</div>
                <div className="font-mono text-[11.5px] text-[#7c8584]">{member.name.toLowerCase().replaceAll(" ", ".")}@estiem.org</div>
              </div>
              <span className="rounded-full bg-[#e8f3ee] px-2.5 py-1 text-[11px] font-extrabold text-[#1c6647]">{member.role}</span>
              <span className="text-[12.5px] font-bold text-[#586360]">{member.localGroup}</span>
              {canManage ? <button className="cta-button secondary">Change role</button> : null}
            </div>
          ))}
        </section>
      ) : null}

      {tab === "access" ? (
        <section className="grid gap-4 lg:grid-cols-3">
          {[
            ["Visibility", group.visibility, "Controls who can discover the group in the portal."],
            ["Join policy", group.policy, "Defines whether members can join directly or need approval."],
            ["Sender restriction", "Only authorized ESTIEMers", "Protects mailing lists from accidental or external senders."],
          ].map(([title, value, body]) => (
            <div key={title} className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">{title}</div>
              <div className="mt-2 text-[16px] font-black text-[#15201c]">{value}</div>
              <p className="mt-2 text-[13px] leading-6 text-[#586360]">{body}</p>
            </div>
          ))}
        </section>
      ) : null}

      {tab === "management" && canManage ? (
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
            <h2 className="m-0 text-[18px] font-black text-[#15201c]">Management actions</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {["Add member", "Remove member", "Change owner", "Edit access rules", "Trigger workspace sync", "Export members"].map((action) => (
                <button key={action} className="flex items-center justify-between rounded-[10px] border border-[#e4e8e7] p-4 text-left text-[13.5px] font-black text-[#16201d] hover:border-[#205e44] hover:bg-[#f8faf9]">
                  {action}
                  <Settings size={16} color="#9aa3a1" />
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
            <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Danger zone</div>
            <p className="mt-2 text-[13px] leading-6 text-[#586360]">
              Destructive changes require confirmation and should leave an audit trail.
            </p>
            <button className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[8px] border border-[#f0c9c9] bg-[#fff8f8] p-3 text-[13px] font-extrabold text-[#761214]">
              <X size={15} />
              Delete group
            </button>
          </div>
        </section>
      ) : null}

      {tab === "audit" ? (
        <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
          <h2 className="m-0 text-[18px] font-black text-[#15201c]">Audit log</h2>
          <div className="mt-4 space-y-3">
            {[
              ["Just now", synced ? "Workspace sync completed" : "No recent sync action", "System"],
              ["2 h ago", "Tuna Kurular added Yusuf Gulcu as member", "Group admin"],
              ["Yesterday", "Sender restriction changed to authorized ESTIEMers", "Portal admin"],
              ["3 days ago", "Membership list imported from Workspace", "System"],
            ].map(([time, title, actor]) => (
              <div key={`${time}-${title}`} className="grid grid-cols-[90px_1fr] gap-4 rounded-[10px] border border-[#eef1f0] p-3">
                <div className="text-[11.5px] font-black text-[#205e44]">{time}</div>
                <div>
                  <div className="text-[13px] font-black text-[#16201d]">{title}</div>
                  <div className="text-[11.5px] text-[#7c8584]">{actor}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {copied ? (
        <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-[#15201c] px-4 py-2 text-[12.5px] font-extrabold text-white shadow-xl">
          Copied group e-mail
        </div>
      ) : null}
    </PortalChrome>
  );
}
