import { Check, Clock, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import { initials, MemberApplicationStatus, MemberStatus, OrganizerApplicantStatus } from "@/lib/portal-data";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const AVATAR_COLORS = ["#205e44", "#3491bd", "#a85e08", "#6b4e52", "#2f5d6b", "#566b52", "#761214", "#0c2b5e"];

export function colorForName(name: string) {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function Avatar({ name, size = 42, className }: { name: string; size?: number; className?: string }) {
  return (
    <span
      className={cx("inline-flex flex-none items-center justify-center rounded-full font-extrabold text-white", className)}
      style={{ width: size, height: size, backgroundColor: colorForName(name), fontSize: Math.max(11, size * 0.32) }}
    >
      {initials(name)}
    </span>
  );
}

const memberStatus: Record<MemberStatus, { label: string; bg: string; fg: string; dot: string; border: string }> = {
  Active: { label: "Active", bg: "#e8f3ee", fg: "#1c6647", dot: "#22785a", border: "#cfe6db" },
  Board: { label: "Board", bg: "#fdf2e2", fg: "#a85e08", dot: "#f78f1e", border: "#fae6cd" },
  Alumni: { label: "Alumni", bg: "#eef1f0", fg: "#5f6b68", dot: "#808285", border: "#e0e5e3" },
  Newcomer: { label: "Newcomer", bg: "#e8f2f7", fg: "#1f6a8c", dot: "#3491bd", border: "#d8e9f2" },
};

export const appStatus: Record<MemberApplicationStatus, { label: string; bg: string; fg: string; dot: string; border: string }> = {
  draft: { label: "Draft", bg: "#f3f4f4", fg: "#5f6b68", dot: "#9aa3a1", border: "#e0e5e3" },
  submitted: { label: "Submitted", bg: "#e9eef6", fg: "#234e8a", dot: "#2f63ad", border: "#d3e0f0" },
  review: { label: "Under review", bg: "#fdf2e2", fg: "#a85e08", dot: "#f78f1e", border: "#fae6cd" },
  accepted: { label: "Accepted", bg: "#e8f3ee", fg: "#1c6647", dot: "#22785a", border: "#cfe6db" },
  waitlist: { label: "Waiting list", bg: "#fbf4ea", fg: "#8a6a3a", dot: "#d39a4a", border: "#f3e2c9" },
  rejected: { label: "Not selected", bg: "#f6ece9", fg: "#9a3b3d", dot: "#bf6466", border: "#ecd6d4" },
  withdrawn: { label: "Withdrawn", bg: "#f3f4f4", fg: "#7c8584", dot: "#b6bdbb", border: "#e6e9e8" },
  attended: { label: "Attended", bg: "#eef1f0", fg: "#5f6b68", dot: "#76817f", border: "#e0e5e3" },
};

export const applicantStatus: Record<OrganizerApplicantStatus, { label: string; bg: string; fg: string; dot: string; border: string }> = {
  submitted: { label: "Submitted", bg: "#e9eef6", fg: "#234e8a", dot: "#2f63ad", border: "#d3e0f0" },
  review: { label: "Under review", bg: "#fdf2e2", fg: "#a85e08", dot: "#f78f1e", border: "#fae6cd" },
  accepted: { label: "Accepted", bg: "#e8f3ee", fg: "#1c6647", dot: "#22785a", border: "#cfe6db" },
  waitlist: { label: "Waiting list", bg: "#fbf4ea", fg: "#8a6a3a", dot: "#d39a4a", border: "#f3e2c9" },
  rejected: { label: "Rejected", bg: "#f6ece9", fg: "#9a3b3d", dot: "#bf6466", border: "#ecd6d4" },
  withdrawn: { label: "Withdrawn", bg: "#f3f4f4", fg: "#7c8584", dot: "#b6bdbb", border: "#e6e9e8" },
};

export const departmentTone = {
  academic: { label: "Academic development", color: "#761214", soft: "#f6ece9" },
  career: { label: "Career development", color: "#0c2b5e", soft: "#e9eef6" },
  cultural: { label: "Cultural development", color: "#f78f1e", soft: "#fdf2e2" },
  personal: { label: "Personal development", color: "#3491bd", soft: "#e8f2f7" },
  exchange: { label: "Local Group exchange", color: "#205e44", soft: "#e8f3ee" },
  central: { label: "Central ESTIEM", color: "#808285", soft: "#eef1f0" },
};

export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "green" | "orange" | "blue" | "red" | "neutral";
  className?: string;
}) {
  const tones = {
    green: "border-[#cfe6db] bg-[#e8f3ee] text-[#1c6647]",
    orange: "border-[#fae6cd] bg-[#fdf2e2] text-[#a85e08]",
    blue: "border-[#d8e9f2] bg-[#e8f2f7] text-[#1f6a8c]",
    red: "border-[#ecd6d4] bg-[#f6ece9] text-[#9a3b3d]",
    neutral: "border-[#e0e5e3] bg-[#f3f4f4] text-[#5f6b68]",
  };

  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold", tones[tone], className)}>
      {children}
    </span>
  );
}

export function DotBadge({ status }: { status: MemberStatus }) {
  const tone = memberStatus[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold"
      style={{ backgroundColor: tone.bg, borderColor: tone.border, color: tone.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tone.dot }} />
      {tone.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: MemberApplicationStatus }) {
  const tone = appStatus[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold"
      style={{ backgroundColor: tone.bg, borderColor: tone.border, color: tone.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tone.dot }} />
      {tone.label}
    </span>
  );
}

export function ApplicantBadge({ status }: { status: OrganizerApplicantStatus }) {
  const tone = applicantStatus[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-extrabold"
      style={{ backgroundColor: tone.bg, borderColor: tone.border, color: tone.fg }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tone.dot }} />
      {tone.label}
    </span>
  );
}

export function StepMark({ done, current, rejected }: { done?: boolean; current?: boolean; rejected?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex h-7 w-7 items-center justify-center rounded-full border-2",
        done && "border-[#205e44] bg-[#205e44] text-white",
        current && "border-[#205e44] bg-white text-[#205e44]",
        rejected && "border-[#d8a0a0] bg-white text-[#9a3b3d]",
        !done && !current && !rejected && "border-[#dde3e1] bg-white text-[#9aa3a1]",
      )}
    >
      {done ? <Check size={14} /> : rejected ? <XCircle size={14} /> : current ? <Clock size={14} /> : null}
    </span>
  );
}
