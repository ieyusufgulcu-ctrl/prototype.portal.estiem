"use client";

import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Pencil,
  Share2,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EstiemMember, estiemMembers } from "@/lib/portal-data";
import { Avatar, cx, DotBadge, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type TabKey = "overview" | "background" | "events" | "roles" | "contact";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "overview", label: "Overview" },
  { key: "background", label: "ESTIEM Background" },
  { key: "events", label: "Events" },
  { key: "roles", label: "Roles" },
  { key: "contact", label: "Contact" },
];

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-3">
      <div className="text-[11px] font-black uppercase tracking-[.06em] text-[#8a938f]">{label}</div>
      <div className="mt-1 text-[17px] font-black text-[#15201c]">{value}</div>
    </div>
  );
}

function RoleCard({ role }: { role: EstiemMember["roles"][number] }) {
  return (
    <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="m-0 text-[14px] font-black text-[#15201c]">{role.title}</h3>
          <p className="m-0 mt-1 text-[12.5px] font-semibold text-[#6c7674]">{role.org}</p>
        </div>
        <Pill tone={role.scope === "Local" ? "green" : role.scope === "Committee" ? "blue" : "orange"}>{role.scope}</Pill>
      </div>
      <div className="mt-3 text-[12px] font-bold text-[#7c8584]">{role.period}</div>
    </div>
  );
}

