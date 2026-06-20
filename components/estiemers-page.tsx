"use client";

import {
  Bookmark,
  ChevronRight,
  Filter,
  Grid2X2,
  Linkedin,
  List,
  Mail,
  MapPin,
  MessageSquare,
  Search,
  UserRoundSearch,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EstiemMember, estiemMembers } from "@/lib/portal-data";
import { Avatar, cx, DotBadge, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type ViewMode = "cards" | "list";
type FilterValue = "all" | string;

function memberSearchText(member: EstiemMember) {
  return [
    member.name,
    member.email,
    member.localGroup,
    member.country,
    member.region,
    member.headline,
    ...member.roleTags,
    ...member.interests,
    ...member.openToHelp,
  ]
    .join(" ")
    .toLowerCase();
}

function ActivityPill({ member }: { member: EstiemMember }) {
  const tone =
    member.activity.kind === "exchange"
      ? "orange"
      : member.activity.kind === "event"
        ? "blue"
        : member.activity.kind === "mentor"
          ? "neutral"
          : "green";
  return (
    <Pill tone={tone}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {member.activity.label}
    </Pill>
  );
}

function MemberCard({
  member,
  saved,
  onSave,
  onMessage,
}: {
  member: EstiemMember;
  saved: boolean;
  onSave: (member: EstiemMember) => void;
  onMessage: (member: EstiemMember) => void;
}) {
  return (
    <article className="group flex h-full flex-col rounded-[8px] border border-[#e5e9e8] bg-white shadow-[0_1px_2px_rgba(16,32,28,.05)] transition hover:-translate-y-0.5 hover:border-[#d3dbd9] hover:shadow-[0_10px_26px_rgba(16,32,28,.12)]">
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start gap-3">
          <span className="relative flex-none">
            <Avatar name={member.name} size={46} />
            {member.activity.kind === "active" ? (
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#22785a]" />
            ) : null}
          </span>
          <div className="min-w-0 flex-1">
            <Link href={`/estiemers/${member.id}`} className="block truncate text-[15px] font-black text-[#16201d] no-underline">
              {member.name}
            </Link>
            <div className="mt-0.5 truncate text-[12px] text-[#6c7674]">{member.headline}</div>
          </div>
          <button
            className={cx(
              "inline-flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[7px] border transition",
              saved
                ? "border-[#e0b48a] bg-[#fdedd4] text-[#a85e08]"
                : "border-[#e0e5e3] bg-white text-[#9aa3a1] hover:border-[#205e44] hover:text-[#205e44]",
            )}
            aria-label={saved ? "Unsave member" : "Save member"}
            onClick={() => onSave(member)}
          >
            <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] font-semibold text-[#586360]">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Users size={13} color="#9aa3a1" />
            <span className="truncate">LG {member.localGroup}</span>
          </span>
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin size={13} color="#9aa3a1" />
            <span className="truncate">
              {member.city}, {member.country}
            </span>
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <DotBadge status={member.status} />
          <ActivityPill member={member} />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {member.interests.slice(0, 3).map((interest) => (
            <span key={interest} className="rounded-[7px] border border-[#e4ece8] bg-[#f3f7f5] px-2.5 py-1 text-[11.5px] font-bold text-[#2c4a3e]">
              {interest}
            </span>
          ))}
          {member.interests.length > 3 ? (
            <span className="rounded-[7px] border border-[#e4ece8] bg-white px-2.5 py-1 text-[11.5px] font-bold text-[#7c8584]">
              +{member.interests.length - 3}
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#eef1f0] pt-3">
          <Link href={`/estiemers/${member.id}`} className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#205e44] no-underline transition group-hover:gap-2.5">
            View profile
            <ChevronRight size={14} />
          </Link>
          <div className="flex items-center gap-1.5">
            <a className="icon-button !h-[30px] !w-[30px] !rounded-[7px]" href={`mailto:${member.email}`} aria-label={`Email ${member.name}`}>
              <Mail size={14} />
            </a>
            <button className="icon-button !h-[30px] !w-[30px] !rounded-[7px]" aria-label={`Message ${member.name}`} onClick={() => onMessage(member)}>
              <MessageSquare size={14} />
            </button>
            <a className="icon-button !h-[30px] !w-[30px] !rounded-[7px]" href="#" aria-label={`${member.name} LinkedIn`}>
              <Linkedin size={14} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function MemberRow({
  member,
  saved,
  onSave,
  onMessage,
}: {
  member: EstiemMember;
  saved: boolean;
  onSave: (member: EstiemMember) => void;
  onMessage: (member: EstiemMember) => void;
}) {
  return (
    <div className="grid grid-cols-[minmax(220px,2fr)_minmax(150px,1.2fr)_minmax(150px,1.2fr)_minmax(150px,1.4fr)_140px] items-center gap-4 border-t border-[#eef1f0] px-4 py-3 hover:bg-[#f8faf9] max-[900px]:grid-cols-1">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={member.name} size={38} />
        <div className="min-w-0">
          <Link href={`/estiemers/${member.id}`} className="block truncate text-[13.5px] font-black text-[#16201d] no-underline">
            {member.name}
          </Link>
          <div className="truncate text-[11.5px] text-[#7c8584]">{member.email}</div>
        </div>
      </div>
      <div className="min-w-0 text-[12.5px] font-bold text-[#2c3633]">
        <div className="truncate">LG {member.localGroup}</div>
        <div className="text-[11.5px] font-semibold text-[#7c8584]">{member.country}</div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <DotBadge status={member.status} />
      </div>
      <div className="flex min-w-0 flex-wrap gap-1.5">
        {member.roleTags.slice(0, 2).map((role) => (
          <span key={role} className="rounded-[7px] border border-[#e4ece8] bg-[#f3f7f5] px-2 py-1 text-[11px] font-bold text-[#2c4a3e]">
            {role}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-end gap-1.5 max-[900px]:justify-start">
        <button className="icon-button !h-[30px] !w-[30px] !rounded-[7px]" aria-label={saved ? "Unsave member" : "Save member"} onClick={() => onSave(member)}>
          <Bookmark size={14} fill={saved ? "currentColor" : "none"} />
        </button>
        <a className="icon-button !h-[30px] !w-[30px] !rounded-[7px]" href={`mailto:${member.email}`} aria-label={`Email ${member.name}`}>
          <Mail size={14} />
        </a>
        <button className="icon-button !h-[30px] !w-[30px] !rounded-[7px]" aria-label={`Message ${member.name}`} onClick={() => onMessage(member)}>
          <MessageSquare size={14} />
        </button>
      </div>
    </div>
  );
}

export function EstiemersPage() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("cards");
  const [localGroup, setLocalGroup] = useState<FilterValue>("all");
  const [country, setCountry] = useState<FilterValue>("all");
  const [region, setRegion] = useState<FilterValue>("all");
  const [role, setRole] = useState<FilterValue>("all");
  const [status, setStatus] = useState<FilterValue>("all");
  const [openOnly, setOpenOnly] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [saved, setSaved] = useState<string[]>(["cagan-bozkurt", "tiago-pinto"]);
  const [savedOpen, setSavedOpen] = useState(false);
  const [toast, setToast] = useState("");

  const options = useMemo(() => {
    const uniq = (values: string[]) => Array.from(new Set(values)).sort();
    return {
      localGroups: uniq(estiemMembers.map((member) => member.localGroup)),
      countries: uniq(estiemMembers.map((member) => member.country)),
      regions: uniq(estiemMembers.map((member) => member.region)),
      roles: ["Local Responsible", "Board", "Coordinator", "Committee", "Trainer", "Member"],
      statuses: ["Active", "Board", "Alumni", "Newcomer"],
    };
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = estiemMembers.filter((member) => {
      if (needle && !memberSearchText(member).includes(needle)) return false;
      if (localGroup !== "all" && member.localGroup !== localGroup) return false;
      if (country !== "all" && member.country !== country) return false;
      if (region !== "all" && member.region !== region) return false;
      if (role !== "all" && !member.roleTags.includes(role)) return false;
      if (status !== "all" && member.status !== status) return false;
      if (openOnly && !member.openToContact) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "lg") return a.localGroup.localeCompare(b.localGroup) || a.name.localeCompare(b.name);
      if (sort === "recent") return a.lastActive.localeCompare(b.lastActive);
      return Number(b.status === "Board") - Number(a.status === "Board") || a.name.localeCompare(b.name);
    });
  }, [country, localGroup, openOnly, query, region, role, sort, status]);

  const savedMembers = estiemMembers.filter((member) => saved.includes(member.id));
  const activeFilters = [
    localGroup !== "all" ? ["LG", localGroup] : null,
    country !== "all" ? ["Country", country] : null,
    region !== "all" ? ["Region", region] : null,
    role !== "all" ? ["Role", role] : null,
    status !== "all" ? ["Status", status] : null,
    openOnly ? ["", "Open to contact"] : null,
  ].filter(Boolean) as string[][];

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const toggleSaved = (member: EstiemMember) => {
    setSaved((current) => (current.includes(member.id) ? current.filter((id) => id !== member.id) : [...current, member.id]));
    showToast(saved.includes(member.id) ? `${member.name} removed from saved` : `${member.name} saved`);
  };

  const clearFilters = () => {
    setQuery("");
    setLocalGroup("all");
    setCountry("all");
    setRegion("all");
    setRole("all");
    setStatus("all");
    setOpenOnly(false);
  };

  return (
    <PortalChrome active="estiemers">
      <div className="page-head">
        <div>
          <div className="eyebrow">ESTIEM Portal</div>
          <h1 className="page-title !text-[27px]">ESTIEMers</h1>
          <p className="page-copy">
            <strong className="text-[#16201d]">{estiemMembers.length} members</strong> across{" "}
            <strong className="text-[#16201d]">{options.localGroups.length} Local Groups</strong> in {options.countries.length} countries.
          </p>
        </div>
        <button className="back-button" onClick={() => setSavedOpen(true)}>
          <Bookmark size={16} />
          Saved
          {saved.length ? <span className="rounded-full bg-[#205e44] px-1.5 py-0.5 text-[10.5px] text-white">{saved.length}</span> : null}
        </button>
      </div>

      <div className="toolbar">
        <div className="search-wrap">
          <Search size={16} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
          <input className="event-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, email, Local Group, role or interest..." />
          {query ? (
            <button className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#e6eae9] text-[#5f6b68]" onClick={() => setQuery("")}>
              <X size={13} />
            </button>
          ) : null}
        </div>

        <select className="event-select !min-w-[150px] !pl-3" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="relevance">Sort: Relevance</option>
          <option value="name">Sort: Name</option>
          <option value="lg">Sort: Local Group</option>
          <option value="recent">Sort: Recently active</option>
        </select>

        <div className="segmented view-switcher">
          <button className={cx("tool-button", view === "cards" && "active")} onClick={() => setView("cards")}>
            <Grid2X2 size={16} />
            Cards
          </button>
          <button className={cx("tool-button", view === "list" && "active")} onClick={() => setView("list")}>
            <List size={16} />
            List
          </button>
        </div>

        <div className="basis-full border-t border-[#eef1f0] pt-2" />

        <select className="event-select !min-w-[150px] !pl-3" value={localGroup} onChange={(event) => setLocalGroup(event.target.value)}>
          <option value="all">All Local Groups</option>
          {options.localGroups.map((item) => (
            <option key={item} value={item}>
              LG {item}
            </option>
          ))}
        </select>
        <select className="event-select !min-w-[140px] !pl-3" value={country} onChange={(event) => setCountry(event.target.value)}>
          <option value="all">All countries</option>
          {options.countries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select className="event-select !min-w-[130px] !pl-3" value={region} onChange={(event) => setRegion(event.target.value)}>
          <option value="all">All regions</option>
          {options.regions.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select className="event-select !min-w-[130px] !pl-3" value={role} onChange={(event) => setRole(event.target.value)}>
          <option value="all">All roles</option>
          {options.roles.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select className="event-select !min-w-[130px] !pl-3" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">Any status</option>
          {options.statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button className={cx("chip-button", openOnly && "active")} onClick={() => setOpenOnly((value) => !value)}>
          <span className="check-box">{openOnly ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}</span>
          Open to contact
        </button>
      </div>

      <div className="results-line">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span>
            Showing <strong className="text-[#16201d]">{filtered.length}</strong> of {estiemMembers.length}
          </span>
          {activeFilters.map(([label, value]) => (
            <span key={`${label}-${value}`} className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe6db] bg-[#e8f3ee] px-2.5 py-1 text-[12px] font-bold text-[#1c6647]">
              {label ? <span className="text-[#5b8a76]">{label}</span> : null}
              {value}
            </span>
          ))}
        </div>
        {activeFilters.length || query ? (
          <button className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#205e44]" onClick={clearFilters}>
            <Filter size={14} />
            Clear all
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-5 max-[1080px]:grid-cols-1">
        <div className="min-w-0">
          {filtered.length ? (
            view === "cards" ? (
              <div className="grid grid-cols-3 gap-3 max-[1180px]:grid-cols-2 max-[720px]:grid-cols-1">
                {filtered.map((member) => (
                  <MemberCard key={member.id} member={member} saved={saved.includes(member.id)} onSave={toggleSaved} onMessage={(item) => showToast(`Message composer opened for ${item.name}`)} />
                ))}
              </div>
            ) : (
              <div className="overflow-hidden rounded-[11px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.03)]">
                <div className="grid grid-cols-[minmax(220px,2fr)_minmax(150px,1.2fr)_minmax(150px,1.2fr)_minmax(150px,1.4fr)_140px] gap-4 bg-[#f7f9f8] px-4 py-3 text-[11px] font-black uppercase tracking-[.05em] text-[#8a938f] max-[900px]:hidden">
                  <span>Member</span>
                  <span>Local Group</span>
                  <span>Status</span>
                  <span>Roles</span>
                  <span className="text-right">Actions</span>
                </div>
                {filtered.map((member) => (
                  <MemberRow key={member.id} member={member} saved={saved.includes(member.id)} onSave={toggleSaved} onMessage={(item) => showToast(`Message composer opened for ${item.name}`)} />
                ))}
              </div>
            )
          ) : (
            <div className="empty-state">
              <UserRoundSearch className="mx-auto mb-3 text-[#9aa3a1]" size={34} />
              <h2 className="m-0 text-[18px] font-black text-[#15201c]">No ESTIEMers found</h2>
              <p className="mx-auto mt-2 max-w-[420px] text-[13px] leading-6 text-[#7c8584]">Try a different name, Local Group, role or availability filter.</p>
              <button className="cta-button mt-4" onClick={clearFilters}>
                Clear search and filters
              </button>
            </div>
          )}
        </div>

        <aside className="space-y-3 max-[1080px]:hidden">
          <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[15px] font-black text-[#15201c]">People from your region</h2>
            <div className="mt-3 space-y-2">
              {estiemMembers
                .filter((member) => member.region === "Eastern" && member.id !== "marta-kowalska")
                .slice(0, 3)
                .map((member) => (
                  <Link key={member.id} href={`/estiemers/${member.id}`} className="flex items-center gap-3 rounded-[8px] p-2 text-inherit no-underline hover:bg-[#f3f6f5]">
                    <Avatar name={member.name} size={34} />
                    <span className="min-w-0">
                      <span className="block truncate text-[12.5px] font-extrabold text-[#16201d]">{member.name}</span>
                      <span className="block truncate text-[11.5px] text-[#7c8584]">LG {member.localGroup}</span>
                    </span>
                  </Link>
                ))}
            </div>
          </div>
          <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-4">
            <h2 className="m-0 text-[15px] font-black text-[#15201c]">Recently active</h2>
            <div className="mt-3 space-y-2">
              {estiemMembers.slice(0, 4).map((member) => (
                <Link key={member.id} href={`/estiemers/${member.id}`} className="flex items-center gap-3 rounded-[8px] p-2 text-inherit no-underline hover:bg-[#f3f6f5]">
                  <Avatar name={member.name} size={34} />
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-extrabold text-[#16201d]">{member.name}</span>
                    <span className="block truncate text-[11.5px] text-[#7c8584]">{member.lastActive}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {savedOpen ? (
        <>
          <button className="overlay" aria-label="Close saved members" onClick={() => setSavedOpen(false)} />
          <aside className="side-panel">
            <div className="bg-[#205e44] px-5 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black">Saved ESTIEMers</h2>
                  <p className="mt-1 text-[12.5px] leading-5 text-white/80">Quick access to people you may want to contact later.</p>
                </div>
                <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={() => setSavedOpen(false)}>
                  <X size={17} />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {savedMembers.length ? (
                savedMembers.map((member) => (
                  <Link key={member.id} href={`/estiemers/${member.id}`} className="mb-2 flex items-center gap-3 rounded-[8px] border border-[#e9edec] bg-white p-3 text-inherit no-underline hover:border-[#205e44]">
                    <Avatar name={member.name} size={38} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-extrabold text-[#16201d]">{member.name}</span>
                      <span className="block truncate text-[11.5px] text-[#7c8584]">LG {member.localGroup}</span>
                    </span>
                    <ChevronRight size={15} color="#9aa3a1" />
                  </Link>
                ))
              ) : (
                <div className="empty-state !p-7">No saved members yet.</div>
              )}
            </div>
          </aside>
        </>
      ) : null}

      {toast ? <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-[8px] bg-[#15201c] px-4 py-2.5 text-[13px] font-bold text-white shadow-xl">{toast}</div> : null}
    </PortalChrome>
  );
}
