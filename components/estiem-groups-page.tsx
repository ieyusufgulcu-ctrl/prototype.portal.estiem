"use client";

import {
  ChevronDown,
  Copy,
  Eye,
  Filter,
  Globe2,
  Lock,
  Mail,
  Search,
  Shield,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EstiemGroup, EstiemGroupPolicy, EstiemGroupType, EstiemGroupVisibility, estiemGroups } from "@/lib/portal-data";
import { PortalChrome } from "./portal-chrome";

type RelationFilter = "all" | "member" | "admin" | "none" | "pending";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function typeTone(type: EstiemGroupType) {
  if (type === "Committee") return ["#e8f3ee", "#205e44"];
  if (type === "Admin") return ["#f6ece9", "#761214"];
  if (type === "Local Group") return ["#e8f2f7", "#1f6a8c"];
  if (type === "Alumni") return ["#eef1f0", "#586360"];
  if (type === "Project") return ["#fdf2e2", "#a85e08"];
  return ["#edf2f0", "#33443f"];
}

function visibilityIcon(visibility: EstiemGroupVisibility) {
  if (visibility === "Public") return <Eye size={13} />;
  if (visibility === "Private") return <Lock size={13} />;
  return <Shield size={13} />;
}

function actionLabel(group: EstiemGroup) {
  if (group.relation === "admin") return "Manage";
  if (group.relation === "member") return "Exit Group";
  if (group.relation === "pending") return "Pending";
  if (group.policy === "Open") return "Join this Group";
  if (group.policy === "Request access") return "Request Access";
  return "Contact Admin";
}

function GroupRow({ group, onCopy }: { group: EstiemGroup; onCopy: (email: string) => void }) {
  const [bg, fg] = typeTone(group.type);
  const action = actionLabel(group);
  return (
    <div className="grid gap-3 border-t border-[#eef1f0] p-4 hover:bg-[#f8faf9] lg:grid-cols-[minmax(260px,2fr)_140px_170px_90px_130px_150px] lg:items-center">
      <div className="flex min-w-0 items-start gap-3">
        <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-[10px]" style={{ backgroundColor: bg, color: fg }}>
          <Mail size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <Link href={`/groups/${group.slug}`} className="truncate text-[15px] font-black text-[#16201d] no-underline hover:text-[#205e44]">
            {group.name}
          </Link>
          <button
            className="mt-1 flex max-w-full items-center gap-1.5 font-mono text-[11.5px] text-[#37795d] hover:text-[#205e44]"
            onClick={() => onCopy(group.email)}
          >
            <span className="truncate">{group.email}</span>
            <Copy size={12} />
          </button>
          <p className="mt-1 line-clamp-1 text-[12px] text-[#7c8584]">{group.description}</p>
        </div>
      </div>

      <div>
        <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e9edec] bg-[#f4f6f5] px-2.5 py-1 text-[12px] font-extrabold text-[#3f4744]">
          {group.type}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e9edec] bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#586360]">
          {visibilityIcon(group.visibility)}
          {group.visibility}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#7c8584]">
          {group.policy}
        </span>
      </div>

      <div className="text-[14px] font-black text-[#16201d] lg:text-center">
        {group.members}
        <div className={cx("text-[10.5px] font-bold", group.sync === "Healthy" ? "text-[#1c6647]" : "text-[#a85e08]")}>
          {group.sync}
        </div>
      </div>

      <div>
        <span
          className={cx(
            "inline-flex rounded-full px-2.5 py-1 text-[11px] font-extrabold",
            group.relation === "admin" && "bg-[#e8f3ee] text-[#1c6647]",
            group.relation === "member" && "bg-[#edf2f0] text-[#33443f]",
            group.relation === "pending" && "bg-[#fdf2e2] text-[#a85e08]",
            group.relation === "none" && "bg-[#f3f4f4] text-[#7c8584]",
          )}
        >
          {group.relation === "none" ? "Not joined" : group.relation}
        </span>
      </div>

      <div className="flex gap-2 lg:justify-end">
        <Link className="cta-button secondary h-9 no-underline" href={`/groups/${group.slug}`}>
          See more
        </Link>
        <button className={cx("cta-button h-9", action === "Pending" && "secondary")} disabled={action === "Pending"}>
          {action}
        </button>
      </div>
    </div>
  );
}

