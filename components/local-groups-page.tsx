"use client";

import {
  ChevronDown,
  ExternalLink,
  Globe2,
  Grid2X2,
  Mail,
  Map,
  MapPin,
  Search,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { LocalGroup, localGroups } from "@/lib/portal-data";
import { PortalChrome } from "./portal-chrome";

type StatusFilter = "all" | LocalGroup["status"];
type ViewMode = "grid" | "map";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function StatusPill({ status }: { status: LocalGroup["status"] }) {
  const tone =
    status === "Member"
      ? "bg-[#e8f3ee] text-[#1c6647] border-[#cfe6db]"
      : status === "Guest"
        ? "bg-[#fdf2e2] text-[#a85e08] border-[#fae6cd]"
        : "bg-[#e8f2f7] text-[#1f6a8c] border-[#d8e9f2]";
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold", tone)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function LocalGroupCard({ group }: { group: LocalGroup }) {
  return (
    <Link
      href={`/localgroups/${group.slug}`}
      className="group overflow-hidden rounded-[8px] border border-[#e4e8e7] bg-white text-inherit no-underline shadow-[0_1px_2px_rgba(16,32,28,.04)] transition hover:-translate-y-0.5 hover:border-[#d3dbd9] hover:shadow-[0_10px_24px_rgba(16,32,28,.10)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden" style={{ background: group.cover }}>
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(120deg,rgba(255,255,255,.18)_0,rgba(255,255,255,.18)_2px,transparent_2px,transparent_22px)]" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-white/72 px-4 py-4 text-center backdrop-blur-[2px]">
          <h3 className="m-0 truncate text-[21px] font-black tracking-[-.03em] text-[#205e44]">
            {group.name}
          </h3>
          <div className="mt-1 truncate text-[13px] font-extrabold text-[#205e44]">
            {group.country}
          </div>
          <div className="truncate text-[12px] font-bold text-[#37795d]">
            {group.localResponsible}
          </div>
          <div className="truncate font-mono text-[11px] text-[#37795d]">{group.email}</div>
        </div>
        <div className="absolute left-3 top-3">
          <StatusPill status={group.status} />
        </div>
        {group.exchangeOpen ? (
          <div className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-extrabold text-[#205e44]">
            Exchange open
          </div>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="inline-flex min-w-0 items-center gap-2 text-[12.5px] font-bold text-[#586360]">
          <Users size={15} color="#9aa3a1" />
          {group.memberCount} members
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#205e44] transition group-hover:gap-2.5">
          Open profile
          <ExternalLink size={14} />
        </span>
      </div>
    </Link>
  );
}

function ExchangePanel({ close, groups }: { close: () => void; groups: LocalGroup[] }) {
  return (
    <>
      <button className="overlay" aria-label="Close exchange panel" onClick={close} />
      <aside className="side-panel">
        <div className="bg-[#205e44] px-5 py-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="m-0 text-[18px] font-black">Find an Exchange LG</h2>
              <p className="mt-1 text-[12.5px] leading-5 text-white/80">
                Visit another Local Group, stay with members, and join their student life.
              </p>
            </div>
            <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={close}>
              <X size={17} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4">
          {groups.map((group) => (
            <Link
              key={group.slug}
              href={`/localgroups/${group.slug}`}
              className="mb-2 flex items-center gap-3 rounded-[10px] border border-[#e9edec] bg-white p-3 text-inherit no-underline hover:border-[#205e44]"
            >
              <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-[#e8f3ee] text-[#205e44]">
                <MapPin size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-extrabold text-[#16201d]">
                  {group.name}
                </span>
                <span className="block truncate text-[11.5px] text-[#7c8584]">
                  {group.country} · {group.localResponsible}
                </span>
              </span>
              <span className="text-[11px] font-extrabold text-[#205e44]">{group.memberCount}</span>
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
}

function LocalGroupsMap({ groups }: { groups: LocalGroup[] }) {
  return (
    <div className="map-layout">
      <div className="map-stage min-h-[560px] flex-[2]">
        <div className="absolute left-4 top-3 font-mono text-[10px] tracking-[.1em] text-[#8f9a96]">
          LOCAL GROUP MAP · EUROPE
        </div>
        {groups.map((group, index) => {
          const x = 18 + ((index * 19) % 70);
          const y = 18 + ((index * 23) % 62);
          return (
            <Link
              key={group.slug}
              href={`/localgroups/${group.slug}`}
              className="map-pin no-underline"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className="rounded-md border border-[#e0e5e3] bg-white px-2 py-0.5 text-[10.5px] font-extrabold text-[#16201d] shadow-[0_3px_8px_rgba(16,32,28,.16)]">
                {group.name}
              </span>
              <span className="pin-dot" style={{ "--pin-color": "#205e44" } as React.CSSProperties} />
            </Link>
          );
        })}
      </div>
      <div className="map-list">
        {groups.slice(0, 10).map((group) => (
          <Link
            href={`/localgroups/${group.slug}`}
            key={group.slug}
            className="flex items-center gap-3 border-b border-[#eef1f0] p-3 text-inherit no-underline hover:bg-[#f8faf9]"
          >
            <span className="h-2.5 w-2.5 flex-none rounded-full bg-[#205e44]" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-extrabold text-[#1b2624]">{group.name}</span>
              <span className="block text-[11.5px] text-[#828c8a]">{group.country} · {group.region}</span>
            </span>
            <StatusPill status={group.status} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function LocalGroupsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [country, setCountry] = useState("all");
  const [view, setView] = useState<ViewMode>("grid");
  const [exchangeOpen, setExchangeOpen] = useState(false);

  const countries = useMemo(() => Array.from(new Set(localGroups.map((group) => group.country))).sort(), []);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return localGroups.filter((group) => {
      if (status !== "all" && group.status !== status) return false;
      if (country !== "all" && group.country !== country) return false;
      if (!needle) return true;
      return `${group.name} ${group.country} ${group.localResponsible} ${group.email} ${group.region}`
        .toLowerCase()
        .includes(needle);
    });
  }, [country, query, status]);

  const exchangeGroups = localGroups.filter((group) => group.exchangeOpen);
  const clearFilters = () => {
    setQuery("");
    setStatus("all");
    setCountry("all");
  };

  return (
    <PortalChrome active="localgroups">
      <section className="page-head">
        <div className="min-w-0">
          <div className="eyebrow">ESTIEM Portal</div>
          <h1 className="page-title">Local Groups</h1>
          <p className="page-copy">
            <strong className="font-extrabold text-[#16201d]">{localGroups.length} Local Groups</strong>{" "}
            in <strong className="font-extrabold text-[#16201d]">{countries.length} countries</strong> —
            the people behind ESTIEM across Europe.
          </p>
        </div>
        <button className="cta-button gap-2 px-4" onClick={() => setExchangeOpen(true)}>
          <Map size={16} />
          Find an Exchange LG
        </button>
      </section>

      <section className="toolbar">
        <div className="search-wrap">
          <Search size={16} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            className="event-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for Local Groups or countries"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "Member", "Guest", "Observer"] as StatusFilter[]).map((item) => (
            <button
              key={item}
              className={cx("chip-button", status === item && "active")}
              onClick={() => setStatus(item)}
            >
              {item === "all" ? "All" : item}
              <span className="rounded-full bg-[#eef1f0] px-2 py-0.5 text-[10.5px] font-extrabold text-[#7c8584]">
                {item === "all" ? localGroups.length : localGroups.filter((group) => group.status === item).length}
              </span>
            </button>
          ))}
        </div>

        <div className="select-wrap">
          <Globe2 size={15} color="#7c8584" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
          <select className="event-select" value={country} onChange={(event) => setCountry(event.target.value)}>
            <option value="all">All countries</option>
            {countries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown size={16} color="#9aa3a1" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>

        <div className="segmented view-switcher">
          <button className={cx("tool-button", view === "grid" && "active")} onClick={() => setView("grid")}>
            <Grid2X2 size={16} />
            <span className="desktop-only">Cards</span>
          </button>
          <button className={cx("tool-button", view === "map" && "active")} onClick={() => setView("map")}>
            <Map size={16} />
            <span className="desktop-only">Map</span>
          </button>
        </div>
      </section>

      <section className="results-line">
        <div>
          Showing <strong className="font-extrabold text-[#16201d]">{filtered.length}</strong> of {localGroups.length} Local Groups
        </div>
        {query || status !== "all" || country !== "all" ? (
          <button className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#205e44]" onClick={clearFilters}>
            <X size={14} />
            Clear filters
          </button>
        ) : null}
      </section>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <Search className="mx-auto mb-3 text-[#205e44]" />
          <h3 className="m-0 text-base font-extrabold text-[#16201d]">No Local Groups found</h3>
          <p className="mt-1 text-[13px] text-[#7c8584]">Try another country or clear your search.</p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((group) => (
            <LocalGroupCard key={group.slug} group={group} />
          ))}
        </div>
      ) : (
        <LocalGroupsMap groups={filtered} />
      )}

      <div className="mt-8 rounded-[10px] border border-[#e4e8e7] bg-white p-4">
        <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#5f6b68]">
          <Mail size={16} color="#205e44" />
          Local Responsible e-mails follow the pattern <strong className="font-mono text-[#16201d]">lr.LocalGroup@estiem.org</strong>.
        </div>
      </div>

      {exchangeOpen ? <ExchangePanel close={() => setExchangeOpen(false)} groups={exchangeGroups} /> : null}
    </PortalChrome>
  );
}
