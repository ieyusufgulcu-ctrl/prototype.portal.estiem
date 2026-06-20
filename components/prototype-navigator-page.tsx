import {
  ArrowRight,
  Calendar,
  ClipboardCheck,
  FileText,
  Globe2,
  LayoutDashboard,
  LifeBuoy,
  Lock,
  Pencil,
  Route,
  Search,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { PortalChrome } from "./portal-chrome";

type PrototypeItem = {
  title: string;
  href: string;
  desc: string;
  icon: ReactNode;
};

type PrototypeGroup = {
  title: string;
  items: PrototypeItem[];
};

const groups: PrototypeGroup[] = [
  {
    title: "Member Area",
    items: [
      { title: "Events", href: "/events", desc: "Explore events with search, filters and different views.", icon: <Calendar size={16} /> },
      { title: "Event Detail", href: "/event/6925", desc: "See event information, application status and key details.", icon: <FileText size={16} /> },
      { title: "My Applications", href: "/dashboard", desc: "Track personal applications, tasks and upcoming events.", icon: <ClipboardCheck size={16} /> },
      { title: "Application Detail", href: "/applications/bos", desc: "Follow one application through timeline and actions.", icon: <Route size={16} /> },
      { title: "ESTIEMers", href: "/estiemers", desc: "Search and filter the member directory.", icon: <Search size={16} /> },
      { title: "Member Profile", href: "/estiemers/marta-kowalska", desc: "View a member profile with roles, contact and event history.", icon: <User size={16} /> },
      { title: "Edit Profile", href: "/profile/edit", desc: "Update profile information with preview and visibility controls.", icon: <Pencil size={16} /> },
      { title: "Account Settings", href: "/settings", desc: "Manage notifications, privacy, security and data requests.", icon: <Lock size={16} /> },
    ],
  },
  {
    title: "Local Groups",
    items: [
      { title: "Local Groups Directory", href: "/localgroups", desc: "Browse Local Groups with region, LR and exchange status.", icon: <Users size={16} /> },
      { title: "Local Group Detail", href: "/localgroups/ankara-bilkent", desc: "Open a richer public Local Group profile.", icon: <Globe2 size={16} /> },
      { title: "Local Group Admin Workspace", href: "/localgroups/ankara-bilkent/admin", desc: "Manage LG profile, board, members and permissions.", icon: <LayoutDashboard size={16} /> },
    ],
  },
  {
    title: "ESTIEM Groups",
    items: [
      { title: "Groups Directory", href: "/groups", desc: "Browse ESTIEM Groups by type, visibility and relation.", icon: <Globe2 size={16} /> },
      { title: "Group Detail", href: "/groups/active", desc: "Review group details, members and admin controls.", icon: <Users size={16} /> },
    ],
  },
  {
    title: "Organizer/Admin",
    items: [
      { title: "Admin Hub", href: "/admin", desc: "See role-based responsibilities and permission overview.", icon: <ShieldCheck size={16} /> },
      { title: "Event Builder", href: "/events/builder", desc: "Create an event draft with preview and approval route.", icon: <Pencil size={16} /> },
      { title: "Organizer Review", href: "/organizer/review", desc: "Review applicants and make participant decisions.", icon: <ClipboardCheck size={16} /> },
      { title: "Event Approval Queue", href: "/organizer/event-approvals", desc: "Approve, reject or request changes for submitted events.", icon: <ShieldCheck size={16} /> },
      { title: "ITC Support Request", href: "/support", desc: "Submit portal, access, mailing list or privacy requests.", icon: <LifeBuoy size={16} /> },
    ],
  },
];

export function PrototypeNavigatorPage() {
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <PortalChrome>
      <section className="mb-5 overflow-hidden rounded-[12px] border border-[#dbe4e1] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="h-1 bg-[linear-gradient(90deg,#205e44_0_24%,#761214_24%_43%,#0c2b5e_43%_62%,#f78f1e_62%_81%,#3491bd_81%_100%)]" />
        <div className="flex flex-wrap items-start justify-between gap-4 p-5">
          <div className="min-w-0">
            <div className="eyebrow">Clickable concept prototype</div>
            <h1 className="m-0 mt-1 text-[26px] font-black leading-tight text-[#15201c]">
              MyESTIEM prototype index
            </h1>
            <p className="m-0 mt-2 max-w-[760px] text-[13px] leading-6 text-[#6c7674]">
              A simple route map for the redesigned portal concept. The prototype uses mock data and should be read as a discussion tool, not a final implementation.
            </p>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] px-4 py-3 text-right max-[560px]:w-full max-[560px]:text-left">
            <div className="text-[24px] font-black leading-none text-[#15201c]">{total}</div>
            <div className="mt-1 text-[11.5px] font-bold text-[#7c8584]">prototype screens</div>
          </div>
        </div>
      </section>

      <div className="grid gap-4">
        {groups.map((group) => (
          <section key={group.title} className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="m-0 text-[18px] font-black text-[#15201c]">{group.title}</h2>
              <span className="text-[11.5px] font-extrabold text-[#7c8584]">{group.items.length} screens</span>
            </div>
            <div className="grid gap-2">
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="grid grid-cols-[34px_minmax(0,1fr)_auto] items-center gap-3 rounded-[9px] border border-[#eef1f0] bg-[#fbfcfb] px-3 py-3 no-underline transition hover:border-[#205e44] hover:bg-white hover:shadow-[0_6px_18px_rgba(16,32,28,.06)] max-[560px]:grid-cols-[34px_minmax(0,1fr)]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#e8f3ee] text-[#205e44]">
                    {item.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-black text-[#16201d]">{item.title}</span>
                    <span className="mt-0.5 block text-[12px] leading-5 text-[#6c7674]">{item.desc}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-black text-[#205e44] max-[560px]:col-span-2 max-[560px]:ml-[46px]">
                    Open
                    <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PortalChrome>
  );
}