export function EstiemGroupsPage() {
  const [query, setQuery] = useState("");
  const [relation, setRelation] = useState<RelationFilter>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [type, setType] = useState<"all" | EstiemGroupType>("all");
  const [visibility, setVisibility] = useState<"all" | EstiemGroupVisibility>("all");
  const [policy, setPolicy] = useState<"all" | EstiemGroupPolicy>("all");
  const [copied, setCopied] = useState("");

  const types = useMemo(() => Array.from(new Set(estiemGroups.map((group) => group.type))), []);
  const visibilities = useMemo(() => Array.from(new Set(estiemGroups.map((group) => group.visibility))), []);
  const policies = useMemo(() => Array.from(new Set(estiemGroups.map((group) => group.policy))), []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return estiemGroups.filter((group) => {
      if (relation !== "all" && group.relation !== relation) return false;
      if (type !== "all" && group.type !== type) return false;
      if (visibility !== "all" && group.visibility !== visibility) return false;
      if (policy !== "all" && group.policy !== policy) return false;
      if (!needle) return true;
      return `${group.name} ${group.email} ${group.description} ${group.admin} ${group.type}`
        .toLowerCase()
        .includes(needle);
    });
  }, [policy, query, relation, type, visibility]);

  const reset = () => {
    setQuery("");
    setRelation("all");
    setType("all");
    setVisibility("all");
    setPolicy("all");
  };

  const copy = async (email: string) => {
    await navigator.clipboard?.writeText(email);
    setCopied(email);
    window.setTimeout(() => setCopied(""), 1400);
  };

  const advancedCount = [type !== "all", visibility !== "all", policy !== "all"].filter(Boolean).length;

  return (
    <PortalChrome active="groups">
      <section className="page-head">
        <div className="min-w-0">
          <div className="eyebrow">ESTIEM Portal</div>
          <h1 className="page-title">ESTIEM Groups</h1>
          <p className="page-copy max-w-2xl">
            Role-based mailing lists and team groups used for communication, access, and responsibility handovers.
            People change every year — the addresses stay the same.
          </p>
        </div>
        <button className="cta-button gap-2 px-4">
          <Users size={16} />
          New group
        </button>
      </section>

      <div className="mb-4 grid gap-3 md:grid-cols-5">
        {[
          ["Total groups", estiemGroups.length, <Globe2 key="total" size={16} color="#9aa3a1" />],
          ["Public", estiemGroups.filter((group) => group.visibility === "Public").length, <Eye key="public" size={16} color="#37a06f" />],
          ["My groups", estiemGroups.filter((group) => group.relation === "member" || group.relation === "admin").length, <Users key="my" size={16} color="#37a06f" />],
          ["Managed by me", estiemGroups.filter((group) => group.relation === "admin").length, <Shield key="managed" size={16} color="#9aa3a1" />],
          ["Pending", estiemGroups.filter((group) => group.relation === "pending").length, <Filter key="pending" size={16} color="#d08321" />],
        ].map(([label, value, icon]) => (
          <button
            key={String(label)}
            className="rounded-[11px] border border-[#e4e8e7] bg-white p-4 text-left shadow-[0_1px_2px_rgba(16,32,28,.03)]"
            onClick={() => {
              if (label === "My groups") setRelation("member");
              if (label === "Managed by me") setRelation("admin");
              if (label === "Pending") setRelation("pending");
            }}
          >
            <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
              {icon}
              {label}
            </div>
            <div className="mt-1 text-[26px] font-black text-[#15201c]">{value}</div>
          </button>
        ))}
      </div>

      <section className="toolbar">
        <div className="search-wrap">
          <Search size={16} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            className="event-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, e-mail, description, committee, role..."
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "member", "admin", "none", "pending"] as RelationFilter[]).map((item) => (
            <button
              key={item}
              className={cx("chip-button capitalize", relation === item && "active")}
              onClick={() => setRelation(item)}
            >
              {item === "none" ? "Not joined" : item}
            </button>
          ))}
        </div>

        <button className={cx("chip-button", showFilters && "active")} onClick={() => setShowFilters((open) => !open)}>
          <Filter size={15} />
          Filters
          {advancedCount ? (
            <span className="rounded-full bg-[#205e44] px-2 py-0.5 text-[10.5px] font-extrabold text-white">{advancedCount}</span>
          ) : null}
        </button>
      </section>

      {showFilters ? (
        <section className="mb-3 flex flex-wrap gap-3 rounded-[11px] border border-[#e4e8e7] bg-white p-3">
          {[
            ["Group type", type, setType, types],
            ["Visibility", visibility, setVisibility, visibilities],
            ["Join policy", policy, setPolicy, policies],
          ].map(([label, value, setter, options]) => (
            <label key={String(label)} className="min-w-[180px] flex-1">
              <span className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
                {label as string}
              </span>
              <div className="select-wrap">
                <select
                  className="event-select w-full"
                  value={value as string}
                  onChange={(event) => (setter as (value: string) => void)(event.target.value)}
                >
                  <option value="all">All</option>
                  {(options as string[]).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} color="#9aa3a1" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </label>
          ))}
          <button className="ghost-button self-end border border-[#e0e5e3] px-4 py-2.5 text-[13px] font-extrabold text-[#5f6b68]" onClick={reset}>
            Reset
          </button>
        </section>
      ) : null}

      <section className="results-line">
        <div>
          Showing <strong className="font-extrabold text-[#16201d]">{filtered.length}</strong> of {estiemGroups.length} groups
        </div>
        {query || relation !== "all" || advancedCount ? (
          <button className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#205e44]" onClick={reset}>
            <X size={14} />
            Clear filters
          </button>
        ) : null}
      </section>

      <div className="overflow-hidden rounded-[12px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.03)]">
        <div className="hidden gap-3 bg-[#fafcfb] px-4 py-3 text-[10.5px] font-black uppercase tracking-[.06em] text-[#9aa3a1] lg:grid lg:grid-cols-[minmax(260px,2fr)_140px_170px_90px_130px_150px]">
          <div>Group</div>
          <div>Type</div>
          <div>Access</div>
          <div className="text-center">Members</div>
          <div>You</div>
          <div className="text-right">Action</div>
        </div>
        {filtered.map((group) => (
          <GroupRow key={group.slug} group={group} onCopy={copy} />
        ))}
      </div>

      {copied ? (
        <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-[#15201c] px-4 py-2 text-[12.5px] font-extrabold text-white shadow-xl">
          Copied {copied}
        </div>
      ) : null}
    </PortalChrome>
  );
}
