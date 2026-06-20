export type EventDepartment =
  | "main"
  | "academic"
  | "career"
  | "cultural"
  | "personal"
  | "exchange"
  | "central"
  | "alumni"
  | "regional"
  | "external";

export type ApplicationState =
  | "open"
  | "closing"
  | "pending"
  | "accepted"
  | "closed"
  | "call";

export type PortalEvent = {
  id: number;
  title: string;
  organiser: string;
  department: EventDepartment;
  departmentLabel: string;
  dateLabel: string;
  location: string;
  city: string;
  online: boolean;
  feeLabel: string;
  fee: number | null;
  participantLabel: string;
  participantCount: number | null;
  capacity: number | null;
  spotsLabel: string;
  applicationState: ApplicationState;
  applicationLabel: string;
  applicationOpen: boolean;
  startDate: string | null;
  endDate: string | null;
  applicationEndDate: string | null;
  imageUrl: string | null;
  imageCaption: string;
  coordinates: {
    lat: number;
    lng: number;
  } | null;
  mapX: number | null;
  mapY: number | null;
};

export const DEPARTMENT_META: Record<
  EventDepartment,
  {
    label: string;
    color: string;
    soft: string;
    soft2: string;
    text: string;
  }
> = {
  main: {
    label: "Main events",
    color: "#205e44",
    soft: "#e8f3ee",
    soft2: "#d5e7de",
    text: "#205e44",
  },
  academic: {
    label: "Academic development",
    color: "#761214",
    soft: "#f6ece9",
    soft2: "#efdcd8",
    text: "#761214",
  },
  career: {
    label: "Career development",
    color: "#0c2b5e",
    soft: "#e9eef6",
    soft2: "#dbe5f1",
    text: "#0c2b5e",
  },
  cultural: {
    label: "Cultural development",
    color: "#f78f1e",
    soft: "#fdf2e2",
    soft2: "#fae6cd",
    text: "#a85e08",
  },
  personal: {
    label: "Personal development",
    color: "#3491bd",
    soft: "#e8f2f7",
    soft2: "#d8e9f2",
    text: "#236f92",
  },
  exchange: {
    label: "Local Group exchange",
    color: "#8a5d2f",
    soft: "#f5eee6",
    soft2: "#ecdfcf",
    text: "#704b26",
  },
  central: {
    label: "Central ESTIEM",
    color: "#3f514b",
    soft: "#edf2f0",
    soft2: "#dfe7e4",
    text: "#33443f",
  },
  alumni: {
    label: "Alumni",
    color: "#76817f",
    soft: "#eef1f0",
    soft2: "#e4e9e8",
    text: "#586360",
  },
  regional: {
    label: "Regional",
    color: "#6a4d8f",
    soft: "#f0ecf6",
    soft2: "#e4ddef",
    text: "#5b407e",
  },
  external: {
    label: "External",
    color: "#808285",
    soft: "#f1f2f2",
    soft2: "#e7e9e9",
    text: "#5f6464",
  },
};

export const APPLICATION_META: Record<
  ApplicationState,
  {
    label: string;
    bg: string;
    fg: string;
    border: string;
    dot: string;
  }
> = {
  open: {
    label: "Applications open",
    bg: "#e8f3ee",
    fg: "#1c6647",
    border: "#cfe6db",
    dot: "#22785a",
  },
  closing: {
    label: "Closing soon",
    bg: "#fdf0e0",
    fg: "#a85e08",
    border: "#f5dcb6",
    dot: "#f78f1e",
  },
  call: {
    label: "Open call",
    bg: "#e8f3ee",
    fg: "#1c6647",
    border: "#cfe6db",
    dot: "#22785a",
  },
  pending: {
    label: "Pending review",
    bg: "#eef1f0",
    fg: "#586360",
    border: "#e0e5e3",
    dot: "#808285",
  },
  accepted: {
    label: "Accepted",
    bg: "#1c6647",
    fg: "#ffffff",
    border: "#1c6647",
    dot: "#a5c9bb",
  },
  closed: {
    label: "Closed",
    bg: "#f3f4f4",
    fg: "#7c8584",
    border: "#e6e9e8",
    dot: "#b6bdbb",
  },
};

export const MOCK_EVENTS: PortalEvent[] = [
  {
    id: 1,
    title: "Language Buddy System: Spring & Summer",
    organiser: "Personal Development Committee",
    department: "personal",
    departmentLabel: "Personal development",
    dateLabel: "Apr - Aug 2026",
    location: "Online",
    city: "Online",
    online: true,
    feeLabel: "Free",
    fee: 0,
    participantLabel: "240 joined",
    participantCount: 240,
    capacity: null,
    spotsLabel: "240 joined",
    applicationState: "open",
    applicationLabel: "Applications open",
    applicationOpen: true,
    startDate: "2026-04-01T00:00:00",
    endDate: "2026-08-31T23:59:00",
    applicationEndDate: "2026-07-01T23:59:00",
    imageUrl: null,
    imageCaption: "LANGUAGE-BUDDY.JPG",
    coordinates: null,
    mapX: null,
    mapY: null,
  },
  {
    id: 2,
    title: "Taste of the Bosphorus Activity Week",
    organiser: "LG Istanbul Bogazici",
    department: "cultural",
    departmentLabel: "Cultural development",
    dateLabel: "12 - 19 Jul 2026",
    location: "Istanbul, Turkiye",
    city: "Istanbul",
    online: false,
    feeLabel: "€120",
    fee: 120,
    participantLabel: "28 / 30",
    participantCount: 28,
    capacity: 30,
    spotsLabel: "2 spots left",
    applicationState: "closing",
    applicationLabel: "Closing soon",
    applicationOpen: true,
    startDate: "2026-07-12T00:00:00",
    endDate: "2026-07-19T23:59:00",
    applicationEndDate: "2026-06-25T23:59:00",
    imageUrl: null,
    imageCaption: "BOSPHORUS-WEEK.JPG",
    coordinates: { lat: 41.04, lng: 28.99 },
    mapX: 64,
    mapY: 66,
  },
];
