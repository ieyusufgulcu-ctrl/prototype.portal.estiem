"use client";

import {
  Bookmark,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  Heart,
  Info,
  MapPin,
  MessageCircle,
  Search,
  Share2,
  Ticket,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { eventParticipants, initials } from "@/lib/portal-data";
import { PortalChrome } from "./portal-chrome";

type DetailTab = "overview" | "program" | "participants" | "practical";
type ParticipantFilter = "all" | "Organiser" | "Registered" | "Waiting" | "Application withdrawn" | "Cancelled";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function ParticipantStatus({ status }: { status: string }) {
  const tone =
    status === "Organiser"
      ? "bg-[#e8f3ee] text-[#1c6647]"
      : status === "Registered"
        ? "bg-[#edf2f0] text-[#33443f]"
        : status === "Waiting"
          ? "bg-[#fdf2e2] text-[#a85e08]"
          : "bg-[#f3f4f4] text-[#7c8584]";
  return <span className={cx("rounded-full px-2.5 py-1 text-[11px] font-extrabold", tone)}>{status}</span>;
}

function ScheduleModal({ close }: { close: () => void }) {
  const days = ["June 17", "June 18", "June 19", "June 20", "June 21", "June 22"];
  const rows = [
    ["08:00", "Arrival", "Wake Up", "Wake Up", "Wake Up", "Wake Up", "Beauty Sleep"],
    ["10:00", "Turkish 101", "Galata Tower", "Kuzguncuk", "Bosphorus Tour", "Ferry Ride", "Breakfast"],
    ["12:30", "Lunch", "Balik Ekmek", "Altin Gunu Lunch", "Canoeing", "Prince Islands", "Hugs & Tears"],
    ["16:00", "Dinner", "Old Istanbul", "Ziplining", "Tour of Balat", "Message in a Bottle", ""],
    ["20:00", "Night Activity", "Pub Crawl", "Sailor's Night", "International Night", "Gala Dinner", ""],
  ];
  return (
    <>
      <button className="overlay" aria-label="Close schedule" onClick={close} />
      <div className="fixed inset-x-4 top-[8vh] z-[80] mx-auto max-w-5xl overflow-hidden rounded-[14px] border border-[#e4e8e7] bg-white shadow-[0_28px_80px_rgba(16,32,28,.28)]">
        <div className="flex items-center justify-between border-b border-[#eef1f0] p-4">
          <div>
            <h3 className="m-0 text-[16px] font-black text-[#15201c]">Taste of the Bosphorus · Full schedule</h3>
            <p className="mt-1 text-[12px] text-[#7c8584]">Prototype schedule view</p>
          </div>
          <button className="icon-button" onClick={close}>
            <X size={17} />
          </button>
        </div>
        <div className="overflow-auto p-4">
          <table className="w-full min-w-[780px] border-collapse text-center text-[12px]">
            <thead>
              <tr>
                <th className="border border-white bg-[#205e44] p-2 text-white">Time</th>
                {days.map((day) => (
                  <th key={day} className="border border-white bg-[#7cae99] p-2 text-white">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row[0]}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={cx(
                        "border border-white p-3 font-bold",
                        cellIndex === 0 ? "bg-[#205e44] text-white" : index % 2 ? "bg-[#f6d6d1]" : "bg-[#f8e2bd]",
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function EventDetailPage() {
  const [tab, setTab] = useState<DetailTab>("overview");
  const [participantFilter, setParticipantFilter] = useState<ParticipantFilter>("all");
  const [participantQuery, setParticipantQuery] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const participants = useMemo(() => {
    const needle = participantQuery.trim().toLowerCase();
    return eventParticipants.filter((person) => {
      if (participantFilter !== "all" && person.role !== participantFilter) return false;
      if (!needle) return true;
      return `${person.name} ${person.localGroup} ${person.role}`.toLowerCase().includes(needle);
    });
  }, [participantFilter, participantQuery]);

  const copyLink = async () => {
    await navigator.clipboard?.writeText("https://my.estiem.org/event/6925/");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <PortalChrome active="events">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/events" className="inline-flex items-center gap-2 text-[13px] font-extrabold text-[#5f6b68] no-underline hover:text-[#205e44]">
          <ChevronLeft size={16} />
          Back to Events
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className={cx("chip-button", saved && "active")} onClick={() => setSaved((value) => !value)}>
            <Bookmark size={15} />
            {saved ? "Saved" : "Save"}
          </button>
          <button className="chip-button" onClick={copyLink}>
            <Share2 size={15} />
            Share
          </button>
          <button className="chip-button">
            <Calendar size={15} />
            Add to calendar
          </button>
        </div>
      </div>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_390px]">
        <div className="overflow-hidden rounded-[14px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.03)]">
          <div className="relative aspect-[3/2] overflow-hidden bg-[#fdf2e2]">
            <img src="/event-images/taste-of-bosphorus.png" alt="Taste of the Bosphorus event header" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </div>

        <aside className="rounded-[14px] border border-[#e4e8e7] bg-white p-5 shadow-[0_1px_2px_rgba(16,32,28,.03)] lg:sticky lg:top-[88px] lg:self-start">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[7px] bg-[#fdf2e2] px-2.5 py-1 text-[11px] font-black uppercase tracking-[.04em] text-[#a85e08]">
              Cultural development
            </span>
            <span className="rounded-[7px] border border-[#e0e5e3] px-2.5 py-1 text-[11px] font-extrabold text-[#5f6b68]">
              Activity Week
            </span>
          </div>
          <h1 className="mt-4 text-[32px] font-black leading-[1.04] tracking-[-.04em] text-[#15201c]">
            Taste of the Bosphorus
          </h1>
          <div className="mt-4 space-y-3 text-[13.5px] font-bold text-[#2c3633]">
            <div className="flex items-center gap-2">
              <MapPin size={17} color="#205e44" />
              Istanbul
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={17} color="#205e44" />
              Wed 17 - Mon 22 June 2026
            </div>
            <div className="flex items-center gap-2">
              <Users size={17} color="#205e44" />
              15 registered · 5 waiting
            </div>
          </div>

          <div className="mt-5 grid gap-2 rounded-[10px] border border-[#eef1f0] bg-[#f8faf9] p-4">
            <div className="flex items-center justify-between gap-3 text-[12.5px]">
              <span className="text-[#586360]">Application period</span>
              <strong>10 Mar - 27 Apr 2026</strong>
            </div>
            <div className="flex items-center justify-between gap-3 text-[12.5px]">
              <span className="text-[#586360]">Cancellation deadline</span>
              <strong>8 May 2026</strong>
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Participation fee</div>
              <div className="mt-1 text-[38px] font-black leading-none tracking-[-.04em] text-[#15201c]">125€</div>
            </div>
            <span className="rounded-full border border-[#e0e5e3] bg-[#f1f4f3] px-3 py-1.5 text-[12px] font-extrabold text-[#5f6b68]">
              Application closed
            </span>
          </div>

          <button className="cta-button secondary mt-5 w-full gap-2 p-3">
            <FileText size={16} />
            View application form
          </button>
          <div className="mt-3 text-center text-[11.5px] text-[#9aa3a1]">
            Applications closed on 27 Apr 2026
          </div>
        </aside>
      </section>

      <div className="my-5 rounded-[11px] border border-[#e4e8e7] bg-white p-1.5 shadow-[0_1px_2px_rgba(16,32,28,.03)]">
        <div className="flex gap-1 overflow-x-auto">
          {([
            ["overview", "Overview", <Info key="overview" size={15} />],
            ["program", "Program", <Calendar key="program" size={15} />],
            ["participants", "Participants", <Users key="participants" size={15} />],
            ["practical", "Practical Info", <Ticket key="practical" size={15} />],
          ] as Array<[DetailTab, string, React.ReactNode]>).map(([value, label, icon]) => (
            <button key={value} className={cx("tool-button", tab === value && "active")} onClick={() => setTab(value)}>
              {icon}
              {label}
              {value === "participants" ? <span className="rounded-full bg-[#eef1f0] px-2 text-[10px]">20</span> : null}
            </button>
          ))}
        </div>
      </div>

      {tab === "overview" ? (
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <article className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
            <div className="rounded-[10px] border border-[#fae6cd] bg-[#fff8ee] p-4 text-[13.5px] font-extrabold italic leading-6 text-[#2c3633]">
              Please fill out <a className="text-[#205e44]" href="#">this form</a> and apply on the portal for your application to be considered.
            </div>
            <div className="mt-7 space-y-6 text-[15px] leading-8 text-[#2c3633]">
              <p>
                Istanbul, where two continents meet in one cuisine: <strong>Taste of the Bosphorus Activity Week!</strong>
              </p>
              <p>
                Between June 17th to 22nd, we will dive into the historic streets of Istanbul, mesmerizing views of
                Bosphorus, appetising cuisine of Turkey and the crazy and vibrant night life of Istanbul.
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  ["A Culinary Journey", "Traditional Altin Gunu lunch, Bread&Fish, and Masterchef: Meze Contest."],
                  ["Sailing between continents", "Canoeing, Bosphorus tour, and the legendary Boat Party."],
                  ["Chaotic Istanbul Streets", "Historical Peninsula, Beyoglu, Kadikoy, Prince Islands and Balat."],
                  ["Hugs & Tears", "Gala dinner, Turkish breakfast and a final round of new friendships."],
                ].map(([title, body]) => (
                  <div key={title} className="rounded-[10px] border border-[#eef1f0] bg-[#f8faf9] p-4">
                    <h3 className="m-0 text-[14px] font-black text-[#15201c]">{title}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-[#586360]">{body}</p>
                  </div>
                ))}
              </div>
              <p className="italic">
                Pack your appetite and your party spirit, because LG Istanbul-ITU is ready to serve and waiting for you.
              </p>
            </div>
          </article>
          <aside className="space-y-4">
            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <h3 className="m-0 text-[15px] font-black text-[#15201c]">What is an Activity Week?</h3>
              <p className="mt-2 text-[13px] leading-6 text-[#586360]">
                Activity Week focuses on a specific cultural theme such as art, food, sport, history or leisure
                activities; offering ESTIEMers unique experiences while ensuring their intercultural development.
              </p>
            </div>
            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <h3 className="m-0 text-[15px] font-black text-[#15201c]">Organiser</h3>
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#205e44] text-[11px] font-black text-white">IT</span>
                <div>
                  <div className="text-[13px] font-black text-[#16201d]">LG Istanbul-ITU</div>
                  <div className="text-[12px] text-[#7c8584]">Activity Week team</div>
                </div>
              </div>
            </div>
          </aside>
        </section>
      ) : null}

      {tab === "program" ? (
        <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="m-0 text-[20px] font-black text-[#15201c]">Program preview</h2>
              <p className="mt-1 text-[13px] text-[#6c7674]">A compact version of the week schedule.</p>
            </div>
            <div className="flex gap-2">
              <button className="cta-button gap-2" onClick={() => setScheduleOpen(true)}>
                <ExternalLink size={15} />
                Open full schedule
              </button>
              <button className="cta-button secondary gap-2">
                <Download size={15} />
                Download
              </button>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              ["Day 1", "Arrival, Turkish 101 and G2K at Abbasaga"],
              ["Day 2", "Galata Tower, Beyoglu streets and Pub Crawl"],
              ["Day 3", "Kuzguncuk, Ziplining and Sailor's Night"],
              ["Day 4", "Bosphorus Tour, canoeing and Meze Contest"],
              ["Day 5", "Prince Islands, Ferry Ride and Gala Dinner"],
              ["Day 6", "Turkish Breakfast and Hugs & Tears"],
            ].map(([day, body], index) => (
              <div key={day} className="rounded-[10px] border border-[#e4e8e7] p-4" style={{ backgroundColor: index % 2 ? "#fff8ee" : "#f8faf9" }}>
                <div className="text-[12px] font-black uppercase tracking-[.05em] text-[#205e44]">{day}</div>
                <div className="mt-2 text-[13.5px] font-bold leading-6 text-[#2c3633]">{body}</div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {tab === "participants" ? (
        <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
          <div className="mb-5 text-center text-[15px] font-black text-[#205e44]">
            There are 15 registered participants and 5 on the waiting list (number of places: 15)
          </div>
          <div className="mb-4 flex flex-wrap gap-3">
            <div className="search-wrap min-w-[240px] flex-1">
              <Search size={16} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="event-search"
                value={participantQuery}
                onChange={(event) => setParticipantQuery(event.target.value)}
                placeholder="Search for ESTIEMers or Local Groups..."
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "Organiser", "Registered", "Waiting", "Application withdrawn", "Cancelled"] as ParticipantFilter[]).map((item) => (
                <button key={item} className={cx("chip-button", participantFilter === item && "active")} onClick={() => setParticipantFilter(item)}>
                  {item === "all" ? "Show all" : item}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-x-12 gap-y-4 md:grid-cols-2">
            {participants.map((person) => (
              <div key={person.name} className="flex items-center gap-4 rounded-[10px] p-2 hover:bg-[#f8faf9]">
                <span className="inline-flex h-20 w-20 flex-none items-center justify-center rounded-[8px] bg-[#205e44] text-[17px] font-black text-white">
                  {initials(person.name)}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[18px] font-black text-[#205e44]">{person.name}</div>
                  <div className="mt-1"><ParticipantStatus status={person.role} /></div>
                  <div className="mt-2 flex items-center gap-2 text-[13.5px] font-bold text-[#2c3633]">
                    <Users size={16} color="#205e44" />
                    {person.localGroup}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {tab === "practical" ? (
        <section className="grid gap-4 lg:grid-cols-3">
          {[
            ["Location", "Istanbul", <MapPin key="loc" size={18} color="#205e44" />],
            ["Dates", "17-22 June 2026", <Calendar key="dates" size={18} color="#205e44" />],
            ["Fee", "125€", <Ticket key="fee" size={18} color="#205e44" />],
            ["Application form", "External Google Form", <FileText key="form" size={18} color="#205e44" />],
            ["Contact", "LG Istanbul-ITU organisers", <MessageCircle key="contact" size={18} color="#205e44" />],
            ["Format", "In person Activity Week", <Globe2 key="format" size={18} color="#205e44" />],
          ].map(([title, body, icon]) => (
            <div key={String(title)} className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              {icon}
              <div className="mt-3 text-[13px] font-black uppercase tracking-[.04em] text-[#9aa3a1]">{title}</div>
              <div className="mt-1 text-[15px] font-black text-[#15201c]">{body}</div>
            </div>
          ))}
        </section>
      ) : null}

      {copied ? (
        <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-[#15201c] px-4 py-2 text-[12.5px] font-extrabold text-white shadow-xl">
          Copied event link
        </div>
      ) : null}
      {scheduleOpen ? <ScheduleModal close={() => setScheduleOpen(false)} /> : null}
    </PortalChrome>
  );
}
