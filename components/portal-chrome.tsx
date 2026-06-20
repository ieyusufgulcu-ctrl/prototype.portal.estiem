"use client";

import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ExternalLink,
  Globe2,
  LayoutGrid,
  LifeBuoy,
  LogOut,
  Menu,
  Pencil,
  Search,
  Settings,
  User,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { globalSearchResults, notifications } from "@/lib/portal-data";

type ActiveArea = "events" | "localgroups" | "groups" | "estiemers";

const NAV_ITEMS: Array<{ href: string; label: string; area: ActiveArea; icon: ReactNode }> = [
  { href: "/events", label: "Events", area: "events", icon: <Calendar size={18} /> },
  { href: "/localgroups", label: "Local Groups", area: "localgroups", icon: <Users size={18} /> },
  { href: "/groups", label: "ESTIEM Groups", area: "groups", icon: <Globe2 size={18} /> },
  { href: "/estiemers", label: "ESTIEMers", area: "estiemers", icon: <User size={18} /> },
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function resultIcon(kind: string) {
  if (kind === "Event") return <Calendar size={15} />;
  if (kind === "Local Group") return <Users size={15} />;
  if (kind === "ESTIEM Group") return <Globe2 size={15} />;
  return <User size={15} />;
}

export function PortalChrome({
  active,
  children,
  mainClassName,
}: {
  active?: ActiveArea;
  children: ReactNode;
  mainClassName?: string;
}) {
  return (
    <div className="portal-shell">
      <PortalHeader active={active} />
      <main className={cx("page-main", mainClassName)}>{children}</main>
    </div>
  );
}

export function PortalHeader({ active }: { active?: ActiveArea }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [readAll, setReadAll] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredResults = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return globalSearchResults;
    return globalSearchResults.filter((result) =>
      `${result.kind} ${result.title} ${result.meta}`.toLowerCase().includes(needle),
    );
  }, [query]);

  const unreadCount = readAll ? 0 : notifications.filter((item) => item.unread).length;

  const isActive = (area: ActiveArea, href: string) => {
    if (active) return active === area;
    if (href === "/events") return pathname === "/" || pathname.startsWith("/event") || pathname.startsWith("/events");
    return pathname.startsWith(href);
  };

  return (
    <header className="topbar">
      <div className="brand-ribbon" />
      <div className="topbar-inner">
        <button
          className="icon-button mobile-only"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={20} />
        </button>

        <Link href="/events" aria-label="ESTIEM">
          <img className="brand-logo" src="/brand/estiemlogo_nobox_rgb_white.svg" alt="ESTIEM" />
        </Link>

        <nav className="desktop-only ml-2 flex h-full items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              className={cx("nav-link", isActive(item.area, item.href) && "active")}
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        <div className="relative">
          <button
            className="icon-button"
            aria-label="Open global search"
            onClick={() => {
              setSearchOpen((open) => !open);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
          >
            <Search size={18} />
          </button>
          {searchOpen ? (
            <div className="portal-popover search-popover">
              <div className="relative border-b border-[#eef1f0] p-3">
                <Search
                  size={16}
                  color="#9aa3a1"
                  className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2"
                />
                <input
                  autoFocus
                  className="event-search h-10"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search members, events, local groups..."
                />
              </div>
              <div className="max-h-[330px] overflow-auto p-2">
                {filteredResults.length ? (
                  filteredResults.map((result) => (
                    <button
                      key={`${result.kind}-${result.title}`}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-[#f3f6f5]"
                    >
                      <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-[#e8f3ee] text-[#205e44]">
                        {resultIcon(result.kind)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13px] font-extrabold text-[#16201d]">
                          {result.title}
                        </span>
                        <span className="block truncate text-[11.5px] text-[#7c8584]">
                          {result.kind} · {result.meta}
                        </span>
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="rounded-lg border border-dashed border-[#d3dbd9] p-6 text-center text-[13px] text-[#7c8584]">
                    No portal results for “{query}”.
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <div className={cx("relative", !notifOpen && "desktop-only")}>
          <button
            className="icon-button desktop-only"
            aria-label="Notifications"
            onClick={() => {
              setNotifOpen((open) => !open);
              setSearchOpen(false);
              setProfileOpen(false);
            }}
          >
            <span className="relative inline-flex">
              <Bell size={18} />
              {unreadCount ? (
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-white bg-[#f78f1e]" />
              ) : null}
            </span>
          </button>
          {notifOpen ? (
            <div className="portal-popover notification-popover">
              <div className="flex items-center justify-between border-b border-[#eef1f0] px-4 py-3">
                <div>
                  <div className="text-[14px] font-black text-[#15201c]">Notifications</div>
                  <div className="text-[11.5px] text-[#7c8584]">{unreadCount} unread</div>
                </div>
                <button
                  className="text-[11.5px] font-extrabold text-[#205e44]"
                  onClick={() => setReadAll(true)}
                >
                  Mark all as read
                </button>
              </div>
              <div className="max-h-[330px] overflow-auto p-2">
                {notifications.map((item) => {
                  const unread = item.unread && !readAll;
                  return (
                    <div
                      key={item.title}
                      className={cx(
                        "mb-1 flex gap-3 rounded-lg border px-3 py-2.5",
                        unread ? "border-[#cfe6db] bg-[#f5fbf8]" : "border-transparent bg-white",
                      )}
                    >
                      <span className="mt-1 h-2 w-2 flex-none rounded-full bg-[#205e44] opacity-80" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12.5px] font-bold leading-5 text-[#16201d]">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-[#8a938f]">{item.time}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative">
          <button
            className="avatar-button"
            aria-label="Open profile menu"
            onClick={() => {
              setProfileOpen((open) => !open);
              setSearchOpen(false);
              setNotifOpen(false);
            }}
          >
            <span className="avatar-dot">MK</span>
            <ChevronDown className="desktop-only" size={16} color="currentColor" />
          </button>
          {profileOpen ? (
            <div className="profile-menu">
              <div className="flex items-center gap-3 border-b border-[#eef1f0] p-3.5">
                <span className="avatar-dot h-10 w-10 text-sm">MK</span>
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-extrabold text-[#16201d]">
                    Marta Kowalska
                  </div>
                  <div className="text-[11.5px] text-[#7c8584]">Member · LG Krakow</div>
                </div>
              </div>
              <div className="p-1.5">
                <Link className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-[#2c3633] no-underline hover:bg-[#f3f6f5]" href="/estiemers/marta-kowalska">
                  <User size={16} color="#6c7674" />
                  My profile
                </Link>
                <Link className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-[#2c3633] no-underline hover:bg-[#f3f6f5]" href="/profile/edit">
                  <Pencil size={16} color="#6c7674" />
                  Edit profile
                </Link>
                <Link className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-[#2c3633] no-underline hover:bg-[#f3f6f5]" href="/dashboard">
                  <Check size={16} color="#6c7674" />
                  My applications
                  <span className="ml-auto rounded-full bg-[#e8f3ee] px-2 py-0.5 text-[10.5px] font-extrabold text-[#1c6647]">
                    3
                  </span>
                </Link>
                <Link className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-[#2c3633] no-underline hover:bg-[#f3f6f5]" href="/admin">
                  <LayoutGrid size={16} color="#6c7674" />
                  Admin workspace
                  <span className="ml-auto rounded-full bg-[#fdf2e2] px-2 py-0.5 text-[10.5px] font-extrabold text-[#a85e08]">
                    4
                  </span>
                </Link>
                <Link className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-[#2c3633] no-underline hover:bg-[#f3f6f5]" href="/settings">
                  <Settings size={16} color="#6c7674" />
                  Account settings
                </Link>
                <Link className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] text-[#2c3633] no-underline hover:bg-[#f3f6f5]" href="/support">
                  <LifeBuoy size={16} color="#6c7674" />
                  ITC support
                </Link>
              </div>
              <div className="border-t border-[#eef1f0] p-1.5">
                <a className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-bold text-[#761214] no-underline hover:bg-[#fbf0f0]" href="#">
                  <LogOut size={16} />
                  Sign out
                </a>
              </div>
            </div>
          ) : null}
        </div>

        <a className="back-button desktop-only" href="https://estiem.org">
          Back to ESTIEM
          <ExternalLink size={15} />
        </a>
      </div>

      {mobileOpen ? (
        <>
          <button className="overlay" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />
          <aside className="mobile-drawer">
            <div className="flex items-center justify-between border-b border-[#eef1f0] p-5">
              <img className="w-36" src="/brand/estiemlogo_nobox_rgb.svg" alt="ESTIEM" />
              <button className="icon-button" onClick={() => setMobileOpen(false)} aria-label="Close">
                <X size={17} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 p-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  className={cx(
                    "flex items-center gap-3 rounded-lg px-3 py-3 text-sm no-underline",
                    isActive(item.area, item.href)
                      ? "bg-[#e8f3ee] font-extrabold text-[#205e44]"
                      : "font-bold text-[#2c3633] hover:bg-[#f3f6f5]",
                  )}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
              <button
                className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-bold text-[#2c3633] hover:bg-[#f3f6f5]"
                onClick={() => {
                  setSearchOpen(true);
                  setMobileOpen(false);
                }}
              >
                <Search size={18} color="#6c7674" />
                Global search
              </button>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-[#2c3633] no-underline hover:bg-[#f3f6f5]"
                href="/profile/edit"
                onClick={() => setMobileOpen(false)}
              >
                <Pencil size={18} color="#6c7674" />
                Edit my profile
              </Link>
              <button
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-bold text-[#2c3633] hover:bg-[#f3f6f5]"
                onClick={() => {
                  setNotifOpen(true);
                  setMobileOpen(false);
                }}
              >
                <Bell size={18} color="#6c7674" />
                Notifications
                {unreadCount ? (
                  <span className="ml-auto rounded-full bg-[#fdf0e0] px-2 py-0.5 text-[10.5px] font-extrabold text-[#a85e08]">
                    {unreadCount}
                  </span>
                ) : null}
              </button>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-[#2c3633] no-underline hover:bg-[#f3f6f5]"
                href="/settings"
                onClick={() => setMobileOpen(false)}
              >
                <Settings size={18} color="#6c7674" />
                Account settings
              </Link>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-[#2c3633] no-underline hover:bg-[#f3f6f5]"
                href="/support"
                onClick={() => setMobileOpen(false)}
              >
                <LifeBuoy size={18} color="#6c7674" />
                ITC support
              </Link>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold text-[#2c3633] no-underline hover:bg-[#f3f6f5]"
                href="/admin"
                onClick={() => setMobileOpen(false)}
              >
                <LayoutGrid size={18} color="#6c7674" />
                Admin workspace
                <span className="ml-auto rounded-full bg-[#fdf2e2] px-2 py-0.5 text-[10.5px] font-extrabold text-[#a85e08]">
                  4
                </span>
              </Link>
            </nav>
            <div className="border-t border-[#eef1f0] p-3.5">
              <a className="flex items-center justify-center gap-2 rounded-lg border border-[#cdd6d3] p-3 text-[13.5px] font-bold text-[#2c3633] no-underline" href="https://estiem.org">
                Back to ESTIEM
                <ExternalLink size={15} />
              </a>
            </div>
          </aside>
        </>
      ) : null}
    </header>
  );
}
