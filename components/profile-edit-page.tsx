"use client";

import {
  ArrowLeft,
  Camera,
  Check,
  Eye,
  Globe2,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";
import { EstiemMember, estiemMembers } from "@/lib/portal-data";
import { Avatar, cx, DotBadge, Pill } from "./portal-ui";
import { PortalChrome } from "./portal-chrome";

type EditSection = "photo" | "identity" | "contact" | "story" | "interests" | "roles" | "privacy";

type ProfileDraft = {
  name: string;
  firstName: string;
  headline: string;
  bio: string;
  localGroup: string;
  city: string;
  country: string;
  region: string;
  email: string;
  linkedin: string;
  instagram: string;
  roleTags: string[];
  interests: string[];
  openToHelp: string[];
  photoUploaded: boolean;
  photoCropZoom: number;
  photoCropX: number;
  photoCropY: number;
  openToContact: boolean;
  openToExchange: boolean;
  visibleInDirectory: boolean;
  showPhoto: boolean;
  showEmail: boolean;
  showSocials: boolean;
  showEvents: boolean;
  showUpcoming: boolean;
};

const sections: Array<{ key: EditSection; label: string; sub: string }> = [
  { key: "photo", label: "Photo", sub: "Avatar, crop and visibility" },
  { key: "identity", label: "Identity", sub: "Name, location and headline" },
  { key: "contact", label: "Contact", sub: "Email and socials" },
  { key: "story", label: "Story", sub: "Bio and public intro" },
  { key: "interests", label: "Interests", sub: "Topics and help offers" },
  { key: "roles", label: "Roles", sub: "Verified ESTIEM context" },
  { key: "privacy", label: "Privacy", sub: "Directory visibility" },
];

function makeDraft(member: EstiemMember): ProfileDraft {
  return {
    name: member.name,
    firstName: member.firstName,
    headline: member.headline,
    bio: member.bio,
    localGroup: member.localGroup,
    city: member.city,
    country: member.country,
    region: member.region,
    email: member.email,
    linkedin: member.linkedin,
    instagram: member.instagram,
    roleTags: member.roleTags,
    interests: member.interests,
    openToHelp: member.openToHelp,
    photoUploaded: false,
    photoCropZoom: 36,
    photoCropX: 50,
    photoCropY: 50,
    openToContact: member.openToContact,
    openToExchange: member.openToExchange,
    visibleInDirectory: true,
    showPhoto: true,
    showEmail: true,
    showSocials: true,
    showEvents: true,
    showUpcoming: true,
  };
}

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

function ChipEditor({
  label,
  values,
  value,
  placeholder,
  setValue,
  addValue,
  removeValue,
}: {
  label: string;
  values: string[];
  value: string;
  placeholder: string;
  setValue: (value: string) => void;
  addValue: () => void;
  removeValue: (value: string) => void;
}) {
  return (
    <section className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
      <div className="mb-3 text-[13px] font-black text-[#16201d]">{label}</div>
      <div className="mb-3 flex flex-wrap gap-2">
        {values.map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5 rounded-full border border-[#d8e7df] bg-white px-2.5 py-1 text-[12px] font-bold text-[#2c4a3e]">
            {item}
            <button className="inline-flex text-[#7c8584] hover:text-[#761214]" aria-label={`Remove ${item}`} onClick={() => removeValue(item)}>
              <X size={13} />
            </button>
          </span>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input
          className={inputClass("bg-white")}
          value={value}
          placeholder={placeholder}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addValue();
            }
          }}
        />
        <button className="cta-button gap-2" onClick={addValue}>
          <Plus size={14} />
          Add
        </button>
      </div>
    </section>
  );
}

