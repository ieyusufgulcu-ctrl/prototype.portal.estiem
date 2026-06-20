import { NextRequest } from "next/server";
import {
  APPLICATION_META,
  DEPARTMENT_META,
  EventDepartment,
  PortalEvent,
} from "@/lib/events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const API_BASE = "https://api.estiem.org/api";

type EstiemEvent = {
  id: number;
  eventType: number | null;
  name: string | null;
  place: string | null;
  startDate: string | null;
  endDate: string | null;
  applicationStartDate: string | null;
  applicationEndDate: string | null;
  maxparticipants?: number | null;
  maxParticipants?: number | null;
  participationFee: number | null;
  localGroupName: string | null;
  numParticipants: number | null;
  numRegisteredParticipants: number | null;
  parentGroupGpslocation: string | null;
};

type EventHeadResponse = {
  imageUrls?: string[];
};

const TYPE_TO_DEPARTMENT: Record<number, EventDepartment> = {
  1: "main",
  6: "academic",
  7: "central",
  9: "exchange",
  10: "cultural",
  12: "academic",
  13: "personal",
  15: "main",
  16: "alumni",
  18: "academic",
  19: "career",
  20: "personal",
  22: "alumni",
  23: "career",
  24: "personal",
  26: "academic",
  27: "regional",
  28: "career",
};

const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function parseDate(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDateRange(startRaw: string | null, endRaw: string | null) {
  const start = parseDate(startRaw);
  const end = parseDate(endRaw);
  if (!start && !end) return "Date TBA";
  if (start && !end) return formatter.format(start);
  if (!start && end) return formatter.format(end);
  if (!start || !end) return "Date TBA";

  const sameDay = start.toDateString() === end.toDateString();
  if (sameDay) return formatter.format(start);

  const sameMonth =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth();
  if (sameMonth) {
    return `${start.getDate()} - ${formatter.format(end)}`;
  }

  return `${formatter.format(start)} - ${formatter.format(end)}`;
}

function parseGps(value: string | null): { lat: number; lng: number } | null {
  if (!value) return null;
  const [latRaw, lngRaw] = value.split(",").map((part) => part.trim());
  const lat = Number(latRaw);
  const lng = Number(lngRaw);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { lat, lng };
}

function projectEurope(coords: { lat: number; lng: number } | null) {
  if (!coords) return { mapX: null, mapY: null };
  const minLng = -11;
  const maxLng = 42;
  const minLat = 35;
  const maxLat = 61;
  const x = ((coords.lng - minLng) / (maxLng - minLng)) * 100;
  const y = (1 - (coords.lat - minLat) / (maxLat - minLat)) * 100;
  return {
    mapX: Math.max(5, Math.min(95, Math.round(x))),
    mapY: Math.max(8, Math.min(92, Math.round(y))),
  };
}

function cityFromPlace(place: string | null) {
  if (!place) return "TBA";
  if (/online/i.test(place)) return "Online";
  return place.split(/[,(]/)[0]?.trim() || place;
}

function getApplicationState(event: EstiemEvent, now: Date) {
  const appStart = parseDate(event.applicationStartDate);
  const appEnd = parseDate(event.applicationEndDate);
  const eventEnd = parseDate(event.endDate);
  const isPast = eventEnd ? eventEnd.getTime() < now.getTime() : false;
  if (isPast) return { state: "closed" as const, open: false };
  if (!appStart || !appEnd) return { state: "open" as const, open: true };
  const open =
    appStart.getTime() <= now.getTime() && now.getTime() <= appEnd.getTime();
  if (!open) return { state: "closed" as const, open: false };
  const daysLeft = (appEnd.getTime() - now.getTime()) / 86_400_000;
  return {
    state: daysLeft <= 14 ? ("closing" as const) : ("open" as const),
    open: true,
  };
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      accept: "application/json",
    },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`ESTIEM API ${response.status} for ${url}`);
  }

  return response.json() as Promise<T>;
}

async function getEventImage(id: number) {
  try {
    const head = await fetchJson<EventHeadResponse>(`${API_BASE}/files/eventhead/${id}`);
    return head.imageUrls?.[0] ?? null;
  } catch {
    return null;
  }
}

function normalizeEvent(event: EstiemEvent, imageUrl: string | null): PortalEvent {
  const now = new Date();
  const department = TYPE_TO_DEPARTMENT[event.eventType ?? -1] ?? "external";
  const departmentMeta = DEPARTMENT_META[department];
  const application = getApplicationState(event, now);
  const applicationMeta = APPLICATION_META[application.state];
  const location = event.place?.trim() || "Location TBA";
  const online = /online/i.test(location);
  const participantCount =
    event.numRegisteredParticipants ?? event.numParticipants ?? null;
  const capacity = event.maxparticipants ?? event.maxParticipants ?? null;
  const remaining =
    capacity != null && participantCount != null ? capacity - participantCount : null;
  const coords = parseGps(event.parentGroupGpslocation);
  const projected = projectEurope(coords);

  let spotsLabel = "Open capacity";
  if (application.state === "closed") spotsLabel = "Applications closed";
  else if (remaining == null && participantCount != null) {
    spotsLabel = `${participantCount} joined`;
  } else if (remaining != null && remaining <= 0) {
    spotsLabel = "Fully booked";
  } else if (remaining != null) {
    spotsLabel = `${remaining} ${remaining === 1 ? "spot" : "spots"} left`;
  }

  return {
    id: event.id,
    title: event.name || "Untitled ESTIEM event",
    organiser: event.localGroupName?.trim() || "ESTIEM",
    department,
    departmentLabel: departmentMeta.label,
    dateLabel: formatDateRange(event.startDate, event.endDate),
    location,
    city: cityFromPlace(location),
    online,
    feeLabel:
      event.participationFee == null || event.participationFee === 0
        ? "Free"
        : `€${event.participationFee}`,
    fee: event.participationFee,
    participantLabel:
      capacity != null && participantCount != null
        ? `${participantCount} / ${capacity}`
        : participantCount != null
          ? `${participantCount} joined`
          : "Participants TBA",
    participantCount,
    capacity,
    spotsLabel,
    applicationState: application.state,
    applicationLabel: applicationMeta.label,
    applicationOpen: application.open,
    startDate: event.startDate,
    endDate: event.endDate,
    applicationEndDate: event.applicationEndDate,
    imageUrl,
    imageCaption: `${String(event.name || "event")
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 24)}.JPG`,
    coordinates: coords,
    mapX: projected.mapX,
    mapY: projected.mapY,
  };
}

export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get("mode") ?? "future";
  const endpoint =
    mode === "past"
      ? `${API_BASE}/events?futureOrPast=past&searchString=&pageNumber=0&pageSize=24`
      : mode === "alumni"
        ? `${API_BASE}/events/future/alumni`
        : `${API_BASE}/events/future`;

  try {
    const rawEvents = await fetchJson<EstiemEvent[]>(endpoint);
    const eventsToUse = rawEvents.slice(0, 28);
    const images = await Promise.all(eventsToUse.map((event) => getEventImage(event.id)));
    const events = eventsToUse.map((event, index) =>
      normalizeEvent(event, images[index] ?? null),
    );

    return Response.json({
      source: "estiem-api",
      mode,
      events,
    });
  } catch (error) {
    return Response.json(
      {
        source: "fallback",
        mode,
        error: error instanceof Error ? error.message : "Unknown API error",
        events: [],
      },
      { status: 502 },
    );
  }
}
