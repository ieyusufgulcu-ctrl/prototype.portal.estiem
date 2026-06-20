"use client";

import {
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Filter,
  Globe2,
  Grid2X2,
  List,
  Lock,
  Map,
  MapPin,
  Search,
  SlidersHorizontal,
  Ticket,
  Users,
  X,
} from "lucide-react";
import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import {
  APPLICATION_META,
  ApplicationState,
  DEPARTMENT_META,
  EventDepartment,
  MOCK_EVENTS,
  PortalEvent,
} from "@/lib/events";
import { PortalChrome } from "./portal-chrome";

type ViewMode = "cards" | "list" | "map";
type TimeMode = "future" | "past";
type EventTypeFilter = "all" | EventDepartment;

type EventsResponse = {
  source: string;
  events: PortalEvent[];
};

const FILTERS: Array<{ value: EventTypeFilter; label: string }> = [
  { value: "all", label: "All events" },
  { value: "main", label: "Main events" },
  { value: "academic", label: "Academic development" },
  { value: "career", label: "Career development" },
  { value: "cultural", label: "Cultural development" },
  { value: "personal", label: "Personal development" },
  { value: "exchange", label: "Local Group exchange" },
  { value: "central", label: "Central ESTIEM" },
  { value: "alumni", label: "Alumni" },
  { value: "regional", label: "Regional" },
  { value: "external", label: "External" },
];

const EVENT_TYPE_FILTERS = FILTERS.filter(
  (filter): filter is { value: EventDepartment; label: string } => filter.value !== "all",
);

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function getStatusOverride(index: number): ApplicationState | null {
  if (index === 2) return "pending";
  if (index === 5) return "accepted";
  if (index === 6) return "pending";
  return null;
}

function withPrototypeStatus(event: PortalEvent, index: number): PortalEvent {
  const override = getStatusOverride(index);
  if (!override) return event;
  const meta = APPLICATION_META[override];
  return {
    ...event,
    applicationState: override,
    applicationLabel: meta.label,
  };
}

function ctaLabel(event: PortalEvent) {
  if (event.applicationState === "accepted") return "Manage";
  if (event.applicationState === "pending") return "View application";
  if (event.applicationState === "closed") return "Details";
  return "Apply";
}