function ProfilePhotoPreview({
  draft,
  size,
  className,
}: {
  draft: ProfileDraft;
  size: number;
  className?: string;
}) {
  if (!draft.showPhoto) {
    return (
      <span
        className={cx("inline-flex flex-none items-center justify-center rounded-full bg-[#eef1f0] text-[#7c8584]", className)}
        style={{ width: size, height: size }}
      >
        <User size={Math.max(18, size * 0.34)} />
      </span>
    );
  }

  if (!draft.photoUploaded) {
    return <Avatar name={draft.name || "ESTIEM Member"} size={size} className={className} />;
  }

  const initials = draft.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const zoom = 1 + draft.photoCropZoom / 110;
  const shiftX = (draft.photoCropX - 50) / 4;
  const shiftY = (draft.photoCropY - 50) / 4;

  return (
    <span
      className={cx("relative inline-flex flex-none items-center justify-center overflow-hidden rounded-full bg-[#205e44] text-white", className)}
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-[-18%]"
        style={{
          transform: `translate(${shiftX}px, ${shiftY}px) scale(${zoom})`,
          background:
            "radial-gradient(circle at 52% 32%, #f7d7bb 0 13%, transparent 14%), radial-gradient(circle at 48% 44%, #c98460 0 22%, transparent 23%), linear-gradient(140deg,#163e31 0%,#205e44 38%,#3491bd 72%,#f78f1e 100%)",
        }}
      />
      <span className="absolute inset-x-[23%] bottom-[18%] h-[30%] rounded-t-full bg-[#f1c7a7]/85" />
      <span className="relative font-black tracking-[.04em]" style={{ fontSize: Math.max(12, size * 0.27) }}>
        {initials || "ME"}
      </span>
    </span>
  );
}

