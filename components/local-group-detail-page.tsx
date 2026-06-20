"use client";

import {
  Building2,
  Calendar,
  ChevronRight,
  Copy,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  Send,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ankBilBoard,
  ankBilLeaders,
  ankBilMembers,
  findLocalGroup,
  initials,
  recentLocalEvents,
} from "@/lib/portal-data";
import { PortalChrome } from "./portal-chrome";

type RoleFilter = "all" | "board" | "leaders";

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function PersonCard({ name, role, tone = "green" }: { name: string; role: string; tone?: "green" | "blue" }) {
  const accent = tone === "green" ? "#205e44" : "#1f6a8c";
  return (
    <div className="flex items-center gap-3 rounded-[10px] border border-[#e4e8e7] bg-white p-3 shadow-[0_1px_2px_rgba(16,32,28,.03)]">
      <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full text-[12px] font-black text-white" style={{ backgroundColor: accent }}>
        {initials(name)}
      </span>
      <div className="min-w-0">
        <div className="truncate text-[13.5px] font-extrabold text-[#16201d]">{name}</div>
        <div className="truncate text-[12px] text-[#6c7674]">{role}</div>
        <span className="mt-1 inline-flex rounded-full bg-[#e8f3ee] px-2 py-0.5 text-[10.5px] font-extrabold text-[#1c6647]">
          {tone === "green" ? "Board" : "Leader"}
        </span>
      </div>
    </div>
  );
}

function ContactPanel({ close }: { close: () => void }) {
  return (
    <>
      <button className="overlay" aria-label="Close contact panel" onClick={close} />
      <aside className="side-panel">
        <div className="bg-[#205e44] px-5 py-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="m-0 text-[18px] font-black">Contact Ankara-Bilkent</h2>
              <p className="mt-1 text-[12.5px] leading-5 text-white/80">Send a question to the Local Responsible.</p>
            </div>
            <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={close}>
              <X size={17} />
            </button>
          </div>
        </div>
        <div className="space-y-4 p-5">
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="text-[13.5px] font-extrabold text-[#16201d]">Cagan Bozkurt</div>
            <div className="text-[12px] text-[#7c8584]">Local Responsible · LG Ankara-Bilkent</div>
            <div className="mt-2 font-mono text-[12px] text-[#205e44]">lr.Ankara-Bilkent@estiem.org</div>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
              Topic
            </span>
            <select className="event-select w-full">
              <option>Exchange request</option>
              <option>General question</option>
              <option>Partnership / project</option>
              <option>Visiting Ankara</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#8a938f]">
              Message
            </span>
            <textarea
              className="min-h-[150px] w-full resize-y rounded-[8px] border border-[#e0e5e3] bg-white p-3 text-[13px] leading-6 text-[#16201d] outline-none focus:border-[#205e44] focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]"
              defaultValue="Hi Cagan, I'd love to visit Ankara-Bilkent for an exchange this spring..."
            />
          </label>
          <button className="cta-button w-full gap-2 p-3">
            <Send size={15} />
            Send message
          </button>
        </div>
      </aside>
    </>
  );
}