function useEvents(timeMode: TimeMode) {
  const [events, setEvents] = useState<PortalEvent[]>(MOCK_EVENTS);
  const [source, setSource] = useState("mock");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);

    fetch(`/api/estiem/events?mode=${timeMode}`)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Local API returned ${response.status}`);
        return (await response.json()) as EventsResponse;
      })
      .then((data) => {
        if (!alive) return;
        const normalized =
          data.events.length > 0
            ? data.events.map((event, index) => withPrototypeStatus(event, index))
            : MOCK_EVENTS;
        setEvents(normalized);
        setSource(data.source);
      })
      .catch((err) => {
        if (!alive) return;
        setEvents(MOCK_EVENTS);
        setSource("mock");
        setError(err instanceof Error ? err.message : "Could not load events");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [timeMode]);

  return { events, source, loading, error };
}

function DepartmentDot({ department }: { department: EventDepartment }) {
  const meta = DEPARTMENT_META[department];
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: meta.color }}
      className="inline-block h-1.5 w-1.5 rounded-full shadow-[0_0_0_2px_rgba(255,255,255,.55)]"
    />
  );
}

function StatusBadge({ state, label }: { state: ApplicationState; label: string }) {
  const status = APPLICATION_META[state];
  return (
    <span
      className="status-badge"
      style={{
        backgroundColor: status.bg,
        borderColor: status.border,
        color: status.fg,
      }}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: status.dot }}
      />
      <span className="badge-label">{label}</span>
    </span>
  );
}

function EventCard({ event }: { event: PortalEvent }) {
  const [imageFit, setImageFit] = useState<"cover" | "contain">("cover");
  const department = DEPARTMENT_META[event.department];
  const pattern = `repeating-linear-gradient(135deg, ${department.soft} 0, ${department.soft} 13px, ${department.soft2} 13px, ${department.soft2} 26px)`;
  const style = {
    "--event-pattern": pattern,
  } as CSSProperties & Record<"--event-pattern", string>;
  const isSecondary =
    event.applicationState === "accepted" ||
    event.applicationState === "pending" ||
    event.applicationState === "closed";

  return (
    <article className="event-card">
      <div
        className={cx("event-image", imageFit === "contain" && "event-image-fit-contain")}
        style={style}
      >
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt=""
            loading="lazy"
            onLoad={(loadEvent) => {
              const image = loadEvent.currentTarget;
              const ratio = image.naturalWidth / image.naturalHeight;
              setImageFit(ratio > 1.68 || ratio < 1.36 ? "contain" : "cover");
            }}
          />
        ) : null}
        <div className="event-image-badges">
          <span className="badge" style={{ color: department.text }}>
            <DepartmentDot department={event.department} />
            <span className="badge-label">{event.departmentLabel}</span>
          </span>
          <StatusBadge state={event.applicationState} label={event.applicationLabel} />
        </div>
        {!event.imageUrl ? (
          <span className="image-caption">{event.imageCaption}</span>
        ) : null}
      </div>

      <div className="event-body">
        <div>
          <h3 className="event-title">{event.title}</h3>
          <div className="event-org">{event.organiser}</div>
        </div>

        <div className="event-meta">
          <span className="meta-item">
            <Calendar size={14} aria-hidden="true" color="#9aa3a1" />
            <span className="truncate">{event.dateLabel}</span>
          </span>
          <span className="meta-item">
            {event.online ? (
              <Globe2 size={14} aria-hidden="true" color="#9aa3a1" />
            ) : (
              <MapPin size={14} aria-hidden="true" color="#9aa3a1" />
            )}
            <span className="truncate">{event.location}</span>
          </span>
          <span className="meta-item">
            <Ticket size={14} aria-hidden="true" color="#9aa3a1" />
            <span>{event.feeLabel}</span>
          </span>
          <span className="meta-item">
            <Users size={14} aria-hidden="true" color="#9aa3a1" />
            <span>{event.participantLabel}</span>
          </span>
        </div>

        <div className="card-foot">
          <span className="spots">{event.spotsLabel}</span>
          <a
            href={`/event/${event.id === 2 ? 6925 : event.id}`}
            className={cx("cta-button no-underline", isSecondary && "secondary")}
          >
            {ctaLabel(event)}
          </a>
        </div>
      </div>
    </article>
  );
}

function EmptyState({ clearFilters }: { clearFilters: () => void }) {
  return (
    <div className="empty-state">
      <div className="relative z-10 mx-auto flex max-w-sm flex-col items-center gap-2">
        <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-[11px] bg-[#e8f3ee] text-[#205e44]">
          <Search size={22} />
        </span>
        <h3 className="m-0 text-base font-extrabold text-[#16201d]">
          No events match your filters
        </h3>
        <p className="m-0 text-center text-[13px] leading-5 text-[#7c8584]">
          Try another event type, switch between upcoming and past events, or clear
          the search field.
        </p>
        <button className="cta-button mt-3" onClick={clearFilters}>
          Clear all filters
        </button>
      </div>
    </div>
  );
}

function EventsList({ events }: { events: PortalEvent[] }) {
  return (
    <div className="events-list">
      <div className="list-head">
        <div>Event</div>
        <div>Date</div>
        <div>Location</div>
        <div>Application</div>
        <div>Fee</div>
        <div />
      </div>
      {events.map((event) => {
        const department = DEPARTMENT_META[event.department];
        const isSecondary =
          event.applicationState === "accepted" ||
          event.applicationState === "pending" ||
          event.applicationState === "closed";
        return (
          <div key={event.id} className="list-row">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="h-2.5 w-2.5 flex-none rounded-full"
                style={{ backgroundColor: department.color }}
              />
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] font-extrabold leading-tight text-[#1b2624]">
                  {event.title}
                </span>
                <span className="block text-[11.5px] text-[#828c8a]">
                  {event.departmentLabel} · {event.organiser}
                </span>
              </span>
            </div>
            <div className="meta-item">
              <Calendar size={14} color="#9aa3a1" />
              {event.dateLabel}
            </div>
            <div className="meta-item">
              {event.online ? <Globe2 size={14} color="#9aa3a1" /> : <MapPin size={14} color="#9aa3a1" />}
              {event.location}
            </div>
            <div>
              <StatusBadge state={event.applicationState} label={event.applicationLabel} />
            </div>
            <div className="text-[13px] font-extrabold text-[#16201d]">
              {event.feeLabel}
            </div>
            <div className="flex justify-end">
              <a
                href={`/event/${event.id === 2 ? 6925 : event.id}`}
                className={cx("cta-button no-underline", isSecondary && "secondary")}
              >
                {ctaLabel(event)}
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function EventsMap({ events }: { events: PortalEvent[] }) {
  const pins = events.filter(
    (event) => event.mapX != null && event.mapY != null && !event.online,
  );
  const onlineCount = events.filter((event) => event.online).length;

  return (
    <div className="map-layout">
      <div className="map-list">
        {events.map((event) => {
          const department = DEPARTMENT_META[event.department];
          return (
            <div
              key={event.id}
              className="flex items-center gap-3 border-b border-[#eef1f0] p-3 hover:bg-[#f8faf9]"
            >
              <span
                className="h-2.5 w-2.5 flex-none rounded-full"
                style={{
                  backgroundColor: department.color,
                  boxShadow: `0 0 0 3px ${department.soft}`,
                }}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-extrabold leading-tight text-[#1b2624]">
                  {event.title}
                </span>
                <span className="block text-[11.5px] text-[#828c8a]">
                  {event.location} · {event.dateLabel}
                </span>
              </span>
              <span className="flex-none text-[12.5px] font-extrabold text-[#16201d]">
                {event.feeLabel}
              </span>
            </div>
          );
        })}
      </div>

      <div className="map-stage">
        <div className="absolute left-4 top-3 font-mono text-[10px] tracking-[.1em] text-[#8f9a96]">
          MAP PREVIEW · ESTIEM NETWORK
        </div>
        {pins.map((event) => {
          const department = DEPARTMENT_META[event.department];
          return (
            <div
              key={event.id}
              className="map-pin"
              style={{
                left: `${event.mapX}%`,
                top: `${event.mapY}%`,
              }}
            >
              <span className="rounded-md border border-[#e0e5e3] bg-white px-2 py-0.5 text-[10.5px] font-extrabold text-[#16201d] shadow-[0_3px_8px_rgba(16,32,28,.16)]">
                {event.city}
              </span>
              <span
                className="pin-dot"
                style={
                  {
                    "--pin-color": department.color,
                  } as CSSProperties & Record<"--pin-color", string>
                }
              />
            </div>
          );
        })}

        <div className="absolute bottom-3 left-4 flex flex-wrap gap-x-4 gap-y-2 rounded-lg border border-[#e4e8e7] bg-white/95 px-3 py-2 shadow-[0_4px_12px_rgba(16,32,28,.08)]">
          {EVENT_TYPE_FILTERS.map(
            (dept) => (
              <span
                key={dept.value}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#3f4744]"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: DEPARTMENT_META[dept.value].color }}
                />
                {DEPARTMENT_META[dept.value].label}
              </span>
            ),
          )}
        </div>

        <div className="absolute right-4 top-3 flex items-center gap-1.5 rounded-lg border border-[#e4e8e7] bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#5f6b68] shadow-[0_3px_8px_rgba(16,32,28,.08)]">
          <Globe2 size={13} color="#9aa3a1" />
          {onlineCount} online
        </div>
      </div>
    </div>
  );
}

function MyApplicationsPanel({
  events,
  close,
}: {
  events: PortalEvent[];
  close: () => void;
}) {
  const apps = events
    .filter((event) => event.applicationState === "pending" || event.applicationState === "accepted")
    .slice(0, 3);
  const list = apps.length > 0 ? apps : MOCK_EVENTS.slice(0, 3);

  return (
    <>
      <button aria-label="Close applications panel" className="overlay" onClick={close} />
      <aside className="side-panel">
        <div className="relative z-10 flex items-start justify-between gap-3 border-b border-[#eef1f0] px-5 py-4">
          <div>
            <h2 className="m-0 text-[17px] font-black tracking-[-.01em] text-[#15201c]">
              My applications
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#7c8584]">
              <Lock size={13} color="#9aa3a1" />
              Private to you
            </p>
          </div>
          <button className="icon-button" onClick={close} aria-label="Close">
            <X size={17} />
          </button>
        </div>

        <div className="relative z-10 flex gap-2 border-b border-[#eef1f0] px-5 py-3.5">
          <div className="flex-1 rounded-lg border border-[#f3e2c9] bg-[#fbf4ea] px-3 py-2.5">
            <div className="text-[22px] font-black leading-none text-[#a85e08]">2</div>
            <div className="mt-1 text-[11.5px] font-bold text-[#8a6a3a]">
              Pending review
            </div>
          </div>
          <div className="flex-1 rounded-lg border border-[#cfe6db] bg-[#e8f3ee] px-3 py-2.5">
            <div className="text-[22px] font-black leading-none text-[#1c6647]">1</div>
            <div className="mt-1 text-[11.5px] font-bold text-[#3a7a5e]">
              Accepted
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-1 overflow-auto px-4 py-3">
          {list.map((event) => {
            const department = DEPARTMENT_META[event.department];
            const state =
              event.applicationState === "accepted" ? "accepted" : "pending";
            const status = APPLICATION_META[state];
            return (
              <div
                key={event.id}
                className="application-item mb-2 flex items-center gap-3 rounded-[10px] border border-[#e9edec] bg-white p-3 hover:border-[#d3dbd9]"
              >
                <span
                  className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg"
                  style={{ backgroundColor: department.soft }}
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: department.color }}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-extrabold leading-tight text-[#1b2624]">
                    {event.title}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#828c8a]">
                    <Calendar size={12} color="#9aa3a1" />
                    {event.dateLabel}
                  </div>
                  <span
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-bold"
                    style={{
                      backgroundColor: status.bg,
                      borderColor: status.border,
                      color: status.fg,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: status.dot }}
                    />
                    {status.label}
                  </span>
                </div>
                <ChevronRight size={16} color="#c4ccca" />
              </div>
            );
          })}
        </div>

        <div className="relative z-10 border-t border-[#eef1f0] p-5">
          <a
            href="#"
            className="flex items-center justify-center gap-2 rounded-lg bg-[#205e44] p-3 text-[13px] font-extrabold text-white no-underline hover:bg-[#184e38]"
          >
            View all applications
            <ExternalLink size={15} />
          </a>
        </div>
      </aside>
    </>
  );
}

export function EventsPage() {
  const [view, setView] = useState<ViewMode>("cards");
  const [time, setTime] = useState<TimeMode>("future");
  const [applicationOpen, setApplicationOpen] = useState(false);
  const [type, setType] = useState<EventTypeFilter>("all");
  const [query, setQuery] = useState("");
  const [appsOpen, setAppsOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { events, source, loading, error } = useEvents(time);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setAppsOpen(false);
    setMobileFiltersOpen(false);
  };

  const clearFilters = () => {
    setApplicationOpen(false);
    setType("all");
    setQuery("");
    setTime("future");
    setMobileFiltersOpen(false);
  };

  const visibleEvents = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return events.filter((event) => {
      if (applicationOpen && !event.applicationOpen) return false;
      if (type !== "all" && event.department !== type) return false;
      if (!needle) return true;
      return `${event.title} ${event.organiser} ${event.location} ${event.departmentLabel}`
        .toLowerCase()
        .includes(needle);
    });
  }, [events, applicationOpen, query, type]);

  const filtersActive =
    applicationOpen || type !== "all" || query.trim() !== "" || time !== "future";

  const resultNoun = `${time === "future" ? "upcoming" : "past"} ${
    visibleEvents.length === 1 ? "event" : "events"
  }${type !== "all" ? ` · ${DEPARTMENT_META[type].label}` : ""}`;

  return (
    <PortalChrome active="events">
        <section className="page-head">
          <div className="min-w-0">
            <div className="eyebrow">ESTIEM Portal</div>
            <h1 className="page-title">Events</h1>
            <p className="page-copy">
              Browse and apply to events across the ESTIEM network,{" "}
              <strong className="font-extrabold text-[#205e44]">
                unified, not uniform.
              </strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 max-[720px]:w-full">
            <a className="back-button gap-2 no-underline" href="/events/builder">
              <Calendar size={15} />
              Create event
            </a>
            <button
              className="applications-summary"
              onClick={() => {
                setAppsOpen(true);
              }}
            >
              <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-[#e8f3ee] text-[#205e44]">
                <Check size={18} />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-extrabold leading-none text-[#16201d]">
                  My applications
                </span>
                <span className="text-[11.5px] text-[#7c8584]">
                  <strong className="font-extrabold text-[#a85e08]">2 pending</strong>{" "}
                  · <strong className="font-extrabold text-[#1c6647]">1 accepted</strong>
                </span>
              </span>
              <ChevronRight size={17} color="#9aa3a1" />
            </button>
          </div>
        </section>

        <section className="toolbar" aria-label="Events controls">
          <div className="segmented desktop-only">
            <button
              className={cx("tool-button", time === "future" && "active")}
              onClick={() => setTime("future")}
            >
              <Calendar size={15} />
              Upcoming
            </button>
            <button
              className={cx("tool-button", time === "past" && "active")}
              onClick={() => setTime("past")}
            >
              Past
            </button>
          </div>

          <button
            className={cx("chip-button desktop-only", applicationOpen && "active")}
            onClick={() => setApplicationOpen((open) => !open)}
          >
            <span className="check-box">
              {applicationOpen ? <Check size={10} color="#fff" /> : null}
            </span>
            Application open
          </button>

          <div className="select-wrap desktop-only">
            <SlidersHorizontal
              size={15}
              color="#7c8584"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            />
            <select
              className="event-select"
              value={type}
              onChange={(event) => setType(event.target.value as EventTypeFilter)}
            >
              {FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              color="#9aa3a1"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            />
          </div>

          <button
            className="chip-button mobile-only"
            aria-label="Open filters"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <Filter size={16} color="#7c8584" />
            Filters
            {filtersActive ? (
              <span className="h-2 w-2 rounded-full bg-[#205e44]" />
            ) : null}
          </button>

          <div className="search-wrap">
            <Search
              size={16}
              color="#9aa3a1"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              ref={searchRef}
              className="event-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search events, organisers, cities..."
            />
            {query ? (
              <button
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#e6eae9] text-[#5f6b68]"
                onClick={() => setQuery("")}
              >
                <X size={13} />
              </button>
            ) : null}
          </div>

          <div className="segmented view-switcher">
            <button
              className={cx("tool-button", view === "cards" && "active")}
              onClick={() => setView("cards")}
            >
              <Grid2X2 size={16} />
              <span className="desktop-only">Cards</span>
            </button>
            <button
              className={cx("tool-button", view === "list" && "active")}
              onClick={() => setView("list")}
            >
              <List size={16} />
              <span className="desktop-only">List</span>
            </button>
            <button
              className={cx("tool-button", view === "map" && "active")}
              onClick={() => setView("map")}
            >
              <Map size={16} />
              <span className="desktop-only">Map</span>
            </button>
          </div>
        </section>

        <section className="results-line" aria-live="polite">
          <div>
            Showing{" "}
            <strong className="font-extrabold text-[#16201d]">
              {visibleEvents.length}
            </strong>{" "}
            {resultNoun}
            {loading ? (
              <span className="ml-2 text-[#7c8584]">Syncing live ESTIEM events...</span>
            ) : null}
            {!loading && source === "estiem-api" ? (
              <span className="ml-2 text-[#1c6647]">Live API</span>
            ) : null}
            {error ? (
              <span className="ml-2 text-[#a85e08]">Using mock fallback</span>
            ) : null}
          </div>
          {filtersActive ? (
            <button
              className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#205e44]"
              onClick={clearFilters}
            >
              <X size={14} />
              Clear filters
            </button>
          ) : null}
        </section>

        {visibleEvents.length === 0 ? (
          <EmptyState clearFilters={clearFilters} />
        ) : view === "cards" ? (
          <div className="events-grid">
            {visibleEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : view === "list" ? (
          <EventsList events={visibleEvents} />
        ) : (
          <EventsMap events={visibleEvents} />
        )}

      {appsOpen ? <MyApplicationsPanel events={events} close={closeAll} /> : null}

      {mobileFiltersOpen ? (
        <>
          <button className="overlay" aria-label="Close filters" onClick={closeAll} />
          <div className="mobile-sheet">
            <div className="mx-auto my-2 h-1 w-10 rounded bg-[#dde3e1]" />
            <div className="mb-3 flex items-center justify-between">
              <h3 className="m-0 text-base font-black text-[#15201c]">Filters</h3>
              <button
                className="text-[12.5px] font-bold text-[#205e44]"
                onClick={clearFilters}
              >
                Reset
              </button>
            </div>
            <div className="mb-2 text-xs font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
              When
            </div>
            <div className="mb-4 flex gap-2">
              <button
                className={cx("chip-button flex-1 justify-center", time === "future" && "active")}
                onClick={() => setTime("future")}
              >
                Upcoming
              </button>
              <button
                className={cx("chip-button flex-1 justify-center", time === "past" && "active")}
                onClick={() => setTime("past")}
              >
                Past
              </button>
            </div>
            <div className="mb-2 text-xs font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
              Application
            </div>
            <button
              className={cx("chip-button w-full", applicationOpen && "active")}
              onClick={() => setApplicationOpen((open) => !open)}
            >
              <span className="check-box">
                {applicationOpen ? <Check size={10} color="#fff" /> : null}
              </span>
              Only events with applications open
            </button>
            <div className="mb-2 mt-4 text-xs font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
              Event type
            </div>
            <select
              className="event-select mb-5 w-full"
              value={type}
              onChange={(event) => setType(event.target.value as EventTypeFilter)}
            >
              {FILTERS.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
            <button className="cta-button w-full justify-center p-3" onClick={closeAll}>
              Show {visibleEvents.length} events
            </button>
          </div>
        </>
      ) : null}
    </PortalChrome>
  );
}