export function MemberProfilePage({ member }: { member: EstiemMember }) {
  const [tab, setTab] = useState<TabKey>("overview");
  const [messageOpen, setMessageOpen] = useState(false);
  const [toast, setToast] = useState("");

  const suggestions = useMemo(() => {
    const sameLg = estiemMembers.filter((item) => item.id !== member.id && item.localGroup === member.localGroup);
    const sameRegion = estiemMembers.filter((item) => item.id !== member.id && item.region === member.region);
    return (sameLg.length ? sameLg : sameRegion).slice(0, 3);
  }, [member]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  return (
    <PortalChrome active="estiemers" mainClassName="!max-w-none !p-0">
      <section className="border-b border-[#dbe4e1] bg-[linear-gradient(135deg,#205e44_0%,#1c503b_55%,#0c2b5e_100%)] text-white">
        <div className="mx-auto max-w-[1340px] px-[22px] py-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <Link href="/estiemers" className="inline-flex items-center gap-2 text-[12.5px] font-extrabold text-white/85 no-underline hover:text-white">
              <ArrowLeft size={15} />
              Back to ESTIEMers
            </Link>
            {member.id === "marta-kowalska" ? (
              <Link href="/profile/edit" className="inline-flex items-center gap-2 rounded-[8px] border border-white/24 bg-white px-3 py-2 text-[12.5px] font-black text-[#205e44] no-underline">
                <Pencil size={15} />
                Edit profile
              </Link>
            ) : null}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_320px] gap-5 max-[900px]:grid-cols-1">
            <div className="flex min-w-0 items-start gap-5 max-[620px]:flex-col">
              <Avatar name={member.name} size={88} className="ring-4 ring-white/20" />
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <DotBadge status={member.status} />
                  <Pill tone={member.openToContact ? "green" : "neutral"}>{member.openToContact ? "Open to contact" : "Contact by intro"}</Pill>
                </div>
                <h1 className="m-0 text-[30px] font-black leading-tight tracking-[-.02em]">{member.name}</h1>
                <p className="m-0 mt-2 text-[15px] font-bold text-white/86">{member.headline}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[13px] font-semibold text-white/78">
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={15} />
                    LG {member.localGroup}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={15} />
                    {member.city}, {member.country}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={15} />
                    Member since {member.memberSince}
                  </span>
                </div>
              </div>
            </div>
            <div className="rounded-[8px] border border-white/18 bg-white/10 p-4 backdrop-blur">
              <div className="text-[11px] font-black uppercase tracking-[.08em] text-white/70">Quick contact</div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/22 bg-white px-3 py-2.5 text-[12.5px] font-black text-[#205e44] no-underline" href={`mailto:${member.email}`}>
                  <Mail size={15} />
                  Email
                </a>
                <button className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/22 bg-white/10 px-3 py-2.5 text-[12.5px] font-black text-white" onClick={() => setMessageOpen(true)}>
                  <MessageSquare size={15} />
                  Message
                </button>
                <a className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/22 bg-white/10 px-3 py-2.5 text-[12.5px] font-black text-white no-underline" href="#">
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <button className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/22 bg-white/10 px-3 py-2.5 text-[12.5px] font-black text-white" onClick={() => showToast("Profile link copied")}>
                  <Share2 size={15} />
                  Share
                </button>
              </div>
              <div className="mt-3 truncate text-[12px] text-white/72">{member.email}</div>
            </div>
          </div>
        </div>
      </section>

      <nav className="sticky top-[66px] z-30 border-b border-[#e4e8e7] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1340px] gap-1 overflow-auto px-[22px]">
          {TABS.map((item) => (
            <button
              key={item.key}
              className={cx(
                "h-[50px] flex-none border-b-[3px] px-3 text-[13.5px] font-extrabold",
                tab === item.key ? "border-[#205e44] text-[#205e44]" : "border-transparent text-[#6c7674] hover:text-[#16201d]",
              )}
              onClick={() => setTab(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-[1340px] px-[22px] py-6">
        <div className="grid grid-cols-[minmax(0,1fr)_310px] gap-5 max-[980px]:grid-cols-1">
          <div className="min-w-0 space-y-5">
            {tab === "overview" ? (
              <>
                <section className="rounded-[8px] border border-[#e4e8e7] bg-white p-5">
                  <h2 className="m-0 text-[16px] font-black text-[#15201c]">What you need to know about me</h2>
                  <p className="mt-3 text-[14px] leading-7 text-[#4f5b58]">{member.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {member.interests.map((interest) => (
                      <span key={interest} className="rounded-[7px] border border-[#e4ece8] bg-[#f3f7f5] px-2.5 py-1 text-[12px] font-bold text-[#2c4a3e]">
                        {interest}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
                  <section className="rounded-[8px] border border-[#e4e8e7] bg-white p-5">
                    <h2 className="m-0 text-[16px] font-black text-[#15201c]">Open to help with</h2>
                    <div className="mt-3 space-y-2">
                      {member.openToHelp.map((item) => (
                        <div key={item} className="flex items-center gap-2 rounded-[8px] bg-[#f7faf9] px-3 py-2 text-[13px] font-bold text-[#2c3633]">
                          <Sparkles size={15} color="#f78f1e" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </section>
                  <section className="rounded-[8px] border border-[#e4e8e7] bg-white p-5">
                    <h2 className="m-0 text-[16px] font-black text-[#15201c]">Upcoming participation</h2>
                    <div className="mt-3 space-y-2">
                      {member.upcoming.map((item) => (
                        <div key={item.name} className="rounded-[8px] border border-[#eef1f0] p-3">
                          <div className="text-[13px] font-black text-[#16201d]">{item.name}</div>
                          <div className="mt-1 text-[12px] text-[#7c8584]">
                            {item.when} - {item.location}
                          </div>
                          <div className="mt-2">
                            <Pill tone={item.status === "Accepted" ? "green" : item.status === "Applied" ? "blue" : "orange"}>{item.status}</Pill>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </>
            ) : null}

            {tab === "background" ? (
              <section className="rounded-[8px] border border-[#e4e8e7] bg-white p-5">
                <h2 className="m-0 text-[16px] font-black text-[#15201c]">ESTIEM journey</h2>
                <div className="mt-4 space-y-4">
                  {member.timeline.map((item) => (
                    <div key={`${item.when}-${item.title}`} className="grid grid-cols-[72px_1fr] gap-4 max-[620px]:grid-cols-1">
                      <div className="text-[13px] font-black text-[#205e44]">{item.when}</div>
                      <div className="border-l-2 border-[#cfe6db] pl-4">
                        <h3 className="m-0 text-[14px] font-black text-[#16201d]">{item.title}</h3>
                        <p className="m-0 mt-1 text-[13px] leading-6 text-[#6c7674]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {tab === "events" ? (
              <section className="rounded-[8px] border border-[#e4e8e7] bg-white p-5">
                <h2 className="m-0 text-[16px] font-black text-[#15201c]">Events attended</h2>
                <div className="mt-4 divide-y divide-[#eef1f0]">
                  {member.events.map((event) => (
                    <div key={event.name} className="grid grid-cols-[minmax(0,1fr)_130px_160px] gap-4 py-3 max-[760px]:grid-cols-1">
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-black text-[#16201d]">{event.name}</div>
                        <div className="mt-1 text-[12px] text-[#7c8584]">{event.type}</div>
                      </div>
                      <div className="text-[12.5px] font-bold text-[#586360]">{event.date}</div>
                      <div className="text-[12.5px] font-bold text-[#586360]">
                        {event.role} - {event.location}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {tab === "roles" ? (
              <section>
                <div className="grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
                  {[...member.roles, ...member.pastRoles].map((role) => (
                    <RoleCard key={`${role.title}-${role.period}`} role={role} />
                  ))}
                </div>
              </section>
            ) : null}

            {tab === "contact" ? (
              <section className="rounded-[8px] border border-[#e4e8e7] bg-white p-5">
                <h2 className="m-0 text-[16px] font-black text-[#15201c]">Get in touch</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
                  <a className="rounded-[8px] border border-[#e4e8e7] p-4 text-inherit no-underline hover:border-[#205e44]" href={`mailto:${member.email}`}>
                    <Mail size={18} color="#205e44" />
                    <div className="mt-2 text-[13px] font-black">Email</div>
                    <div className="mt-1 truncate text-[12px] text-[#7c8584]">{member.email}</div>
                  </a>
                  <a className="rounded-[8px] border border-[#e4e8e7] p-4 text-inherit no-underline hover:border-[#205e44]" href="#">
                    <Linkedin size={18} color="#205e44" />
                    <div className="mt-2 text-[13px] font-black">LinkedIn</div>
                    <div className="mt-1 truncate text-[12px] text-[#7c8584]">{member.linkedin}</div>
                  </a>
                  <div className="rounded-[8px] border border-[#e4e8e7] p-4">
                    <ExternalLink size={18} color="#205e44" />
                    <div className="mt-2 text-[13px] font-black">Instagram</div>
                    <div className="mt-1 truncate text-[12px] text-[#7c8584]">{member.instagram}</div>
                  </div>
                  <button className="rounded-[8px] border border-[#e4e8e7] p-4 text-left hover:border-[#205e44]" onClick={() => setMessageOpen(true)}>
                    <MessageSquare size={18} color="#205e44" />
                    <div className="mt-2 text-[13px] font-black">Portal message</div>
                    <div className="mt-1 text-[12px] text-[#7c8584]">Open a mock message composer</div>
                  </button>
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Member since" value={member.memberSince} />
              <Stat label="Events" value={member.events.length + 9} />
              <Stat label="Roles held" value={member.roles.length + member.pastRoles.length} />
              <Stat label="Current LG" value={member.localGroup} />
            </div>
            <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-4">
              <h2 className="m-0 text-[15px] font-black text-[#15201c]">Local Group and region</h2>
              <div className="mt-3 rounded-[8px] bg-[#f7faf9] p-3 text-[13px] font-bold text-[#2c3633]">
                LG {member.localGroup}
                <div className="mt-1 text-[12px] font-semibold text-[#7c8584]">
                  {member.region} region - {member.country}
                </div>
              </div>
            </div>
            {suggestions.length ? (
              <div className="rounded-[8px] border border-[#e4e8e7] bg-white p-4">
                <h2 className="m-0 text-[15px] font-black text-[#15201c]">Suggested contacts</h2>
                <div className="mt-3 space-y-2">
                  {suggestions.map((item) => (
                    <Link key={item.id} href={`/estiemers/${item.id}`} className="flex items-center gap-3 rounded-[8px] p-2 text-inherit no-underline hover:bg-[#f3f6f5]">
                      <Avatar name={item.name} size={34} />
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-extrabold text-[#16201d]">{item.name}</span>
                        <span className="block truncate text-[11.5px] text-[#7c8584]">LG {item.localGroup}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </main>

      {messageOpen ? (
        <>
          <button className="overlay" aria-label="Close composer" onClick={() => setMessageOpen(false)} />
          <aside className="side-panel">
            <div className="bg-[#205e44] px-5 py-5 text-white">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="m-0 text-[18px] font-black">Message {member.firstName}</h2>
                  <p className="mt-1 text-[12.5px] leading-5 text-white/80">{member.headline}</p>
                </div>
                <button className="icon-button !border-white/25 !bg-white/10 !text-white" onClick={() => setMessageOpen(false)}>
                  <X size={17} />
                </button>
              </div>
            </div>
            <div className="p-4">
              <label className="text-[12px] font-black uppercase tracking-[.06em] text-[#7c8584]">Message</label>
              <textarea className="mt-2 min-h-[160px] w-full rounded-[8px] border border-[#e0e5e3] bg-[#f8faf9] p-3 text-[13px] outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]" defaultValue={`Hi ${member.firstName}, I saw your profile in the ESTIEMers directory and wanted to ask about...`} />
              <button
                className="cta-button mt-3 w-full"
                onClick={() => {
                  setMessageOpen(false);
                  showToast(`Message draft ready for ${member.name}`);
                }}
              >
                Send mock message
              </button>
            </div>
          </aside>
        </>
      ) : null}

      {toast ? <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-[8px] bg-[#15201c] px-4 py-2.5 text-[13px] font-bold text-white shadow-xl">{toast}</div> : null}
    </PortalChrome>
  );
}