export function LocalGroupDetailPage({ slug = "ankara-bilkent" }: { slug?: string }) {
  const group = findLocalGroup(slug);
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [memberQuery, setMemberQuery] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const members = useMemo(() => {
    const needle = memberQuery.trim().toLowerCase();
    return ankBilMembers.filter((member) => {
      if (!needle) return true;
      return `${member.name} ${member.role} ${member.status}`.toLowerCase().includes(needle);
    });
  }, [memberQuery]);

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(group.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <PortalChrome active="localgroups" mainClassName="!max-w-none !p-0">
      <section className="relative overflow-hidden bg-[#205e44]">
        <div className="mx-auto max-w-[1340px] px-6 py-6">
          <div className="mb-12 flex items-center gap-2 text-[12.5px] text-white/80">
            <Link href="/localgroups" className="font-bold text-white/80 no-underline hover:text-white">
              Local Groups
            </Link>
            <ChevronRight size={14} />
            <span className="font-extrabold text-white">{group.name}</span>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[14px] border border-white/15 p-7 text-white shadow-[0_20px_60px_rgba(9,24,18,.22)]" style={{ background: group.cover }}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_16%,rgba(255,255,255,.22),transparent_28%),linear-gradient(90deg,rgba(10,22,18,.62),rgba(10,22,18,.18))]" />
            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex rounded-full bg-white/18 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.08em] backdrop-blur">
                {group.region}
              </span>
              <h1 className="mt-4 text-[clamp(32px,5vw,54px)] font-black leading-none tracking-[-.04em]">
                Local Group {group.name}
              </h1>
              <div className="mt-3 flex flex-wrap gap-4 text-[13.5px] font-bold text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} />
                  Ankara, Turkey
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users size={15} />
                  {group.memberCount} active members
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={15} />
                  ESTIEM member since {group.founded ?? "1999"}
                </span>
              </div>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/90">
                LG Ankara-Bilkent brings together industrial engineering students around a culture of curiosity,
                hospitality, and getting things done.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1340px] px-6 py-6">
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {[
            ["Membership", group.status],
            ["Local Responsible", group.localResponsible],
            ["Region", group.region],
            ["Founded", group.founded ?? "1999"],
            ["Members", String(group.memberCount)],
            ["Exchange", group.exchangeOpen ? "Open" : "Closed"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[10px] border border-[#e4e8e7] bg-white p-3">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">{label}</div>
              <div className="mt-1 truncate text-[13.5px] font-black text-[#16201d]">{value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="space-y-5">
            <section id="about" className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="eyebrow">About</div>
                  <h2 className="mt-1 text-[20px] font-black tracking-[-.02em] text-[#15201c]">About LG Ankara-Bilkent</h2>
                </div>
                <Link href={`/localgroups/${group.slug}/admin`} className="ghost-button border border-[#e0e5e3] px-3 py-2 text-[12px] font-extrabold text-[#205e44] no-underline">
                  Edit public info
                </Link>
              </div>
              <p className="mt-4 text-[14.5px] leading-7 text-[#3f4744]">
                Based in Ankara, we are known for warm local events, strong regional connections, and a practical,
                ambitious approach to ESTIEM projects. We host trainings, company visits, exchange nights and
                cultural gatherings around campus life.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Warm hosts", "Campus culture", "Regional events", "Company visits", "Ankara nights"].map((tag, index) => (
                  <span key={tag} className="inline-flex items-center gap-2 rounded-full border border-[#e4ece8] bg-[#f3f7f5] px-3 py-1.5 text-[12.5px] font-bold text-[#2c4a3e]">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: ["#205e44", "#3491bd", "#761214", "#f78f1e", "#0c2b5e"][index] }} />
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <section id="people" className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="eyebrow">People</div>
                  <h2 className="mt-1 text-[20px] font-black tracking-[-.02em] text-[#15201c]">Team and leaders</h2>
                  <p className="mt-1 text-[13px] text-[#6c7674]">Board officers and project & event leaders.</p>
                </div>
                <div className="segmented">
                  {(["all", "board", "leaders"] as RoleFilter[]).map((item) => (
                    <button key={item} className={cx("tool-button capitalize", roleFilter === item && "active")} onClick={() => setRoleFilter(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              {(roleFilter === "all" || roleFilter === "board") ? (
                <div className="mb-5">
                  <span className="text-[11px] font-extrabold uppercase tracking-[.06em] text-[#205e44]">Board</span>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {ankBilBoard.map((person) => (
                      <PersonCard key={person.name} name={person.name} role={person.role} />
                    ))}
                  </div>
                </div>
              ) : null}
              {(roleFilter === "all" || roleFilter === "leaders") ? (
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[.06em] text-[#1f6a8c]">Leaders</span>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {ankBilLeaders.map((person) => (
                      <PersonCard key={person.name} name={person.name} role={person.role} tone="blue" />
                    ))}
                  </div>
                </div>
              ) : null}
            </section>

            <section id="events" className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <div className="eyebrow">Events</div>
                  <h2 className="mt-1 text-[20px] font-black tracking-[-.02em] text-[#15201c]">Recent events</h2>
                  <p className="mt-1 text-[13px] text-[#6c7674]">The last 5 events hosted by the Local Group.</p>
                </div>
                <Link href="/events" className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#205e44] no-underline">
                  All events
                  <ChevronRight size={15} />
                </Link>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {recentLocalEvents.map((event) => (
                  <div key={event.title} className="rounded-[10px] border border-[#e9edec] p-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 h-3 w-3 rounded-full" style={{ backgroundColor: event.tone }} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[14px] font-black text-[#16201d]">{event.title}</div>
                        <div className="mt-1 text-[12px] text-[#7c8584]">{event.type} · {event.date}</div>
                      </div>
                      <span className="text-[11.5px] font-extrabold text-[#586360]">{event.participants}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="travels" className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
              <div className="eyebrow">Travels</div>
              <h2 className="mt-1 text-[20px] font-black tracking-[-.02em] text-[#15201c]">Travels & exchanges</h2>
              <p className="mt-2 text-[14px] leading-6 text-[#586360]">
                Visit Ankara, stay with our members, and join campus life. Exchange requests are handled by the Local
                Responsible and matched with available hosts.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[10px] border border-[#cfe6db] bg-[#f5fbf8] p-4">
                  <div className="text-[13px] font-black text-[#205e44]">Open for exchange</div>
                  <div className="mt-1 text-[12.5px] text-[#586360]">Spring 2026 · 6 host spots</div>
                </div>
                <div className="rounded-[10px] border border-[#fae6cd] bg-[#fff8ee] p-4">
                  <div className="text-[13px] font-black text-[#a85e08]">Recommended period</div>
                  <div className="mt-1 text-[12.5px] text-[#586360]">March to May, before finals.</div>
                </div>
              </div>
            </section>

            <section id="members" className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="eyebrow">Members</div>
                  <h2 className="mt-1 text-[20px] font-black tracking-[-.02em] text-[#15201c]">LG Members</h2>
                  <p className="mt-1 text-[13px] text-[#6c7674]">Showing <strong className="text-[#16201d]">{members.length}</strong> of 42 members.</p>
                </div>
                <div className="search-wrap max-w-[310px] flex-1">
                  <Search size={15} color="#9aa3a1" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    className="event-search"
                    value={memberQuery}
                    onChange={(event) => setMemberQuery(event.target.value)}
                    placeholder="Search members or roles..."
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {members.map((member) => (
                  <div key={`${member.name}-${member.role}`} className="flex items-center gap-3 rounded-[10px] border border-[#e9edec] p-3">
                    <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#205e44] text-[11px] font-black text-white">
                      {initials(member.name)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13px] font-extrabold text-[#16201d]">{member.name}</div>
                      <div className="truncate text-[11.5px] text-[#7c8584]">{member.role}</div>
                    </div>
                    <span className="rounded-full bg-[#f4f6f5] px-2 py-0.5 text-[10.5px] font-extrabold text-[#5f6b68]">
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-6">
              <div className="eyebrow">Timeline</div>
              <h2 className="mt-1 text-[20px] font-black tracking-[-.02em] text-[#15201c]">Activity timeline</h2>
              <div className="mt-5 space-y-4">
                {[
                  ["1999", "Joined ESTIEM", "LG Ankara-Bilkent became part of the ESTIEM network."],
                  ["2014", "First regional event hosted", "Welcomed Alterra region to Ankara for a coordination weekend."],
                  ["2026", "Board information refreshed", "New board and leader structure added to the portal."],
                  ["Q3 2026", "Ankara Activity Week planned", "A week of trainings, company visits and social program."],
                ].map(([when, title, desc]) => (
                  <div key={title} className="grid grid-cols-[80px_1fr] gap-4">
                    <div className="text-[12px] font-black text-[#205e44]">{when}</div>
                    <div className="border-l border-[#dfe7e4] pl-4">
                      <div className="text-[13.5px] font-black text-[#16201d]">{title}</div>
                      <div className="mt-1 text-[12.5px] leading-5 text-[#6c7674]">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-[86px] lg:self-start">
            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Quick contact</div>
              <div className="mt-3 space-y-3">
                <button onClick={copyEmail} className="flex w-full items-center gap-3 rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3 text-left hover:border-[#205e44]">
                  <Mail size={17} color="#205e44" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-bold text-[#7c8584]">E-mail</span>
                    <span className="block truncate font-mono text-[12px] text-[#16201d]">{group.email}</span>
                  </span>
                  <Copy size={14} color="#9aa3a1" />
                </button>
                {copied ? <div className="text-[11.5px] font-extrabold text-[#205e44]">Copied to clipboard.</div> : null}
                <button className="cta-button w-full gap-2 p-3" onClick={() => setContactOpen(true)}>
                  <MessageCircle size={16} />
                  Contact LR
                </button>
              </div>
            </div>

            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Links</div>
              <div className="mt-3 space-y-1">
                {[
                  ["Visit Website", <Globe2 size={16} key="web" />],
                  ["Show Address", <Building2 size={16} key="address" />],
                  ["E-Mail", <Mail size={16} key="mail" />],
                  ["Instagram", <ExternalLink size={16} key="ig" />],
                ].map(([label, icon]) => (
                  <a key={String(label)} href="#" className="flex items-center gap-3 rounded-[8px] px-2 py-2 text-[13px] font-bold text-[#2c3633] no-underline hover:bg-[#f3f6f5]">
                    <span className="text-[#205e44]">{icon}</span>
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] border border-[#e4e8e7] bg-white p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-[.05em] text-[#9aa3a1]">Address</div>
              <p className="mt-3 text-[12.5px] leading-5 text-[#3f4744]">
                Bilkent University, Faculty of Engineering<br />
                06800 Cankaya, Ankara, Turkey
              </p>
            </div>
          </aside>
        </div>
      </main>

      {contactOpen ? <ContactPanel close={() => setContactOpen(false)} /> : null}
    </PortalChrome>
  );
}