function EditModal({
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
      <div className="fixed left-1/2 top-1/2 z-[131] w-[min(540px,calc(100vw-28px))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[12px] border border-[#e0e5e3] bg-white shadow-[0_24px_70px_rgba(16,32,28,.22)]">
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

export function ProfileEditPage() {
  const member = estiemMembers.find((item) => item.id === "marta-kowalska") ?? estiemMembers[0];
  const initialDraft = useMemo(() => makeDraft(member), [member]);
  const [draft, setDraft] = useState<ProfileDraft>(initialDraft);
  const [active, setActive] = useState<EditSection>("identity");
  const [interestInput, setInterestInput] = useState("");
  const [helpInput, setHelpInput] = useState("");
  const [dirty, setDirty] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setConfirmOpen(false);
        setPreviewOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const updateDraft = <K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) => {
    setDirty(true);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const completion = [
    { key: "identity" as EditSection, label: "Name, headline and location", done: Boolean(draft.name.trim() && draft.headline.trim() && draft.city.trim()) },
    { key: "contact" as EditSection, label: "Contact channels are present", done: Boolean(draft.email.trim() && (draft.linkedin.trim() || draft.instagram.trim())) },
    { key: "story" as EditSection, label: "Bio has enough context", done: draft.bio.trim().length >= 90 },
    { key: "interests" as EditSection, label: "Interests and help offers are clear", done: draft.interests.length >= 3 && draft.openToHelp.length >= 2 },
    { key: "privacy" as EditSection, label: "Visibility preferences reviewed", done: draft.visibleInDirectory },
  ];
  const completeCount = completion.filter((item) => item.done).length;
  const progress = Math.round((completeCount / completion.length) * 100);
  const canPublish = completion.every((item) => item.done);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const addChip = (field: "interests" | "openToHelp", value: string, reset: (value: string) => void) => {
    const clean = value.trim();
    if (!clean) return;
    setDirty(true);
    setDraft((current) => {
      if (current[field].some((item) => item.toLowerCase() === clean.toLowerCase())) return current;
      return { ...current, [field]: [...current[field], clean] };
    });
    reset("");
  };

  const removeChip = (field: "interests" | "openToHelp", value: string) => {
    setDirty(true);
    setDraft((current) => ({ ...current, [field]: current[field].filter((item) => item !== value) }));
  };

  const resetDraft = () => {
    setDraft(initialDraft);
    setDirty(false);
    showToast("Profile changes reset");
  };

  const saveDraft = () => {
    showToast("Profile draft saved");
  };

  const publishChanges = () => {
    if (!canPublish) {
      const firstMissing = completion.find((item) => !item.done);
      setActive(firstMissing?.key ?? "identity");
      showToast("Complete the highlighted profile sections first.");
      return;
    }
    setConfirmOpen(true);
  };

  return (
    <PortalChrome active="estiemers">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link href="/estiemers/marta-kowalska" className="inline-flex items-center gap-2 text-[12.5px] font-black text-[#205e44] no-underline">
          <ArrowLeft size={15} />
          Back to my profile
        </Link>
        <div className="flex flex-wrap gap-2">
          <button className="back-button gap-2" onClick={resetDraft} disabled={!dirty}>
            <RotateCcw size={15} />
            Reset
          </button>
          <button className="back-button gap-2" onClick={saveDraft}>
            <Save size={15} />
            Save draft
          </button>
          <button className="back-button gap-2" onClick={() => setPreviewOpen(true)}>
            <Eye size={15} />
            Preview
          </button>
          <button className="cta-button gap-2" onClick={publishChanges}>
            <ShieldCheck size={15} />
            Publish changes
          </button>
        </div>
      </div>

      <section className="mb-5 overflow-hidden rounded-[12px] border border-[#dbe4e1] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
        <div className="h-1 bg-[linear-gradient(90deg,#205e44_0_24%,#761214_24%_43%,#0c2b5e_43%_62%,#f78f1e_62%_81%,#3491bd_81%_100%)]" />
        <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex min-w-0 gap-4 max-[620px]:flex-col">
            <div className="relative h-[86px] w-[86px] flex-none">
              <ProfilePhotoPreview draft={draft} size={86} className="ring-4 ring-[#e8f3ee]" />
              <button className="absolute -bottom-1 -right-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#cdd6d3] bg-white text-[#205e44] shadow-sm" aria-label="Upload profile photo" onClick={() => setActive("photo")}>
                <Camera size={16} />
              </button>
            </div>
            <div className="min-w-0">
              <div className="eyebrow">Member self-service</div>
              <h1 className="m-0 mt-1 text-[27px] font-black leading-tight tracking-[-.02em] text-[#15201c]">
                Edit my profile
              </h1>
              <p className="m-0 mt-2 max-w-[720px] text-[13.5px] leading-6 text-[#6c7674]">
                Keep your ESTIEMers directory profile useful, contactable and privacy-aware without needing an admin.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <DotBadge status={member.status} />
                <Pill tone={draft.visibleInDirectory ? "green" : "neutral"}>{draft.visibleInDirectory ? "Visible in directory" : "Hidden from directory"}</Pill>
                <Pill tone={dirty ? "orange" : "green"}>{dirty ? "Unsaved changes" : "Saved"}</Pill>
              </div>
            </div>
          </div>
          <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
            <div className="mb-2 flex items-center justify-between text-[12px] font-extrabold text-[#586360]">
              <span>Profile readiness</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#e3e9e7]">
              <div className="h-full rounded-full bg-[#205e44]" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-3 grid gap-1.5">
              {completion.map((item) => (
                <button
                  key={item.label}
                  className="flex items-center gap-2 text-left text-[11.5px] font-bold text-[#6c7674]"
                  onClick={() => setActive(item.key)}
                >
                  <span className={cx("inline-flex h-4 w-4 items-center justify-center rounded-full", item.done ? "bg-[#205e44] text-white" : "bg-[#fdf2e2] text-[#a85e08]")}>
                    {item.done ? <Check size={10} /> : null}
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mb-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-[10px] border border-[#cfe6db] bg-[#f5fbf8] p-4">
          <div className="mb-2 flex items-center gap-2 text-[13px] font-black text-[#1c6647]">
            <User size={15} />
            Self-editable profile fields
          </div>
          <div className="flex flex-wrap gap-2">
            {["Photo", "Bio", "Headline", "Contact", "Socials", "Interests", "Privacy"].map((item) => (
              <Pill key={item} tone="green">{item}</Pill>
            ))}
          </div>
        </div>
        <div className="rounded-[10px] border border-[#fae6cd] bg-[#fff8ee] p-4">
          <div className="mb-2 flex items-center gap-2 text-[13px] font-black text-[#a85e08]">
            <Lock size={15} />
            Verified by admins
          </div>
          <div className="flex flex-wrap gap-2">
            {["Local Group membership", "Board roles", "Committee roles", "Central permissions"].map((item) => (
              <Pill key={item} tone="orange">{item}</Pill>
            ))}
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-5 lg:grid-cols-[240px_minmax(0,1fr)_340px]">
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
              <span className={cx("mt-0.5 h-2.5 w-2.5 flex-none rounded-full", active === section.key ? "bg-[#205e44]" : "bg-[#cfd8d5]")} />
              <span>
                <span className="block text-[13px] font-black text-[#16201d]">{section.label}</span>
                <span className="mt-0.5 block text-[11.5px] leading-4 text-[#7c8584]">{section.sub}</span>
              </span>
            </button>
          ))}
        </aside>

        <section className="min-w-0 rounded-[12px] border border-[#e4e8e7] bg-white p-5">
          {active === "photo" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Profile photo</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Members can update their own photo. The crop preview is what appears in directory cards and profile headers.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
                <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4 text-center">
                  <div className="mx-auto inline-flex h-[154px] w-[154px] items-center justify-center rounded-full bg-white shadow-inner">
                    <ProfilePhotoPreview draft={draft} size={138} />
                  </div>
                  <div className="mt-3 text-[12px] font-bold text-[#7c8584]">
                    {!draft.showPhoto ? "Photo hidden" : draft.photoUploaded ? "Photo selected" : "Using initials until a photo is added"}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <button
                      className="cta-button gap-2"
                      onClick={() => {
                        updateDraft("photoUploaded", true);
                        updateDraft("showPhoto", true);
                        showToast("Photo selected for crop");
                      }}
                    >
                      <Upload size={15} />
                      Choose photo
                    </button>
                    <button
                      className="back-button justify-center gap-2"
                      disabled={!draft.photoUploaded}
                      onClick={() => {
                        updateDraft("photoUploaded", false);
                        updateDraft("photoCropZoom", 36);
                        updateDraft("photoCropX", 50);
                        updateDraft("photoCropY", 50);
                        showToast("Photo removed");
                      }}
                    >
                      <Trash2 size={15} />
                      Remove photo
                    </button>
                  </div>
                  <div className="rounded-[10px] border border-[#e4e8e7] bg-white p-4">
                    <div className="mb-3 text-[13px] font-black text-[#16201d]">Crop controls</div>
                    <label className="mb-3 block">
                      {fieldLabel("Zoom", "Adjust face framing")}
                      <input
                        className="w-full accent-[#205e44]"
                        type="range"
                        min="0"
                        max="80"
                        value={draft.photoCropZoom}
                        onChange={(event) => updateDraft("photoCropZoom", Number(event.target.value))}
                        disabled={!draft.photoUploaded || !draft.showPhoto}
                      />
                    </label>
                    <label className="mb-3 block">
                      {fieldLabel("Horizontal focus")}
                      <input
                        className="w-full accent-[#205e44]"
                        type="range"
                        min="0"
                        max="100"
                        value={draft.photoCropX}
                        onChange={(event) => updateDraft("photoCropX", Number(event.target.value))}
                        disabled={!draft.photoUploaded || !draft.showPhoto}
                      />
                    </label>
                    <label className="block">
                      {fieldLabel("Vertical focus")}
                      <input
                        className="w-full accent-[#205e44]"
                        type="range"
                        min="0"
                        max="100"
                        value={draft.photoCropY}
                        onChange={(event) => updateDraft("photoCropY", Number(event.target.value))}
                        disabled={!draft.photoUploaded || !draft.showPhoto}
                      />
                    </label>
                  </div>
                  <ToggleRow
                    label="Show profile photo"
                    helper="If off, directory cards and profile pages use a neutral placeholder instead."
                    checked={draft.showPhoto}
                    onChange={() => updateDraft("showPhoto", !draft.showPhoto)}
                    icon={<Camera size={15} />}
                  />
                </div>
              </div>
              <div className="rounded-[9px] border border-[#d8e9f2] bg-[#f6fbfd] p-3 text-[12.5px] leading-5 text-[#1f5f7f]">
                Profile photos, bio, contact links and privacy preferences are member-managed. Verified roles and Local Group membership stay connected to their source admins.
              </div>
            </div>
          ) : null}

          {active === "identity" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Identity</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">This is the first thing members see in directory search and profile previews.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  {fieldLabel("Display name")}
                  <input className={inputClass()} value={draft.name} onChange={(event) => updateDraft("name", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("First name", "Used in messages and softer UI copy")}
                  <input className={inputClass()} value={draft.firstName} onChange={(event) => updateDraft("firstName", event.target.value)} />
                </label>
                <label className="md:col-span-2">
                  {fieldLabel("Headline")}
                  <input className={inputClass()} value={draft.headline} onChange={(event) => updateDraft("headline", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Local Group")}
                  <input className={inputClass()} value={draft.localGroup} onChange={(event) => updateDraft("localGroup", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Region")}
                  <input className={inputClass()} value={draft.region} onChange={(event) => updateDraft("region", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("City")}
                  <input className={inputClass()} value={draft.city} onChange={(event) => updateDraft("city", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Country")}
                  <input className={inputClass()} value={draft.country} onChange={(event) => updateDraft("country", event.target.value)} />
                </label>
              </div>
              <div className="rounded-[9px] border border-[#d8e9f2] bg-[#f6fbfd] p-3 text-[12.5px] leading-5 text-[#1f5f7f]">
                Local Group and verified role history will eventually come from portal permissions. This prototype keeps them editable to test the UX.
              </div>
            </div>
          ) : null}

          {active === "contact" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Contact</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Choose what other ESTIEMers can use when they contact you.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="md:col-span-2">
                  {fieldLabel("ESTIEM email")}
                  <input className={inputClass()} type="email" value={draft.email} onChange={(event) => updateDraft("email", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("LinkedIn")}
                  <input className={inputClass()} value={draft.linkedin} onChange={(event) => updateDraft("linkedin", event.target.value)} />
                </label>
                <label>
                  {fieldLabel("Instagram")}
                  <input className={inputClass()} value={draft.instagram} onChange={(event) => updateDraft("instagram", event.target.value)} />
                </label>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <ToggleRow
                  label="Open to contact"
                  helper="Show a clear contact signal on your public profile."
                  checked={draft.openToContact}
                  onChange={() => updateDraft("openToContact", !draft.openToContact)}
                  icon={<Mail size={15} />}
                />
                <ToggleRow
                  label="Open to exchange questions"
                  helper="Let members ask about visits, hosting and LG exchanges."
                  checked={draft.openToExchange}
                  onChange={() => updateDraft("openToExchange", !draft.openToExchange)}
                  icon={<Users size={15} />}
                />
              </div>
            </div>
          ) : null}

          {active === "story" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Story</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Write for another member who wants to know whether you are the right person to ask.</p>
              </div>
              <label className="block">
                {fieldLabel("What you need to know about me", `${draft.bio.trim().length} characters`)}
                <textarea
                  className={inputClass("min-h-[190px] resize-y leading-6")}
                  value={draft.bio}
                  onChange={(event) => updateDraft("bio", event.target.value)}
                />
              </label>
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  ["Good", "Specific roles and helpful topics"],
                  ["Better", "One sentence about how you joined"],
                  ["Avoid", "Private phone numbers or inside jokes"],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3">
                    <div className="text-[12.5px] font-black text-[#16201d]">{title}</div>
                    <div className="mt-1 text-[11.5px] leading-5 text-[#7c8584]">{copy}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {active === "interests" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Interests and help offers</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">These power directory search and make profiles feel useful instead of decorative.</p>
              </div>
              <ChipEditor
                label="Interests"
                values={draft.interests}
                value={interestInput}
                placeholder="Add interest, e.g. training"
                setValue={setInterestInput}
                addValue={() => addChip("interests", interestInput, setInterestInput)}
                removeValue={(value) => removeChip("interests", value)}
              />
              <ChipEditor
                label="Open to help with"
                values={draft.openToHelp}
                value={helpInput}
                placeholder="Add help offer, e.g. board handover"
                setValue={setHelpInput}
                addValue={() => addChip("openToHelp", helpInput, setHelpInput)}
                removeValue={(value) => removeChip("openToHelp", value)}
              />
            </div>
          ) : null}

          {active === "roles" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Roles</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Verified roles explain your ESTIEM context. Self-edits here are shown as profile tags only.</p>
              </div>
              <section className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
                <div className="mb-3 text-[13px] font-black text-[#16201d]">Profile role tags</div>
                <div className="flex flex-wrap gap-2">
                  {draft.roleTags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#d8e7df] bg-white px-2.5 py-1 text-[12px] font-bold text-[#2c4a3e]">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
              <div className="grid gap-3">
                {member.roles.map((role) => (
                  <div key={`${role.title}-${role.org}`} className="rounded-[9px] border border-[#e4e8e7] bg-white p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-[14px] font-black text-[#15201c]">{role.title}</div>
                        <div className="mt-1 text-[12.5px] font-semibold text-[#6c7674]">{role.org} · {role.period}</div>
                      </div>
                      <Pill tone={role.scope === "Local" ? "green" : "blue"}>{role.scope}</Pill>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-[9px] border border-[#fae6cd] bg-[#fff8ee] p-3 text-[12.5px] leading-5 text-[#6f532b]">
                To change verified roles, the related Local Group or committee admin should update the role source. This page can still preview the desired self-service UX.
              </div>
            </div>
          ) : null}

          {active === "privacy" ? (
            <div className="space-y-4">
              <div>
                <h2 className="m-0 text-[18px] font-black text-[#15201c]">Privacy and visibility</h2>
                <p className="mt-1 text-[12.5px] text-[#7c8584]">Make contact useful without making everything public by accident.</p>
              </div>
              <div className="grid gap-3">
                <ToggleRow
                  label="Show me in ESTIEMers directory"
                  helper="If off, only admins and direct links can see this prototype profile."
                  checked={draft.visibleInDirectory}
                  onChange={() => updateDraft("visibleInDirectory", !draft.visibleInDirectory)}
                  icon={<Globe2 size={15} />}
                />
                <ToggleRow
                  label="Show email shortcut"
                  helper="Members can open their mail client from your profile."
                  checked={draft.showEmail}
                  onChange={() => updateDraft("showEmail", !draft.showEmail)}
                  icon={<Mail size={15} />}
                />
                <ToggleRow
                  label="Show socials"
                  helper="LinkedIn and Instagram appear in contact cards."
                  checked={draft.showSocials}
                  onChange={() => updateDraft("showSocials", !draft.showSocials)}
                  icon={<Linkedin size={15} />}
                />
                <ToggleRow
                  label="Show attended events"
                  helper="Past ESTIEM activity helps people understand your background."
                  checked={draft.showEvents}
                  onChange={() => updateDraft("showEvents", !draft.showEvents)}
                  icon={<Sparkles size={15} />}
                />
                <ToggleRow
                  label="Show upcoming participation"
                  helper="Useful for finding people before events, but can be hidden."
                  checked={draft.showUpcoming}
                  onChange={() => updateDraft("showUpcoming", !draft.showUpcoming)}
                  icon={<Eye size={15} />}
                />
              </div>
            </div>
          ) : null}
        </section>

        <aside className="min-w-0 space-y-4 lg:sticky lg:top-[86px] lg:self-start">
          <section className="overflow-hidden rounded-[12px] border border-[#e4e8e7] bg-white shadow-[0_1px_2px_rgba(16,32,28,.04)]">
            <div className="bg-[linear-gradient(135deg,#205e44,#0c2b5e)] p-4 text-white">
              <div className="mb-3 flex items-center justify-between gap-3">
                <ProfilePhotoPreview draft={draft} size={54} className="ring-2 ring-white/30" />
                <Pill tone={draft.visibleInDirectory ? "green" : "neutral"}>{draft.visibleInDirectory ? "Directory" : "Hidden"}</Pill>
              </div>
              <h3 className="m-0 text-[21px] font-black leading-tight">{draft.name || "Your name"}</h3>
              <p className="m-0 mt-1 text-[13px] font-bold leading-5 text-white/80">{draft.headline || "Add a headline"}</p>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[12px] font-semibold text-white/76">
                <span className="inline-flex items-center gap-1"><Users size={13} />LG {draft.localGroup || "Local Group"}</span>
                <span className="inline-flex items-center gap-1"><MapPin size={13} />{draft.city || "City"}, {draft.country || "Country"}</span>
              </div>
            </div>
            <div className="space-y-4 p-4">
              <div>
                <div className="text-[11px] font-black uppercase tracking-[.06em] text-[#8a938f]">Public bio</div>
                <p className="mt-2 line-clamp-5 text-[12.5px] leading-5 text-[#586360]">{draft.bio || "Write a short bio so other ESTIEMers know when to contact you."}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {draft.interests.slice(0, 5).map((interest) => <Pill key={interest} tone="neutral">{interest}</Pill>)}
              </div>
              <div className="rounded-[9px] border border-[#e4e8e7] bg-[#f8faf9] p-3">
                <div className="text-[11px] font-black uppercase tracking-[.06em] text-[#8a938f]">Open to help with</div>
                <div className="mt-2 grid gap-1.5">
                  {draft.openToHelp.slice(0, 3).map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[12.5px] font-bold text-[#2c3633]">
                      <Sparkles size={14} color="#f78f1e" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-[8px] border border-[#e4e8e7] p-3">
                  <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">Email</div>
                  <div className="mt-1 truncate text-[12px] font-bold text-[#16201d]">{draft.showEmail ? draft.email : "Hidden"}</div>
                </div>
                <div className="rounded-[8px] border border-[#e4e8e7] p-3">
                  <div className="text-[10.5px] font-black uppercase tracking-[.06em] text-[#8a938f]">Socials</div>
                  <div className="mt-1 truncate text-[12px] font-bold text-[#16201d]">{draft.showSocials ? "Visible" : "Hidden"}</div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-[12px] border border-[#e4e8e7] bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-black text-[#15201c]">
              <Lock size={15} color="#205e44" />
              Privacy snapshot
            </div>
            <div className="grid gap-2 text-[12.5px] font-bold text-[#586360]">
              {[
                ["Directory visibility", draft.visibleInDirectory ? "Visible" : "Hidden"],
                ["Email shortcut", draft.showEmail ? "Visible" : "Hidden"],
                ["Social links", draft.showSocials ? "Visible" : "Hidden"],
                ["Events", draft.showEvents ? "Visible" : "Hidden"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 rounded-[8px] bg-[#f8faf9] px-3 py-2">
                  <span>{label}</span>
                  <span className="text-[#16201d]">{value}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {confirmOpen ? (
        <EditModal title="Publish profile changes?" close={() => setConfirmOpen(false)}>
          <div className="p-5">
            <p className="m-0 text-[13px] leading-6 text-[#586360]">
              Your profile preview will update in the ESTIEMers directory. Verified roles may still require Local Group or committee admin confirmation later.
            </p>
            <div className="mt-4 rounded-[9px] border border-[#cfe6db] bg-[#f5fbf8] p-3 text-[12.5px] leading-5 text-[#1c6647]">
              Public visibility: {draft.visibleInDirectory ? "shown in directory" : "hidden from directory"} · contact: {draft.openToContact ? "open" : "limited"}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button className="back-button" onClick={() => setConfirmOpen(false)}>
                Cancel
              </button>
              <button
                className="cta-button gap-2"
                onClick={() => {
                  setDirty(false);
                  setConfirmOpen(false);
                  showToast("Profile changes published");
                }}
              >
                <Upload size={15} />
                Publish
              </button>
            </div>
          </div>
        </EditModal>
      ) : null}

      {previewOpen ? (
        <EditModal title="Public profile preview" close={() => setPreviewOpen(false)}>
          <div className="max-h-[72vh] overflow-auto p-5">
            <div className="rounded-[10px] border border-[#e4e8e7] bg-[#f8faf9] p-4">
              <div className="flex items-start gap-3">
                <ProfilePhotoPreview draft={draft} size={54} />
                <div className="min-w-0">
                  <div className="text-[16px] font-black text-[#16201d]">{draft.name}</div>
                  <div className="mt-1 text-[12.5px] font-bold text-[#7c8584]">{draft.headline}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Pill tone={draft.openToContact ? "green" : "neutral"}>{draft.openToContact ? "Open to contact" : "Contact limited"}</Pill>
                    <Pill tone={draft.openToExchange ? "green" : "neutral"}>{draft.openToExchange ? "Exchange friendly" : "No exchange flag"}</Pill>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-6 text-[#586360]">{draft.bio}</p>
            </div>
          </div>
        </EditModal>
      ) : null}

      {toast ? (
        <div className="fixed bottom-5 left-1/2 z-[140] -translate-x-1/2 rounded-full bg-[#16201d] px-4 py-2 text-[12.5px] font-bold text-white shadow-[0_12px_30px_rgba(16,32,28,.25)]">
          {toast}
        </div>
      ) : null}
    </PortalChrome>
  );
}
