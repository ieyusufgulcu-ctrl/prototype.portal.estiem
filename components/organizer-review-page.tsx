"use client";

import {
  Check,
  Download,
  FileDown,
  Filter,
  Mail,
  MessageSquare,
  Search,
  Star,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { OrganizerApplicant, OrganizerApplicantStatus, organizerApplicants, organizerEvent } from "@/lib/portal-data";
import { ApplicantBadge, applicantStatus, Avatar, cx, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type ReviewTab = "all" | OrganizerApplicantStatus;
type DecisionAction = "accepted" | "waitlist" | "rejected" | "review";

function statusMatches(status: OrganizerApplicantStatus, tab: ReviewTab) {
  return tab === "all" || status === tab;
}

function ratingStars(rating: number) {
  return Array.from({ length: 5 }, (_, index) => index < rating);
}

function ApplicantRow({
  applicant,
  selected,
  checked,
  onOpen,
  onCheck,
  status,
}: {
  applicant: OrganizerApplicant;
  selected: boolean;
  checked: boolean;
  onOpen: () => void;
  onCheck: () => void;
  status: OrganizerApplicantStatus;
}) {
  return (
    <button
      className={cx(
        "grid w-full grid-cols-[34px_minmax(220px,2fr)_minmax(150px,1fr)_110px_110px_minmax(180px,1.4fr)] items-center gap-3 border-t px-4 py-3 text-left transition hover:bg-[#f8faf9] max-[1040px]:grid-cols-[34px_1fr] max-[1040px]:items-start",
        selected ? "border-[#cbd6d2] bg-[#fbfdfc]" : "border-[#eef1f0] bg-white",
      )}
      onClick={onOpen}
    >
      <span
        className={cx(
          "inline-flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border",
          checked ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#c4ccca] bg-white",
        )}
        onClick={(event) => {
          event.stopPropagation();
          onCheck();
        }}
      >
        {checked ? <Check size={12} /> : null}
      </span>
      <span className="flex min-w-0 items-center gap-3">
        <Avatar name={applicant.name} size={38} />
        <span className="min-w-0">
          <span className="block truncate text-[13.5px] font-black text-[#16201d]">{applicant.name}</span>
          <span className="block truncate text-[11.5px] text-[#7c8584]">
            LG {applicant.localGroup} - {applicant.country}
          </span>
        </span>
      </span>
      <span className="min-w-0 text-[12.5px] font-bold text-[#2c3633] max-[1040px]:col-start-2">
        {applicant.memberType}
        <span className="block text-[11.5px] font-semibold text-[#7c8584]">{applicant.submitted}</span>
      </span>
      <span className="max-[1040px]:col-start-2">
        <ApplicantBadge status={status} />
      </span>
      <span className="flex items-center gap-1 text-[12.5px] font-black text-[#15201c] max-[1040px]:col-start-2">
        {applicant.fit}
        <span className="text-[11px] font-bold text-[#7c8584]">fit</span>
      </span>
      <span className="min-w-0 max-[1040px]:col-start-2">
        <span className="block truncate text-[12px] text-[#5f6b68]">{applicant.motivation}</span>
        <span className="mt-1 flex flex-wrap gap-1">
          {applicant.roleTags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-[6px] bg-[#f3f7f5] px-2 py-0.5 text-[10.5px] font-bold text-[#2c4a3e]">
              {tag}
            </span>
          ))}
        </span>
      </span>
    </button>
  );
}

function ApplicantDetail({
  applicant,
  status,
  notes,
  onNotes,
  onDecision,
  onMessage,
}: {
  applicant: OrganizerApplicant;
  status: OrganizerApplicantStatus;
  notes: string;
  onNotes: (value: string) => void;
  onDecision: (status: DecisionAction) => void;
  onMessage: () => void;
}) {
  return (
    <aside className="sticky top-[86px] max-h-[calc(100vh-108px)] overflow-auto rounded-[11px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)] max-[1180px]:static max-[1180px]:max-h-none">
      <div className="border-b border-[#eef1f0] p-5">
        <div className="flex items-start gap-4">
          <Avatar name={applicant.name} size={56} />
          <div className="min-w-0 flex-1">
            <h2 className="m-0 text-[19px] font-black leading-tight text-[#15201c]">{applicant.name}</h2>
            <div className="mt-1 text-[12.5px] font-bold text-[#6c7674]">
              LG {applicant.localGroup} - {applicant.city}, {applicant.country}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <ApplicantBadge status={status} />
              <Pill tone={applicant.memberType.includes("Board") ? "orange" : applicant.memberType.includes("Newcomer") ? "blue" : "green"}>{applicant.memberType}</Pill>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-[8px] bg-[#f7faf9] p-3">
            <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">Fit</div>
            <div className="mt-1 text-[20px] font-black text-[#15201c]">{applicant.fit}</div>
          </div>
          <div className="rounded-[8px] bg-[#f7faf9] p-3">
            <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">Attended</div>
            <div className="mt-1 text-[20px] font-black text-[#15201c]">{applicant.attended}</div>
          </div>
          <div className="rounded-[8px] bg-[#f7faf9] p-3">
            <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">Organised</div>
            <div className="mt-1 text-[20px] font-black text-[#15201c]">{applicant.organized}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <section>
          <h3 className="m-0 text-[13px] font-black uppercase tracking-[.06em] text-[#7c8584]">Motivation</h3>
          <p className="m-0 mt-2 text-[13px] leading-6 text-[#4f5b58]">{applicant.motivation}</p>
        </section>
        <section>
          <h3 className="m-0 text-[13px] font-black uppercase tracking-[.06em] text-[#7c8584]">Experience</h3>
          <p className="m-0 mt-2 text-[13px] leading-6 text-[#4f5b58]">{applicant.experience}</p>
        </section>
        {(applicant.dietary || applicant.travel) && (
          <section className="rounded-[8px] border border-[#fae6cd] bg-[#fdf2e2] p-3">
            <h3 className="m-0 text-[13px] font-black text-[#a85e08]">Notes from applicant</h3>
            {applicant.dietary ? <p className="m-0 mt-2 text-[12.5px] text-[#6c4b1c]">Dietary: {applicant.dietary}</p> : null}
            {applicant.travel ? <p className="m-0 mt-1 text-[12.5px] text-[#6c4b1c]">Travel: {applicant.travel}</p> : null}
          </section>
        )}
        {applicant.flags?.length ? (
          <section className="flex flex-wrap gap-1.5">
            {applicant.flags.map((flag) => (
              <Pill key={flag} tone={flag.toLowerCase().includes("missing") ? "red" : "orange"}>
                {flag}
              </Pill>
            ))}
          </section>
        ) : null}
        <section>
          <h3 className="m-0 text-[13px] font-black uppercase tracking-[.06em] text-[#7c8584]">Organizer notes</h3>
          <textarea
            className="mt-2 min-h-[96px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] leading-6 outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]"
            value={notes}
            onChange={(event) => onNotes(event.target.value)}
            placeholder="Add internal notes for the organiser team..."
          />
          <div className="mt-2 flex items-center gap-1">
            {ratingStars(applicant.rating).map((filled, index) => (
              <Star key={index} size={15} fill={filled ? "#f78f1e" : "none"} color={filled ? "#f78f1e" : "#c4ccca"} />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-2">
          <button className="cta-button" onClick={() => onDecision("accepted")}>
            Accept
          </button>
          <button className="cta-button secondary" onClick={() => onDecision("waitlist")}>
            Waitlist
          </button>
          <button className="cta-button secondary" onClick={() => onDecision("review")}>
            Review
          </button>
          <button className="cta-button secondary !text-[#9a3b3d]" onClick={() => onDecision("rejected")}>
            Reject
          </button>
          <button className="back-button col-span-2 !justify-center" onClick={onMessage}>
            <MessageSquare size={15} />
            Message applicant
          </button>
        </section>
      </div>
    </aside>
  );
}

export function OrganizerReviewPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<ReviewTab>("all");
  const [sort, setSort] = useState("newest");
  const [localGroup, setLocalGroup] = useState("all");
  const [region, setRegion] = useState("all");
  const [statusMap, setStatusMap] = useState<Record<string, OrganizerApplicantStatus>>(
    Object.fromEntries(organizerApplicants.map((applicant) => [applicant.id, applicant.status])),
  );
  const [selectedId, setSelectedId] = useState(organizerApplicants[0].id);
  const [checked, setChecked] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>(Object.fromEntries(organizerApplicants.map((applicant) => [applicant.id, applicant.notes])));
  const [confirm, setConfirm] = useState<null | { id: string; status: DecisionAction }>(null);
  const [messageIds, setMessageIds] = useState<string[] | null>(null);
  const [toast, setToast] = useState("");

  const selected = organizerApplicants.find((applicant) => applicant.id === selectedId) ?? organizerApplicants[0];
  const selectedStatus = statusMap[selected.id] ?? selected.status;

  const options = useMemo(() => {
    const uniq = (items: string[]) => Array.from(new Set(items)).sort();
    return {
      localGroups: uniq(organizerApplicants.map((applicant) => applicant.localGroup)),
      regions: uniq(organizerApplicants.map((applicant) => applicant.region)),
    };
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = organizerApplicants.filter((applicant) => {
      const status = statusMap[applicant.id] ?? applicant.status;
      if (!statusMatches(status, tab)) return false;
      if (localGroup !== "all" && applicant.localGroup !== localGroup) return false;
      if (region !== "all" && applicant.region !== region) return false;
      if (needle) {
        const haystack = [
          applicant.name,
          applicant.localGroup,
          applicant.country,
          applicant.region,
          applicant.memberType,
          applicant.motivation,
          applicant.experience,
          ...applicant.roleTags,
          ...applicant.interests,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "lg") return a.localGroup.localeCompare(b.localGroup) || a.name.localeCompare(b.name);
      if (sort === "fit") return b.fit - a.fit;
      if (sort === "status") return (statusMap[a.id] ?? a.status).localeCompare(statusMap[b.id] ?? b.status);
      return b.fit - a.fit;
    });
  }, [localGroup, query, region, sort, statusMap, tab]);

  const counts = {
    all: organizerApplicants.length,
    submitted: organizerApplicants.filter((applicant) => (statusMap[applicant.id] ?? applicant.status) === "submitted").length,
    review: organizerApplicants.filter((applicant) => (statusMap[applicant.id] ?? applicant.status) === "review").length,
    accepted: organizerApplicants.filter((applicant) => (statusMap[applicant.id] ?? applicant.status) === "accepted").length,
    waitlist: organizerApplicants.filter((applicant) => (statusMap[applicant.id] ?? applicant.status) === "waitlist").length,
    rejected: organizerApplicants.filter((applicant) => (statusMap[applicant.id] ?? applicant.status) === "rejected").length,
    withdrawn: organizerApplicants.filter((applicant) => (statusMap[applicant.id] ?? applicant.status) === "withdrawn").length,
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const applyDecision = (id: string, next: DecisionAction) => {
    setStatusMap((current) => ({ ...current, [id]: next }));
    setConfirm(null);
    showToast(`${organizerApplicants.find((applicant) => applicant.id === id)?.name ?? "Applicant"} moved to ${applicantStatus[next].label}`);
  };

  const visibleIds = filtered.map((applicant) => applicant.id);
  const allVisibleChecked = visibleIds.length > 0 && visibleIds.every((id) => checked.includes(id));

  return (
    <PortalChrome active="events">
      <section className="mb-5 rounded-[11px] border border-[#dbe4e1] bg-white p-5 shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <div className="eyebrow">Organizer workspace</div>
            <h1 className="m-0 mt-1 text-[24px] font-black leading-tight tracking-[-.02em] text-[#15201c]">{organizerEvent.title}</h1>
            <p className="m-0 mt-2 max-w-[680px] text-[13px] leading-6 text-[#6c7674]">{organizerEvent.summary}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] font-bold text-[#586360]">
              <span>{organizerEvent.department}</span>
              <span>{organizerEvent.organizer}</span>
              <span>{organizerEvent.date}</span>
              <span>{organizerEvent.location}</span>
              <span>Deadline {organizerEvent.deadline}</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 max-[720px]:grid-cols-2">
            <div className="rounded-[8px] bg-[#f7faf9] p-3 text-center">
              <div className="text-[20px] font-black text-[#15201c]">{organizerEvent.capacity}</div>
              <div className="text-[10.5px] font-black uppercase tracking-[.05em] text-[#8a938f]">Capacity</div>
            </div>
            <div className="rounded-[8px] bg-[#e8f3ee] p-3 text-center">
              <div className="text-[20px] font-black text-[#1c6647]">{counts.accepted}</div>
              <div className="text-[10.5px] font-black uppercase tracking-[.05em] text-[#1c6647]">Accepted</div>
            </div>
            <div className="rounded-[8px] bg-[#fbf4ea] p-3 text-center">
              <div className="text-[20px] font-black text-[#8a6a3a]">{counts.waitlist}</div>
              <div className="text-[10.5px] font-black uppercase tracking-[.05em] text-[#8a6a3a]">Waitlist</div>
            </div>
            <div className="rounded-[8px] bg-[#e9eef6] p-3 text-center">
              <div className="text-[20px] font-black text-[#234e8a]">{counts.submitted + counts.review}</div>
              <div className="text-[10.5px] font-black uppercase tracking-[.05em] text-[#234e8a]">To review</div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-5 max-[1180px]:grid-cols-1">
        <main className="min-w-0">
          <div className="toolbar">
            <div className="search-wrap">
              <Search size={16} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
              <input className="event-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search applicants by name, LG, country, role or skill..." />
              {query ? (
                <button className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#e6eae9] text-[#5f6b68]" onClick={() => setQuery("")}>
                  <X size={13} />
                </button>
              ) : null}
            </div>
            <select className="event-select !min-w-[140px] !pl-3" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="newest">Sort: Newest</option>
              <option value="fit">Sort: Fit score</option>
              <option value="name">Sort: Name</option>
              <option value="lg">Sort: Local Group</option>
              <option value="status">Sort: Status</option>
            </select>
            <select className="event-select !min-w-[140px] !pl-3" value={localGroup} onChange={(event) => setLocalGroup(event.target.value)}>
              <option value="all">All LGs</option>
              {options.localGroups.map((item) => (
                <option key={item} value={item}>
                  LG {item}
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
          </div>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {([
              ["all", "All", counts.all],
              ["submitted", "Submitted", counts.submitted],
              ["review", "Under review", counts.review],
              ["accepted", "Accepted", counts.accepted],
              ["waitlist", "Waiting list", counts.waitlist],
              ["rejected", "Rejected", counts.rejected],
              ["withdrawn", "Withdrawn", counts.withdrawn],
            ] as Array<[ReviewTab, string, number]>).map(([key, label, count]) => (
              <button key={key} className={cx("rounded-[8px] border px-3 py-2 text-[12px] font-black", tab === key ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#e0e5e3] bg-white text-[#5f6b68]")} onClick={() => setTab(key)}>
                {label} <span className={cx("ml-1 rounded-full px-1.5 py-0.5 text-[10px]", tab === key ? "bg-white/20" : "bg-[#f1f4f3]")}>{count}</span>
              </button>
            ))}
          </div>

          {checked.length ? (
            <div className="mb-3 flex flex-wrap items-center gap-2 rounded-[8px] border border-[#d3e0f0] bg-[#e9eef6] p-3">
              <span className="text-[12.5px] font-black text-[#234e8a]">{checked.length} selected</span>
              <button className="back-button !py-2" onClick={() => setMessageIds(checked)}>
                <Mail size={14} />
                Message selected
              </button>
              <button className="back-button !py-2" onClick={() => checked.forEach((id) => applyDecision(id, "review"))}>
                <Filter size={14} />
                Move to review
              </button>
              <button className="back-button !py-2" onClick={() => showToast("Selected applicants exported")}>
                <FileDown size={14} />
                Export selected
              </button>
            </div>
          ) : null}

          <section className="overflow-hidden rounded-[11px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.03)]">
            <div className="grid grid-cols-[34px_minmax(220px,2fr)_minmax(150px,1fr)_110px_110px_minmax(180px,1.4fr)] gap-3 bg-[#f7f9f8] px-4 py-3 text-[11px] font-black uppercase tracking-[.05em] text-[#8a938f] max-[1040px]:hidden">
              <button
                className={cx("inline-flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border", allVisibleChecked ? "border-[#205e44] bg-[#205e44] text-white" : "border-[#c4ccca] bg-white")}
                onClick={() => setChecked(allVisibleChecked ? [] : visibleIds)}
              >
                {allVisibleChecked ? <Check size={12} /> : null}
              </button>
              <span>Applicant</span>
              <span>Member</span>
              <span>Status</span>
              <span>Fit</span>
              <span>Motivation preview</span>
            </div>
            {filtered.length ? (
              filtered.map((applicant) => (
                <ApplicantRow
                  key={applicant.id}
                  applicant={applicant}
                  status={statusMap[applicant.id] ?? applicant.status}
                  selected={selectedId === applicant.id}
                  checked={checked.includes(applicant.id)}
                  onOpen={() => setSelectedId(applicant.id)}
                  onCheck={() => setChecked((current) => (current.includes(applicant.id) ? current.filter((id) => id !== applicant.id) : [...current, applicant.id]))}
                />
              ))
            ) : (
              <div className="empty-state !m-4">
                <Users className="mx-auto mb-3 text-[#9aa3a1]" size={34} />
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">No applicants found</h2>
                <p className="mx-auto mt-2 max-w-[420px] text-[13px] leading-6 text-[#7c8584]">Try another search, status tab, or filter combination.</p>
              </div>
            )}
          </section>
        </main>

        <ApplicantDetail
          applicant={selected}
          status={selectedStatus}
          notes={notes[selected.id] ?? ""}
          onNotes={(value) => setNotes((current) => ({ ...current, [selected.id]: value }))}
          onDecision={(next) => setConfirm({ id: selected.id, status: next })}
          onMessage={() => setMessageIds([selected.id])}
        />
      </div>

      <div className="fixed bottom-5 right-5 z-30 flex gap-2">
        <button className="back-button bg-white shadow-lg" onClick={() => showToast("Full applicant list exported")}>
          <Download size={15} />
          Export
        </button>
        <button className="cta-button shadow-lg" onClick={() => setMessageIds(organizerApplicants.map((applicant) => applicant.id))}>
          <Mail size={15} />
          Message all
        </button>
      </div>

      {confirm ? (
        <>
          <button className="overlay" aria-label="Close confirmation" onClick={() => setConfirm(null)} />
          <div className="fixed left-1/2 top-1/2 z-[90] w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-[11px] border border-[#e4e8e7] bg-white p-5 shadow-2xl">
            <h2 className="m-0 text-[18px] font-black text-[#15201c]">Confirm decision</h2>
            <p className="mt-2 text-[13px] leading-6 text-[#6c7674]">
              Move {organizerApplicants.find((applicant) => applicant.id === confirm.id)?.name} to{" "}
              <strong className="text-[#16201d]">{applicantStatus[confirm.status].label}</strong>?
            </p>
            {confirm.status === "accepted" && counts.accepted >= organizerEvent.capacity ? (
              <div className="mt-3 rounded-[8px] border border-[#fae6cd] bg-[#fdf2e2] p-3 text-[12.5px] font-bold text-[#a85e08]">
                Capacity is already full. This prototype still allows the decision so you can inspect the state.
              </div>
            ) : null}
            <div className="mt-4 flex gap-2">
              <button className="cta-button secondary flex-1" onClick={() => setConfirm(null)}>
                Cancel
              </button>
              <button className="cta-button flex-1" onClick={() => applyDecision(confirm.id, confirm.status)}>
                Confirm
              </button>
            </div>
          </div>
        </>
      ) : null}

      {messageIds ? (
        <>
          <button className="overlay" aria-label="Close message composer" onClick={() => setMessageIds(null)} />
          <aside className="side-panel">
            <div className="bg-[#205e44] px-5 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black">Message applicant{messageIds.length > 1 ? "s" : ""}</h2>
                  <p className="mt-1 text-[12.5px] text-white/80">{messageIds.length} recipient{messageIds.length === 1 ? "" : "s"}</p>
                </div>
                <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={() => setMessageIds(null)}>
                  <X size={17} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <textarea className="min-h-[160px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] outline-none focus:border-[#205e44] focus:bg-white" defaultValue="Hi! Thanks for applying. We wanted to follow up on your application..." />
              <button
                className="cta-button mt-3 w-full"
                onClick={() => {
                  setMessageIds(null);
                  showToast("Mock message sent");
                }}
              >
                <MessageSquare size={15} />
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
