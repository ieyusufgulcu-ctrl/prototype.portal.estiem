"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  Calendar,
  Check,
  ChevronRight,
  Clock3,
  Database,
  Download,
  FileText,
  Globe2,
  History,
  KeyRound,
  Laptop,
  Linkedin,
  Lock,
  Mail,
  Moon,
  Save,
  Settings,
  ShieldCheck,
  Smartphone,
  Trash2,
  User,
  UserX,
  X,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { Avatar, cx, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type SettingsSection = "account" | "notifications" | "privacy" | "data" | "connections" | "security" | "danger";

type SettingsDraft = {
  displayEmail: string;
  recoveryEmail: string;
  language: string;
  timezone: string;
  theme: "system" | "light" | "dark";
  weeklyDigest: boolean;
  applicationUpdates: boolean;
  eventReminders: boolean;
  adminTasks: boolean;
  directMessages: boolean;
  directoryVisible: boolean;
  searchableByEmail: boolean;
  showLastActive: boolean;
  showUpcomingEvents: boolean;
  allowDirectMessages: boolean;
  includeProfileData: boolean;
  includeApplicationData: boolean;
  includeEventHistory: boolean;
  includeRoleHistory: boolean;
  linkedinConnected: boolean;
  instagramConnected: boolean;
  calendarConnected: boolean;
  twoFactor: boolean;
  trustedDevice: boolean;
};

const sections: Array<{ key: SettingsSection; label: string; sub: string; icon: ReactNode }> = [
  { key: "account", label: "Account", sub: "Email, language, timezone", icon: <User size={16} /> },
  { key: "notifications", label: "Notifications", sub: "Mail and portal alerts", icon: <Bell size={16} /> },
  { key: "privacy", label: "Privacy", sub: "Visibility defaults", icon: <Lock size={16} /> },
  { key: "data", label: "Data & requests", sub: "Export and account lifecycle", icon: <Database size={16} /> },
  { key: "connections", label: "Connections", sub: "Socials and calendar", icon: <Globe2 size={16} /> },
  { key: "security", label: "Security", sub: "2FA and sessions", icon: <ShieldCheck size={16} /> },
  { key: "danger", label: "Danger zone", sub: "Sensitive requests", icon: <AlertTriangle size={16} /> },
];

const initialDraft: SettingsDraft = {
  displayEmail: "marta.kowalska@estiem.org",
  recoveryEmail: "marta.kowalska@student.agh.edu.pl",
  language: "English",
  timezone: "Europe/Warsaw",
  theme: "system",
  weeklyDigest: true,
  applicationUpdates: true,
  eventReminders: true,
  adminTasks: true,
  directMessages: true,
  directoryVisible: true,
  searchableByEmail: false,
  showLastActive: true,
  showUpcomingEvents: true,
  allowDirectMessages: true,
  includeProfileData: true,
  includeApplicationData: true,
  includeEventHistory: true,
  includeRoleHistory: false,
  linkedinConnected: true,
  instagramConnected: true,
  calendarConnected: false,
  twoFactor: false,
  trustedDevice: true,
};

function inputClass(className?: string) {
  return cx(
    "w-full rounded-[8px] border border-[#d8dedc] bg-[#fcfdfc] px-3 py-2.5 text-[13px] text-[#16201d] outline-none focus:border-[#205e44] focus:bg-white focus:shadow-[0_0_0_3px_rgba(32,94,68,.1)]",
    className,
  );
}

function fieldLabel(label: string, helper?: string) {
  return (
    <span className="mb-1.5 block">
      <span className="block text-[11px] font-extrabold uppercase tracking-[.05em] text-[#7c8584]">
        {label}
      </span>
      {helper ? <span className="mt-0.5 block text-[11.5px] text-[#9aa3a1]">{helper}</span> : null}
    </span>
  );
}

function ToggleRow({
  label,
  helper,
  checked,
  onChange,
  icon,
}: {
  label: string;
  helper: string;
  checked: boolean;
  onChange: () => void;
  icon: ReactNode;
}) {
  return (
    <button
      className="flex w-full items-start gap-3 rounded-[9px] border border-[#e4e8e7] bg-white p-3 text-left hover:border-[#205e44]"
      onClick={onChange}
    >
      <span className="mt-0.5 inline-flex h-8 w-8 flex-none items-center justify-center rounded-[8px] bg-[#f3f6f5] text-[#205e44]">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-black text-[#16201d]">{label}</span>
        <span className="mt-0.5 block text-[12px] leading-5 text-[#7c8584]">{helper}</span>
      </span>
      <span
        className={cx(
          "mt-1 inline-flex h-6 w-10 flex-none items-center rounded-full p-0.5 transition",
          checked ? "bg-[#205e44]" : "bg-[#dfe5e3]",
        )}
      >
        <span className={cx("h-5 w-5 rounded-full bg-white transition", checked && "translate-x-4")} />
      </span>
    </button>
  );
}

function SettingsModal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  return (
    <>
      <button className="overlay" aria-label={`Close ${title}`} onClick={close} />
      <div className="fixed left-1/2 top-1/2 z-[131] w-[min(520px,calc(100vw-28px))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[12px] border border-[#e0e5e3] bg-white shadow-[0_24px_70px_rgba(16,32,28,.22)]">
        <div className="flex items-center justify-between border-b border-[#eef1f0] px-5 py-4">
          <h2 className="m-0 text-[17px] font-black text-[#15201c]">{title}</h2>
          <button className="icon-button" aria-label="Close" onClick={close}>
            <X size={17} />
          </button>
        </div>
        {children}
      </div>
    </>
  );
}

export function AccountSettingsPage() {
  const [draft, setDraft] = useState<SettingsDraft>(initialDraft);
  const [active, setActive] = useState<SettingsSection>("account");
  const [dirty, setDirty] = useState(false);
  const [confirm, setConfirm] = useState<"password" | "deactivate" | "delete" | "export" | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setConfirm(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const updateDraft = <K extends keyof SettingsDraft>(key: K, value: SettingsDraft[K]) => {
    setDirty(true);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const privacyScore = useMemo(() => {
    const protectedBits = [
      !draft.searchableByEmail,
      draft.allowDirectMessages,
      draft.directoryVisible,
      !draft.showUpcomingEvents || draft.directoryVisible,
      draft.twoFactor,
    ].filter(Boolean).length;
    return Math.round((protectedBits / 5) * 100);
  }, [draft]);

  const notificationCount = [
    draft.weeklyDigest,
    draft.applicationUpdates,
    draft.eventReminders,
    draft.adminTasks,
    draft.directMessages,
  ].filter(Boolean).length;

  const exportScope = [
    draft.includeProfileData,
    draft.includeApplicationData,
    draft.includeEventHistory,
    draft.includeRoleHistory,
  ].filter(Boolean).length;

  const confirmTitle =
    confirm === "password"
      ? "Change password?"
      : confirm === "export"
        ? "Export portal data?"
        : confirm === "delete"
          ? "Request account deletion?"
          : "Request deactivation?";

  const confirmCopy =
    confirm === "password"
      ? "This opens the password reset flow for your ESTIEM account."
      : confirm === "export"
        ? "A downloadable archive would be prepared with the data categories selected in Data & requests."
        : confirm === "delete"
          ? "This would create a reviewed deletion request. Membership, event history and legal retention rules may require follow-up before data can be removed."
          : "A portal admin would review the request before account access is deactivated.";

  const confirmAction =
    confirm === "password"
      ? "Password flow opened"
      : confirm === "export"
        ? "Data export requested"
        : confirm === "delete"
          ? "Deletion request drafted"
          : "Deactivation request drafted";

  const saveSettings = () => {
    setDirty(false);
    showToast("Account settings saved");
  };

  const resetSettings = () => {
    setDraft(initialDraft);
    setDirty(false);
    showToast("Settings reset");
  };

  return (
    <PortalChrome>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/profile/edit" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ArrowLeft size={15} />
          Edit profile
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className="back-button gap-2" disabled={!dirty} onClick={resetSettings}>
            <X size={15} />
            Reset
          </button>
          <button className="cta-button gap-2" onClick={saveSettings}>
            <Save size={15} />
            Save settings
          </button>
        </div>
      </div>

      <section className="mb-5 overflow-hidden rounded-[12px] border border-[#dbe4e1] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="h-1 bg-[linear-gradient(90deg,#205e44_0_24%,#761214_24%_43%,#0c2b5e_43%_62%,#f78f1e_62%_81%,#3491bd_81%_100%)]" />
        <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="flex min-w-0 gap-4 max-[620px]:flex-col">
            <Avatar name="Marta Kowalska" size={74} className="ring-4 ring-[#e8f3ee]" />
            <div className="min-w-0">
              <div className="eyebrow">Member settings</div>
              <h1 className="m-0 mt-1 text-[27px] font-black leading-tight tracking-[-.02em] text-[#15201c]">
                Account Settings
              </h1>
              <p className="m-0 mt-2 max-w-[760px] text-[13.5px] leading-6 text-[#6c7674]">
                Manage notifications, privacy defaults, connected accounts and security preferences for your ESTIEM portal account.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Pill tone={dirty ? "orange" : "green"}>{dirty ? "Unsaved changes" : "Synced"}</Pill>
                <Pill tone={draft.twoFactor ? "green" : "orange"}>{draft.twoFactor ? "2FA enabled" : "2FA recommended"}</Pill>
                <Pill tone={draft.directoryVisible ? "green" : "neutral"}>{draft.directoryVisible ? "Directory visible" : "Directory hidden"}</Pill>
                <Pill tone="blue">{exportScope} export sections</Pill>
              </div>
            </div>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[12px] font-extrabold text-[#586360]">Privacy and safety</div>
                <div className="mt-1 text-[11.5px] text-[#7c8584]">Based on visibility and security preferences</div>
              </div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full text-[12px] font-black text-[#15201c]" style={{ background: `conic-gradient(#205e44 ${privacyScore * 3.6}deg,#e7eceb 0)` }}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white">{privacyScore}%</span>
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-[8px] bg-white p-2">
                <div className="text-[18px] font-black text-[#15201c]">{notificationCount}</div>
                <div className="text-[10.5px] font-bold text-[#7c8584]">Alerts on</div>
              </div>
              <div className="rounded-[8px] bg-white p-2">
                <div className="text-[18px] font-black text-[#15201c]">{draft.linkedinConnected || draft.instagramConnected ? 2 : 0}</div>
                <div className="text-[10.5px] font-bold text-[#7c8584]">Connected</div>
              </div>
              <div className="rounded-[8px] bg-white p-2">
                <div className="text-[18px] font-black text-[#15201c]">2</div>
                <div className="text-[10.5px] font-bold text-[#7c8584]">Sessions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-5 lg:grid-cols-[250px_minmax(0,1fr)_320px]">
        <aside className="space-y-2 lg:sticky lg:top-[86px] lg:self-start">
          {sections.map((section) => (
            <button
              key={section.key}
              className={cx(
                "flex w-full items-start gap-3 rounded-[10px] border bg-white p-3 text-left transition hover:border-[#205e44]",
                active === section.key ? "border-[#205e44] shadow-[0_8px_22px_rgba(16,32,28,.08)]" : "border-[#e4e8e7]",
              )}
              onClick={() => setActive(section.key)}
            >
              <span className={cx("inline-flex h-8 w-8 flex-none items-center justify-center rounded-[8px]", active === section.key ? "bg-[#205e44] text-white" : "bg-[#f3f6f5] text-[#205e44]")}>
                {section.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-black text-[#16201d]">{section.label}</span>
                <span className="mt-0.5 block text-[11.5px] leading-4 text-[#7c8584]">{section.sub}</span>
              </span>
            </button>
          ))}
        </aside>

        <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white p-5">
          {active === "account" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Account basics</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">These settings affect portal login, language and local time display.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="md:col-span-2">
                  {fieldLabel("ESTIEM email", "Primary login identity")}
                  <input className={inputClass()} value={draft.displayEmail} onChange={(event) => updateDraft("displayEmail", event.target.value)} />
                </label>
                <label className="md:col-span-2">
                  {fieldLabel("Recovery email", "Used for password and account recovery")}
                  <input className={inputClass()} value={draft.recoveryEmail} onChange={(event) => updateDraft("recoveryEmail", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Language")}
                  <select className={inputClass()} value={draft.language} onChange={(event) => updateDraft("language", event.target.value)}>
                    <option>English</option>
                    <option>Turkish</option>
                    <option>Polish</option>
                    <option>German</option>
                  </select>
                </label>
                <label>
                  {fieldLabel("Timezone")}
                  <select className={inputClass()} value={draft.timezone} onChange={(event) => updateDraft("timezone", event.target.value)}>
                    <option>Europe/Warsaw</option>
                    <option>Europe/Istanbul</option>
                    <option>Europe/Berlin</option>
                    <option>Europe/Lisbon</option>
                  </select>
                </label>
              </div>
              <div>
                {fieldLabel("Theme")}
                <div className="grid gap-2 sm:grid-cols-3">
                  {(["system", "light", "dark"] as SettingsDraft["theme"][]).map((theme) => (
                    <button
                      key={theme}
                      className={cx(
                        "rounded-[9px] border px-3 py-3 text-left text-[13px] font-black capitalize",
                        draft.theme === theme ? "border-[#205e44] bg-[#e8f3ee] text-[#205e44]" : "border-[#e4e8e7] bg-white text-[#2c3633]",
                      )}
                      onClick={() => updateDraft("theme", theme)}
                    >
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {active === "notifications" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Notifications</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Choose the portal moments that should reach you outside the page.</p>
              </div>
              <div className="grid gap-3">
                <ToggleRow label="Weekly ESTIEM digest" helper="A compact summary of events, applications and group updates." checked={draft.weeklyDigest} onChange={() => updateDraft("weeklyDigest", !draft.weeklyDigest)} icon={<Mail size={15} />} />
                <ToggleRow label="Application updates" helper="Submitted, accepted, waitlisted, rejected or organizer follow-up." checked={draft.applicationUpdates} onChange={() => updateDraft("applicationUpdates", !draft.applicationUpdates)} icon={<Check size={15} />} />
                <ToggleRow label="Event reminders" helper="Deadlines, travel info, upcoming participation and calendar nudges." checked={draft.eventReminders} onChange={() => updateDraft("eventReminders", !draft.eventReminders)} icon={<Calendar size={15} />} />
                <ToggleRow label="Admin tasks" helper="Approval queues, LG admin changes and group requests assigned to you." checked={draft.adminTasks} onChange={() => updateDraft("adminTasks", !draft.adminTasks)} icon={<Settings size={15} />} />
                <ToggleRow label="Direct messages" helper="Portal messages from other ESTIEMers." checked={draft.directMessages} onChange={() => updateDraft("directMessages", !draft.directMessages)} icon={<Bell size={15} />} />
              </div>
            </div>
          ) : null}

          {active === "privacy" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Privacy defaults</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">These are account-level defaults. Profile-specific visibility still lives in Edit profile.</p>
              </div>
              <div className="grid gap-3">
                <ToggleRow label="Show me in ESTIEMers directory" helper="Let members find your profile by name, LG, role and interests." checked={draft.directoryVisible} onChange={() => updateDraft("directoryVisible", !draft.directoryVisible)} icon={<Globe2 size={15} />} />
                <ToggleRow label="Allow email search" helper="Let exact email searches find your profile." checked={draft.searchableByEmail} onChange={() => updateDraft("searchableByEmail", !draft.searchableByEmail)} icon={<Mail size={15} />} />
                <ToggleRow label="Show last active state" helper="Display signals like Active today or Active recently." checked={draft.showLastActive} onChange={() => updateDraft("showLastActive", !draft.showLastActive)} icon={<Clock3 size={15} />} />
                <ToggleRow label="Show upcoming participation by default" helper="Events you are accepted/applied for can appear on your profile." checked={draft.showUpcomingEvents} onChange={() => updateDraft("showUpcomingEvents", !draft.showUpcomingEvents)} icon={<Calendar size={15} />} />
                <ToggleRow label="Allow portal direct messages" helper="Members can start a portal message without seeing your private email." checked={draft.allowDirectMessages} onChange={() => updateDraft("allowDirectMessages", !draft.allowDirectMessages)} icon={<Bell size={15} />} />
              </div>
            </div>
          ) : null}

          {active === "data" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Data & account requests</h2>
                <p className="mt-1 text-[12.5px] leading-5 text-[#7c8584]">
                  A concept for clearer user control: members can understand what data may be exported and which account lifecycle requests need review.
                </p>
              </div>

              <div className="rounded-[10px] border border-[#d8e9f2] bg-[#f6fbfd] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-black text-[#15201c]">Export my portal data</div>
                    <div className="mt-1 text-[12px] leading-5 text-[#5f7885]">
                      Select which categories would be included in a downloadable archive.
                    </div>
                  </div>
                  <Pill tone="blue">{exportScope}/4 selected</Pill>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <ToggleRow label="Profile and contact data" helper="Identity fields, LG, bio, interests and public contact preferences." checked={draft.includeProfileData} onChange={() => updateDraft("includeProfileData", !draft.includeProfileData)} icon={<User size={15} />} />
                  <ToggleRow label="Application answers" helper="Submitted motivation answers and application status metadata." checked={draft.includeApplicationData} onChange={() => updateDraft("includeApplicationData", !draft.includeApplicationData)} icon={<FileText size={15} />} />
                  <ToggleRow label="Event participation history" helper="Attended, accepted and upcoming participation records." checked={draft.includeEventHistory} onChange={() => updateDraft("includeEventHistory", !draft.includeEventHistory)} icon={<Calendar size={15} />} />
                  <ToggleRow label="Role and group history" helper="Verified roles, committee memberships and ESTIEM Group relations." checked={draft.includeRoleHistory} onChange={() => updateDraft("includeRoleHistory", !draft.includeRoleHistory)} icon={<Globe2 size={15} />} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="cta-button gap-2" onClick={() => setConfirm("export")}>
                    <Download size={15} />
                    Request export
                  </button>
                  <Link href="/support" className="back-button gap-2 no-underline">
                    <ShieldCheck size={15} />
                    Privacy support
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <button className="flex w-full items-start gap-3 rounded-[9px] border border-[#e4e8e7] bg-white p-4 text-left hover:border-[#205e44]" onClick={() => setConfirm("deactivate")}>
                  <UserX size={18} color="#205e44" />
                  <span>
                    <span className="block text-[13px] font-black text-[#16201d]">Request account deactivation</span>
                    <span className="mt-1 block text-[12px] leading-5 text-[#7c8584]">
                      Temporarily remove portal access after admin review.
                    </span>
                  </span>
                </button>
                <button className="flex w-full items-start gap-3 rounded-[9px] border border-[#ecd6d4] bg-[#fff8f7] p-4 text-left hover:border-[#761214]" onClick={() => setConfirm("delete")}>
                  <Trash2 size={18} color="#761214" />
                  <span>
                    <span className="block text-[13px] font-black text-[#761214]">Request account deletion</span>
                    <span className="mt-1 block text-[12px] leading-5 text-[#8a5f5f]">
                      Start a reviewed deletion request with legal and membership checks.
                    </span>
                  </span>
                </button>
              </div>

              <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
                  <History size={15} color="#205e44" />
                  Request history concept
                </div>
                <div className="grid gap-2">
                  {[
                    ["Data export", "Completed", "Prepared on 12 Jun 2026"],
                    ["Visibility review", "Resolved", "Email search disabled"],
                    ["Account lifecycle", "No open request", "Deletion/deactivation requests require review"],
                  ].map(([title, status, meta]) => (
                    <div key={title} className="grid gap-2 rounded-[8px] bg-white p-3 sm:grid-cols-[minmax(0,1fr)_120px]">
                      <span className="min-w-0">
                        <span className="block text-[12.5px] font-black text-[#16201d]">{title}</span>
                        <span className="mt-0.5 block text-[11.5px] leading-4 text-[#7c8584]">{meta}</span>
                      </span>
                      <span className="text-[11.5px] font-black text-[#205e44] sm:text-right">{status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[9px] border border-[#fae6cd] bg-[#fffaf4] p-3 text-[12.5px] leading-5 text-[#7a5b2f]">
                This is intentionally framed as a GDPR-aligned user control concept. Final legal wording and retention rules should be aligned with the responsible board member and FLC.
              </div>
            </div>
          ) : null}

          {active === "connections" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Connected accounts</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Keep public contact links and calendar helpers under member control.</p>
              </div>
              <div className="grid gap-3">
                <ToggleRow label="LinkedIn connected" helper="Show LinkedIn on your public contact cards." checked={draft.linkedinConnected} onChange={() => updateDraft("linkedinConnected", !draft.linkedinConnected)} icon={<Linkedin size={15} />} />
                <ToggleRow label="Instagram connected" helper="Show Instagram handle on member profile contact." checked={draft.instagramConnected} onChange={() => updateDraft("instagramConnected", !draft.instagramConnected)} icon={<Globe2 size={15} />} />
                <ToggleRow label="Calendar connected" helper="Add accepted events and reminders to your calendar." checked={draft.calendarConnected} onChange={() => updateDraft("calendarConnected", !draft.calendarConnected)} icon={<Calendar size={15} />} />
              </div>
              <div className="rounded-[9px] border border-[#d8e9f2] bg-[#f6fbfd] p-3 text-[12.5px] leading-5 text-[#1f5f7f]">
                Profile links can be edited in <Link href="/profile/edit" className="font-black text-[#205e44]">Edit profile</Link>. Connections here decide whether those integrations are active.
              </div>
            </div>
          ) : null}

          {active === "security" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Security</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Prototype controls for login safety and active sessions.</p>
              </div>
              <div className="grid gap-3">
                <ToggleRow label="Two-factor authentication" helper="Require an extra confirmation when signing in on new devices." checked={draft.twoFactor} onChange={() => updateDraft("twoFactor", !draft.twoFactor)} icon={<KeyRound size={15} />} />
                <ToggleRow label="Trust this device" helper="Keep this browser trusted for faster sign-in." checked={draft.trustedDevice} onChange={() => updateDraft("trustedDevice", !draft.trustedDevice)} icon={<Laptop size={15} />} />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  ["Current browser", "Mac · Istanbul · active now", Laptop],
                  ["Mobile session", "iPhone · Warsaw · 2 days ago", Smartphone],
                ].map(([title, meta, Icon]) => (
                  <div key={title as string} className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                    <Icon size={18} color="#205e44" />
                    <div className="mt-2 text-[13px] font-black text-[#16201d]">{title as string}</div>
                    <div className="mt-1 text-[12px] text-[#7c8584]">{meta as string}</div>
                  </div>
                ))}
              </div>
              <button className="back-button gap-2" onClick={() => setConfirm("password")}>
                <KeyRound size={15} />
                Change password
              </button>
            </div>
          ) : null}

          {active === "danger" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Danger zone</h2>
                <p className="mt-1 text-[12.5px] leading-5 text-[#7c8584]">
                  Sensitive account actions are kept separate, confirmed and routed to the right responsible people.
                </p>
              </div>
              <button className="flex w-full items-start gap-3 rounded-[9px] border border-[#ecd6d4] bg-[#fff8f7] p-4 text-left hover:border-[#761214]" onClick={() => setConfirm("deactivate")}>
                <UserX size={18} color="#761214" />
                <span>
                  <span className="block text-[13px] font-black text-[#761214]">Request account deactivation</span>
                  <span className="mt-1 block text-[12px] leading-5 text-[#8a5f5f]">Remove access after an admin review while preserving records that must stay stored.</span>
                </span>
              </button>
              <button className="flex w-full items-start gap-3 rounded-[9px] border border-[#ecd6d4] bg-[#fff8f7] p-4 text-left hover:border-[#761214]" onClick={() => setConfirm("delete")}>
                <Trash2 size={18} color="#761214" />
                <span>
                  <span className="block text-[13px] font-black text-[#761214]">Request account deletion</span>
                  <span className="mt-1 block text-[12px] leading-5 text-[#8a5f5f]">Ask for personal data deletion where possible after legal, membership and archive checks.</span>
                </span>
              </button>
              <Link href="/support" className="flex w-full items-start gap-3 rounded-[9px] border border-[#e4e8e7] bg-white p-4 text-left no-underline hover:border-[#205e44]">
                <ShieldCheck size={18} color="#205e44" />
                <span>
                  <span className="block text-[13px] font-black text-[#16201d]">Open a privacy support request</span>
                  <span className="mt-1 block text-[12px] leading-5 text-[#7c8584]">Route a data/privacy question through the support intake concept.</span>
                </span>
              </Link>
            </div>
          ) : null}
        </section>

        <aside className="min-w-0 space-y-4 lg:sticky lg:top-[86px] lg:self-start">
          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-3">
              <Avatar name="Marta Kowalska" size={42} />
              <div className="min-w-0">
                <div className="truncate text-[13.5px] font-black text-[#16201d]">Marta Kowalska</div>
                <div className="text-[11.5px] text-[#7c8584]">Member · LG Krakow</div>
              </div>
            </div>
            <div className="grid gap-2 text-[12.5px] font-bold text-[#586360]">
              {[
                ["Language", draft.language],
                ["Timezone", draft.timezone],
                ["Theme", draft.theme],
                ["Recovery", draft.recoveryEmail ? "Set" : "Missing"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 rounded-[8px] bg-[#f8faf9] px-3 py-2">
                  <span>{label}</span>
                  <span className="truncate text-[#16201d]">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <Lock size={15} color="#205e44" />
              Privacy snapshot
            </div>
            <div className="grid gap-2 text-[12.5px] font-bold text-[#586360]">
              {[
                ["Directory", draft.directoryVisible ? "Visible" : "Hidden"],
                ["Email search", draft.searchableByEmail ? "Allowed" : "Blocked"],
                ["Last active", draft.showLastActive ? "Shown" : "Hidden"],
                ["Messages", draft.allowDirectMessages ? "Allowed" : "Blocked"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 rounded-[8px] bg-[#f8faf9] px-3 py-2">
                  <span>{label}</span>
                  <span className="text-[#16201d]">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <Database size={15} color="#205e44" />
              Data controls
            </div>
            <div className="grid gap-2 text-[12.5px] font-bold text-[#586360]">
              {[
                ["Export scope", `${exportScope}/4 sections`],
                ["Account deletion", "Request only"],
                ["Deactivation", "Admin review"],
                ["Privacy route", "Support intake"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 rounded-[8px] bg-[#f8faf9] px-3 py-2">
                  <span>{label}</span>
                  <span className="text-[#16201d]">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <Moon size={15} color="#205e44" />
              Notification rhythm
            </div>
            <div className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3 text-[12.5px] leading-5 text-[#586360]">
              {notificationCount} notification categories are active. Application updates stay recommended while you have active applications.
            </div>
          </section>
        </aside>
      </div>

      {confirm ? (
        <SettingsModal
          title={confirmTitle}
          close={() => setConfirm(null)}
        >
          <div className="p-5">
            <p className="m-0 text-[13px] leading-6 text-[#586360]">{confirmCopy}</p>
            <div className="mt-5 flex justify-end gap-2">
              <button className="back-button" onClick={() => setConfirm(null)}>
                Cancel
              </button>
              <button
                className={cx("cta-button gap-2", (confirm === "deactivate" || confirm === "delete") && "!border-[#761214] !bg-[#761214]")}
                onClick={() => {
                  setConfirm(null);
                  showToast(confirmAction);
                }}
              >
                {confirm === "delete" ? <Trash2 size={15} /> : confirm === "deactivate" ? <UserX size={15} /> : confirm === "export" ? <Download size={15} /> : <KeyRound size={15} />}
                Confirm
              </button>
            </div>
          </div>
        </SettingsModal>
      ) : null}

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-[140] -translate-x-1/2 rounded-full bg-[#16201d] px-4 py-2 text-[12.5px] font-bold text-white shadow-[0_12px_30px_rgba(16,32,28,.25)]">
          {toast}
        </div>
      ) : null}
    </PortalChrome>
  );
}
