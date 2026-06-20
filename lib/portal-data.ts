export type LocalGroupStatus = "Member" | "Guest" | "Observer";

export type LocalGroup = {
  name: string;
  slug: string;
  country: string;
  region: string;
  status: LocalGroupStatus;
  localResponsible: string;
  email: string;
  memberCount: number;
  exchangeOpen: boolean;
  founded?: string;
  cover: string;
};

export type EstiemGroupType = "Role" | "Committee" | "Local Group" | "Project" | "Admin" | "Alumni";
export type EstiemGroupRelation = "admin" | "member" | "pending" | "none";
export type EstiemGroupVisibility = "Public" | "Restricted" | "Private";
export type EstiemGroupPolicy = "Open" | "Request access" | "Admin managed" | "Invite only";

export type EstiemGroup = {
  id: number;
  name: string;
  slug: string;
  email: string;
  description: string;
  type: EstiemGroupType;
  visibility: EstiemGroupVisibility;
  policy: EstiemGroupPolicy;
  relation: EstiemGroupRelation;
  members: number;
  admin: string;
  sync: "Healthy" | "Needs review" | "Pending sync";
};

export type Person = {
  name: string;
  role: string;
  localGroup: string;
  status?: string;
};

export type MemberStatus = "Active" | "Board" | "Alumni" | "Newcomer";
export type MemberActivityKind = "active" | "event" | "exchange" | "mentor";

export type MemberRole = {
  title: string;
  scope: "Local" | "Central" | "Committee" | "Region";
  org: string;
  period: string;
};

export type MemberEvent = {
  name: string;
  type: string;
  date: string;
  location: string;
  role: string;
};

export type EstiemMember = {
  id: string;
  name: string;
  firstName: string;
  localGroup: string;
  city: string;
  country: string;
  region: string;
  status: MemberStatus;
  memberSince: number;
  lastActive: string;
  headline: string;
  bio: string;
  email: string;
  linkedin: string;
  instagram: string;
  roleTags: string[];
  interests: string[];
  openToHelp: string[];
  openToContact: boolean;
  openToExchange: boolean;
  activity: { label: string; kind: MemberActivityKind };
  roles: MemberRole[];
  pastRoles: MemberRole[];
  events: MemberEvent[];
  upcoming: Array<{ name: string; when: string; location: string; status: "Accepted" | "Applied" | "Interested" }>;
  timeline: Array<{ when: string; title: string; desc: string }>;
};

export type MemberApplicationStatus =
  | "draft"
  | "submitted"
  | "review"
  | "accepted"
  | "waitlist"
  | "rejected"
  | "withdrawn"
  | "attended";

export type MemberApplication = {
  id: string;
  title: string;
  department: "academic" | "career" | "cultural" | "personal" | "exchange" | "central";
  organizer: string;
  date: string;
  location: string;
  fee: number;
  status: MemberApplicationStatus;
  deadline: string;
  nextAction: string;
  motivation: string;
  experience: string;
  note?: string;
};

export type OrganizerApplicantStatus = "submitted" | "review" | "accepted" | "waitlist" | "rejected" | "withdrawn";

export type OrganizerApplicant = {
  id: string;
  name: string;
  localGroup: string;
  city: string;
  country: string;
  region: string;
  memberType: string;
  status: OrganizerApplicantStatus;
  submitted: string;
  fit: number;
  rating: number;
  interests: string[];
  roleTags: string[];
  attended: number;
  organized: number;
  motivation: string;
  experience: string;
  dietary?: string;
  travel?: string;
  notes: string;
  flags?: string[];
};

export const localGroups: LocalGroup[] = [
  {
    name: "AEGEE",
    slug: "aegee",
    country: "Netherlands",
    region: "Observer network",
    status: "Guest",
    localResponsible: "Defne Akar",
    email: "lr.AEGEE@estiem.org",
    memberCount: 18,
    exchangeOpen: false,
    cover: "linear-gradient(135deg,#205e44,#a9beb5)",
  },
  {
    name: "Aachen",
    slug: "aachen",
    country: "Germany",
    region: "Rhine",
    status: "Member",
    localResponsible: "Alexandra Lang",
    email: "lr.Aachen@estiem.org",
    memberCount: 41,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#365f74,#d9a46d)",
  },
  {
    name: "Ankara-Bilkent",
    slug: "ankara-bilkent",
    country: "Turkey",
    region: "Alterra Region",
    status: "Member",
    localResponsible: "Cagan Bozkurt",
    email: "lr.Ankara-Bilkent@estiem.org",
    memberCount: 42,
    exchangeOpen: true,
    founded: "1999",
    cover: "linear-gradient(135deg,#0c2b5e 0%,#205e44 47%,#f78f1e 100%)",
  },
  {
    name: "Ankara-METU",
    slug: "ankara-metu",
    country: "Turkey",
    region: "Alterra Region",
    status: "Member",
    localResponsible: "Caglan Olurluk",
    email: "lr.Ankara-METU@estiem.org",
    memberCount: 39,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#253f33,#df8c55)",
  },
  {
    name: "Auvergne",
    slug: "auvergne",
    country: "France",
    region: "West",
    status: "Member",
    localResponsible: "Erwan Charpentier",
    email: "lr.Auvergne@estiem.org",
    memberCount: 26,
    exchangeOpen: false,
    cover: "linear-gradient(135deg,#715b3f,#d6c3a3)",
  },
  {
    name: "Aveiro",
    slug: "aveiro",
    country: "Portugal",
    region: "Atlantic",
    status: "Member",
    localResponsible: "Tiago Pinto",
    email: "lr.Aveiro@estiem.org",
    memberCount: 33,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#3491bd,#f6d59b)",
  },
  {
    name: "BEST",
    slug: "best",
    country: "Portugal",
    region: "Guest network",
    status: "Guest",
    localResponsible: "Hazar Soyer",
    email: "lr.BEST@estiem.org",
    memberCount: 11,
    exchangeOpen: false,
    cover: "linear-gradient(135deg,#f4f6f5,#d8e9f2)",
  },
  {
    name: "Baku",
    slug: "baku",
    country: "Azerbaijan",
    region: "Observer network",
    status: "Observer",
    localResponsible: "Elif Ibrahimova",
    email: "lr.Baku@estiem.org",
    memberCount: 9,
    exchangeOpen: false,
    cover: "linear-gradient(135deg,#d7edf4,#a77e4d)",
  },
  {
    name: "Barcelona",
    slug: "barcelona",
    country: "Spain",
    region: "Mediterranean",
    status: "Member",
    localResponsible: "Marina Ferrer",
    email: "lr.Barcelona@estiem.org",
    memberCount: 37,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#3491bd,#f78f1e)",
  },
  {
    name: "Belgrade",
    slug: "belgrade",
    country: "Serbia",
    region: "Balkan",
    status: "Member",
    localResponsible: "Nikola Petrovic",
    email: "lr.Belgrade@estiem.org",
    memberCount: 31,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#761214,#d9d6ce)",
  },
  {
    name: "Berlin",
    slug: "berlin",
    country: "Germany",
    region: "Central",
    status: "Member",
    localResponsible: "Lena Fischer",
    email: "lr.Berlin@estiem.org",
    memberCount: 45,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#808285,#cdd6d3)",
  },
  {
    name: "Hamburg",
    slug: "hamburg",
    country: "Germany",
    region: "North",
    status: "Member",
    localResponsible: "Paul Puffahrt",
    email: "lr.Hamburg@estiem.org",
    memberCount: 51,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#1b5165,#c5a36f)",
  },
  {
    name: "Istanbul-ITU",
    slug: "istanbul-itu",
    country: "Turkey",
    region: "Alterra Region",
    status: "Member",
    localResponsible: "Tuna Kurular",
    email: "lr.Istanbul-ITU@estiem.org",
    memberCount: 58,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#205e44,#0c2b5e 48%,#f78f1e)",
  },
  {
    name: "Vienna",
    slug: "vienna",
    country: "Austria",
    region: "Central",
    status: "Member",
    localResponsible: "Florian Ploeckinger",
    email: "lr.Vienna@estiem.org",
    memberCount: 34,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#293f38,#e0d3bd)",
  },
  {
    name: "Warsaw",
    slug: "warsaw",
    country: "Poland",
    region: "North-East",
    status: "Member",
    localResponsible: "Krystyna Polak",
    email: "lr.Warsaw@estiem.org",
    memberCount: 47,
    exchangeOpen: true,
    cover: "linear-gradient(135deg,#5f6b68,#d9c46a)",
  },
  {
    name: "Zurich",
    slug: "zurich",
    country: "Switzerland",
    region: "Alpine",
    status: "Guest",
    localResponsible: "Solomon Haile Dereje",
    email: "lr.Zurich@estiem.org",
    memberCount: 14,
    exchangeOpen: false,
    cover: "linear-gradient(135deg,#d8e9f2,#f2c487)",
  },
];

export const ankBilBoard: Person[] = [
  { name: "Cagan Bozkurt", role: "Local Responsible", localGroup: "Ankara-Bilkent", status: "Board" },
  { name: "Duru Yilmaz", role: "VP of Finance", localGroup: "Ankara-Bilkent", status: "Board" },
  { name: "Mert Kaya", role: "VP of HR", localGroup: "Ankara-Bilkent", status: "Board" },
  { name: "Irem Aydin", role: "VP of PR", localGroup: "Ankara-Bilkent", status: "Board" },
  { name: "Selin Arslan", role: "Secretary", localGroup: "Ankara-Bilkent", status: "Board" },
];

export const ankBilLeaders: Person[] = [
  { name: "Ege Demir", role: "ITC Leader", localGroup: "Ankara-Bilkent", status: "Leader" },
  { name: "Zeynep Kurt", role: "Activity Week Leader", localGroup: "Ankara-Bilkent", status: "Leader" },
];

export const ankBilMembers: Person[] = [
  ...ankBilBoard,
  ...ankBilLeaders,
  { name: "Elif Karademir", role: "Active member", localGroup: "Ankara-Bilkent", status: "Active" },
  { name: "Melis Yusufoglu", role: "Project member", localGroup: "Ankara-METU", status: "Active" },
  { name: "Yusuf Ince", role: "New member", localGroup: "Ankara-Bilkent", status: "New" },
  { name: "Yusuf Oztas", role: "Alumni mentor", localGroup: "Ankara-Bilkent", status: "Alumni" },
];

export const recentLocalEvents = [
  { title: "Ankara-Bilkent Vision Weekend", type: "Local Event", date: "May 9-11, 2026", participants: 38, tone: "#205e44" },
  { title: "Delta Motivational Weekend", type: "Regional", date: "2-5 Jul 2026", participants: 24, tone: "#761214" },
  { title: "IEM Career Talks Ankara", type: "Career", date: "Mar 18, 2026", participants: 64, tone: "#0c2b5e" },
  { title: "Exchange Night: Vienna x Bilkent", type: "Exchange", date: "Feb 7, 2026", participants: 31, tone: "#3491bd" },
  { title: "Freshers ESTIEM 101", type: "Local Event", date: "Oct 12, 2025", participants: 52, tone: "#f78f1e" },
];

export const estiemGroups: EstiemGroup[] = [
  {
    id: 59,
    name: "active",
    slug: "active",
    email: "active@estiem.org",
    description: "The active people of the central organisation level are on this list.",
    type: "Role",
    visibility: "Public",
    policy: "Admin managed",
    relation: "member",
    members: 128,
    admin: "Tom Louis Landgraf",
    sync: "Healthy",
  },
  {
    id: 61,
    name: "admins.alumni",
    slug: "admins-alumni",
    email: "admins.alumni@estiem.org",
    description: "Alumni administrators and handover contacts.",
    type: "Admin",
    visibility: "Private",
    policy: "Invite only",
    relation: "none",
    members: 8,
    admin: "Marta Kowalska",
    sync: "Healthy",
  },
  {
    id: 62,
    name: "Admins",
    slug: "admins",
    email: "admins@estiem.org",
    description: "Administrators of ESTIEM Portal.",
    type: "Admin",
    visibility: "Private",
    policy: "Invite only",
    relation: "none",
    members: 12,
    admin: "ITC Admin Team",
    sync: "Needs review",
  },
  {
    id: 65,
    name: "board",
    slug: "board",
    email: "board@estiem.org",
    description: "Current ESTIEM board.",
    type: "Role",
    visibility: "Restricted",
    policy: "Admin managed",
    relation: "none",
    members: 7,
    admin: "Current Board",
    sync: "Healthy",
  },
  {
    id: 66,
    name: "board.alumni",
    slug: "board-alumni",
    email: "board.alumni@estiem.org",
    description: "Current ESTIEM Alumni board.",
    type: "Alumni",
    visibility: "Restricted",
    policy: "Admin managed",
    relation: "none",
    members: 6,
    admin: "Alumni Board",
    sync: "Healthy",
  },
  {
    id: 73,
    name: "lr",
    slug: "lr",
    email: "lr@estiem.org",
    description: "Group of all local responsibles plus manually added members.",
    type: "Role",
    visibility: "Restricted",
    policy: "Admin managed",
    relation: "member",
    members: 84,
    admin: "Regional Coordination",
    sync: "Pending sync",
  },
  {
    id: 225,
    name: "Istanbul-ITU",
    slug: "istanbul-itu",
    email: "istanbul-itu@estiem.org",
    description: "Members of local group Istanbul-ITU.",
    type: "Local Group",
    visibility: "Public",
    policy: "Request access",
    relation: "admin",
    members: 58,
    admin: "Tuna Kurular",
    sync: "Healthy",
  },
  {
    id: 325,
    name: "crc",
    slug: "crc",
    email: "crc@estiem.org",
    description: "Corporate Relations Committee communication and access group.",
    type: "Committee",
    visibility: "Public",
    policy: "Request access",
    relation: "none",
    members: 29,
    admin: "CRC Leader",
    sync: "Healthy",
  },
  {
    id: 327,
    name: "flc",
    slug: "flc",
    email: "flc@estiem.org",
    description: "Financial and Legal Committee.",
    type: "Committee",
    visibility: "Public",
    policy: "Request access",
    relation: "pending",
    members: 18,
    admin: "FLC Leader",
    sync: "Healthy",
  },
  {
    id: 328,
    name: "grants",
    slug: "grants",
    email: "grants@estiem.org",
    description: "Grant applications, reporting, and funding coordination.",
    type: "Project",
    visibility: "Restricted",
    policy: "Request access",
    relation: "none",
    members: 11,
    admin: "Grants Coordinator",
    sync: "Healthy",
  },
  {
    id: 331,
    name: "mc",
    slug: "mc",
    email: "mc@estiem.org",
    description: "Group for Members Committee.",
    type: "Committee",
    visibility: "Public",
    policy: "Open",
    relation: "none",
    members: 36,
    admin: "MC Leader",
    sync: "Healthy",
  },
  {
    id: 332,
    name: "prc",
    slug: "prc",
    email: "prc@estiem.org",
    description: "The Public Relations Committee takes care of the ESTIEM brand inside and outside ESTIEM.",
    type: "Committee",
    visibility: "Public",
    policy: "Request access",
    relation: "none",
    members: 24,
    admin: "PRC Leader",
    sync: "Healthy",
  },
  {
    id: 333,
    name: "itc",
    slug: "itc",
    email: "itc@estiem.org",
    description: "Information Technology Committee: portal, automations, and digital infrastructure.",
    type: "Committee",
    visibility: "Public",
    policy: "Request access",
    relation: "member",
    members: 22,
    admin: "ITC Leader",
    sync: "Needs review",
  },
];

export const groupMembers: Person[] = [
  { name: "Yusuf Gulcu", role: "Member", localGroup: "Istanbul-ITU", status: "You" },
  { name: "Tom Louis Landgraf", role: "Owner", localGroup: "Darmstadt", status: "Admin" },
  { name: "Eleftheria Dimitropoulou", role: "Authorized sender", localGroup: "Athens" },
  { name: "Adrian Boesl", role: "Authorized sender", localGroup: "Aachen" },
  { name: "Eszter Farkas", role: "Authorized sender", localGroup: "Budapest" },
  { name: "Doga Guneri", role: "Member", localGroup: "Istanbul-ITU" },
  { name: "Nathan Freymann", role: "Member", localGroup: "Hamburg" },
  { name: "Tuna Kurular", role: "Admin", localGroup: "Istanbul-ITU", status: "Admin" },
];

export const eventParticipants: Person[] = [
  { name: "Paul Puffahrt", role: "Registered", localGroup: "Hamburg" },
  { name: "Elif Karademir", role: "Application withdrawn", localGroup: "Ankara-Bilkent" },
  { name: "Jhonny Wang", role: "Waiting", localGroup: "Liege" },
  { name: "Alexander Stavenhagen", role: "Cancelled", localGroup: "Hamburg" },
  { name: "Irem Cakir", role: "Waiting", localGroup: "Istanbul-ITU" },
  { name: "Pelin Tepedelenler", role: "Waiting", localGroup: "Izmir-Economy" },
  { name: "Luca Magno", role: "Registered", localGroup: "Eindhoven" },
  { name: "Ece Akil", role: "Organiser", localGroup: "Istanbul-ITU" },
  { name: "Asya Ugur", role: "Organiser", localGroup: "Istanbul-ITU" },
  { name: "ElifEsma Ozkara", role: "Organiser", localGroup: "Istanbul-ITU" },
  { name: "Yasemin Ozmen", role: "Organiser", localGroup: "Istanbul-ITU" },
  { name: "Tuna Kurular", role: "Organiser", localGroup: "Istanbul-ITU" },
];

export const estiemMembers: EstiemMember[] = [
  {
    id: "marta-kowalska",
    name: "Marta Kowalska",
    firstName: "Marta",
    localGroup: "Krakow",
    city: "Krakow",
    country: "Poland",
    region: "Eastern",
    status: "Board",
    memberSince: 2022,
    lastActive: "Active today",
    headline: "Local Responsible - LG Krakow",
    bio: "Industrial engineering student who fell for ESTIEM at the first Local Group meeting and never really left. Happy to talk events, board handovers, and surviving exam season.",
    email: "marta.kowalska@estiem.org",
    linkedin: "linkedin.com/in/marta-kowalska",
    instagram: "@marta.estiem",
    roleTags: ["Local Responsible", "Board", "Coordinator"],
    interests: ["facilitation", "corporate relations", "event management", "public speaking"],
    openToHelp: ["Starting a board year", "Running local events", "Exchange logistics"],
    openToContact: true,
    openToExchange: true,
    activity: { label: "Active today", kind: "active" },
    roles: [
      { title: "Local Responsible", scope: "Local", org: "LG Krakow", period: "Since 2025" },
      { title: "Coordinator", scope: "Committee", org: "Education Committee", period: "Since 2024" },
    ],
    pastRoles: [
      { title: "VP of Public Relations", scope: "Local", org: "LG Krakow", period: "2024" },
      { title: "Activity Week Organiser", scope: "Local", org: "LG Krakow", period: "2023" },
    ],
    events: [
      { name: "Council Meeting Spring 2026", type: "Council Meeting", date: "Apr 18-25, 2026", location: "Lisbon, Portugal", role: "Participant" },
      { name: "Krakow Activity Week", type: "Activity Week", date: "Mar 3-9, 2026", location: "Krakow, Poland", role: "Organiser" },
      { name: "TIMES Regional Qualification", type: "Competition", date: "Nov 2025", location: "Warsaw, Poland", role: "Organiser" },
    ],
    upcoming: [
      { name: "Summer Academy 2026", when: "Jul 2026", location: "Maribor, Slovenia", status: "Applied" },
      { name: "Central Meeting of LRs", when: "Sep 2026", location: "Online", status: "Accepted" },
    ],
    timeline: [
      { when: "2022", title: "Joined LG Krakow", desc: "Walked into a Local Group meeting in first year and signed up the same evening." },
      { when: "2024", title: "Elected to the local board", desc: "Took over Public Relations, then moved into the Education Committee." },
      { when: "2025", title: "Became Local Responsible", desc: "Leading LG Krakow through a busy events year and a board handover." },
    ],
  },
  {
    id: "cagan-bozkurt",
    name: "Cagan Bozkurt",
    firstName: "Cagan",
    localGroup: "Ankara-Bilkent",
    city: "Ankara",
    country: "Turkey",
    region: "South-Eastern",
    status: "Board",
    memberSince: 2021,
    lastActive: "Active 2h ago",
    headline: "Local Responsible - LG Ankara-Bilkent",
    bio: "Hospitality is the Ankara rhythm: tea, logistics, and a schedule that somehow works. I like turning chaotic ideas into events that actually happen.",
    email: "cagan.bozkurt@estiem.org",
    linkedin: "linkedin.com/in/cagan-bozkurt",
    instagram: "@cagan.estiem",
    roleTags: ["Local Responsible", "Board"],
    interests: ["logistics", "event management", "public speaking", "corporate relations"],
    openToHelp: ["Hosting an exchange", "Regional coordination", "Sponsorship outreach"],
    openToContact: true,
    openToExchange: true,
    activity: { label: "Open to exchange questions", kind: "exchange" },
    roles: [
      { title: "Local Responsible", scope: "Local", org: "LG Ankara-Bilkent", period: "Since 2025" },
      { title: "Regional Coordinator", scope: "Region", org: "Alterra Region", period: "Since 2025" },
    ],
    pastRoles: [{ title: "VP of HR", scope: "Local", org: "LG Ankara-Bilkent", period: "2024" }],
    events: [
      { name: "Alterra Regional Coordination Meeting", type: "Regional", date: "Apr 4, 2026", location: "Ankara, Turkey", role: "Organiser" },
      { name: "Ankara-Bilkent Vision Weekend", type: "Local Event", date: "May 9-11, 2026", location: "Ankara, Turkey", role: "Organiser" },
      { name: "Council Meeting Autumn 2025", type: "Council Meeting", date: "Oct 2025", location: "Istanbul, Turkey", role: "Participant" },
    ],
    upcoming: [{ name: "Exchange with LG Aachen", when: "Aug 2026", location: "Aachen, Germany", status: "Accepted" }],
    timeline: [
      { when: "2021", title: "Joined LG Ankara-Bilkent", desc: "Started as an active member organising local socials." },
      { when: "2024", title: "VP of HR", desc: "Looked after recruitment and the newcomer journey." },
      { when: "2025", title: "Local Responsible and Regional Coordinator", desc: "Now leading the LG and coordinating Alterra." },
    ],
  },
  {
    id: "tiago-pinto",
    name: "Tiago Pinto",
    firstName: "Tiago",
    localGroup: "Aveiro",
    city: "Aveiro",
    country: "Portugal",
    region: "Southern",
    status: "Active",
    memberSince: 2023,
    lastActive: "Active yesterday",
    headline: "Education Committee - LG Aveiro",
    bio: "I design and run trainings. If a session has sticky notes, energiser games and a tight timebox, I probably had a hand in it.",
    email: "tiago.pinto@estiem.org",
    linkedin: "linkedin.com/in/tiago-pinto",
    instagram: "@tiago.estiem",
    roleTags: ["Coordinator", "Committee"],
    interests: ["facilitation", "design", "education", "product"],
    openToHelp: ["Designing a training", "Facilitation tips", "Trainer development"],
    openToContact: true,
    openToExchange: false,
    activity: { label: "Active recently", kind: "active" },
    roles: [
      { title: "Coordinator", scope: "Committee", org: "Education Committee", period: "Since 2025" },
      { title: "Local Trainer", scope: "Local", org: "LG Aveiro", period: "Since 2024" },
    ],
    pastRoles: [{ title: "Newcomer Buddy", scope: "Local", org: "LG Aveiro", period: "2023" }],
    events: [
      { name: "Train the Trainers", type: "Training Event", date: "Feb 2026", location: "Porto, Portugal", role: "Trainer" },
      { name: "Aveiro Local Training Day", type: "Training", date: "Jan 2026", location: "Aveiro, Portugal", role: "Trainer" },
    ],
    upcoming: [{ name: "Trainers Camp 2026", when: "Aug 2026", location: "Lund, Sweden", status: "Applied" }],
    timeline: [
      { when: "2023", title: "Joined LG Aveiro", desc: "Came for the welcome pizza, stayed for the trainings." },
      { when: "2025", title: "Education Committee Coordinator", desc: "Helping shape ESTIEM training formats." },
    ],
  },
  {
    id: "ingrid-larsen",
    name: "Ingrid Larsen",
    firstName: "Ingrid",
    localGroup: "Lund",
    city: "Lund",
    country: "Sweden",
    region: "Northern",
    status: "Active",
    memberSince: 2022,
    lastActive: "Active 3d ago",
    headline: "ESTIEM Trainer - LG Lund",
    bio: "Certified ESTIEM trainer with a soft spot for feedback culture and quiet Nordic efficiency.",
    email: "ingrid.larsen@estiem.org",
    linkedin: "linkedin.com/in/ingrid-larsen",
    instagram: "@ingrid.estiem",
    roleTags: ["Trainer", "Committee"],
    interests: ["facilitation", "public speaking", "soft skills", "sustainability"],
    openToHelp: ["Public speaking", "Feedback and retros", "Becoming a trainer"],
    openToContact: true,
    openToExchange: true,
    activity: { label: "Attending Trainers Camp", kind: "event" },
    roles: [
      { title: "ESTIEM Trainer", scope: "Central", org: "Trainers Community", period: "Since 2024" },
      { title: "Member", scope: "Committee", org: "Education Committee", period: "Since 2024" },
    ],
    pastRoles: [{ title: "VP of Education", scope: "Local", org: "LG Lund", period: "2023" }],
    events: [
      { name: "Trainers Camp 2025", type: "Training Event", date: "Aug 2025", location: "Eindhoven, Netherlands", role: "Trainer" },
      { name: "Lund Activity Week", type: "Activity Week", date: "May 2025", location: "Lund, Sweden", role: "Organiser" },
    ],
    upcoming: [
      { name: "Trainers Camp 2026", when: "Aug 2026", location: "Lund, Sweden", status: "Accepted" },
      { name: "Council Meeting Spring 2026", when: "Apr 2026", location: "Lisbon, Portugal", status: "Interested" },
    ],
    timeline: [
      { when: "2022", title: "Joined LG Lund", desc: "First event was a regional weekend in Gothenburg." },
      { when: "2024", title: "Certified as an ESTIEM Trainer", desc: "Joined the trainers community after Trainers School." },
    ],
  },
  {
    id: "luca-conti",
    name: "Luca Conti",
    firstName: "Luca",
    localGroup: "Milano",
    city: "Milan",
    country: "Italy",
    region: "Southern",
    status: "Alumni",
    memberSince: 2017,
    lastActive: "Active last week",
    headline: "Alumnus and mentor - LG Milano",
    bio: "ESTIEM alumnus now working in management consulting. I stayed connected to mentor newer members.",
    email: "luca.conti@estiem.org",
    linkedin: "linkedin.com/in/luca-conti",
    instagram: "@luca.estiem",
    roleTags: ["Member"],
    interests: ["corporate relations", "finance", "consulting", "product"],
    openToHelp: ["Career and internships", "Consulting interviews", "CV review"],
    openToContact: true,
    openToExchange: false,
    activity: { label: "Open to mentoring", kind: "mentor" },
    roles: [{ title: "Alumni Mentor", scope: "Central", org: "Alumni Network", period: "Since 2021" }],
    pastRoles: [
      { title: "Local Responsible", scope: "Local", org: "LG Milano", period: "2019" },
      { title: "Corporate Relations Coordinator", scope: "Committee", org: "CRC", period: "2018" },
    ],
    events: [
      { name: "Alumni Networking Night", type: "Networking", date: "Mar 2026", location: "Milan, Italy", role: "Speaker" },
      { name: "IEM Career Talks", type: "Career", date: "Nov 2025", location: "Online", role: "Speaker" },
    ],
    upcoming: [{ name: "Alumni Reunion 2026", when: "Dec 2026", location: "Milan, Italy", status: "Interested" }],
    timeline: [
      { when: "2017", title: "Joined LG Milano", desc: "Active across competitions and academic events." },
      { when: "2021", title: "Became an Alumni Mentor", desc: "Graduated and stayed on to mentor members." },
    ],
  },
  {
    id: "elena-popescu",
    name: "Elena Popescu",
    firstName: "Elena",
    localGroup: "Bucharest",
    city: "Bucharest",
    country: "Romania",
    region: "Eastern",
    status: "Active",
    memberSince: 2023,
    lastActive: "Active today",
    headline: "IT Committee - LG Bucharest",
    bio: "I keep ESTIEM tools running and like turning messy spreadsheets into dashboards.",
    email: "elena.popescu@estiem.org",
    linkedin: "linkedin.com/in/elena-popescu",
    instagram: "@elena.estiem",
    roleTags: ["Coordinator", "Committee"],
    interests: ["data", "IT", "product", "design"],
    openToHelp: ["Data and dashboards", "Portal and tools", "Automating boring tasks"],
    openToContact: true,
    openToExchange: true,
    activity: { label: "Active today", kind: "active" },
    roles: [{ title: "Coordinator", scope: "Committee", org: "IT Committee", period: "Since 2025" }],
    pastRoles: [{ title: "VP of IT", scope: "Local", org: "LG Bucharest", period: "2024" }],
    events: [
      { name: "IT Committee Hackathon", type: "Committee Event", date: "Feb 2026", location: "Online", role: "Organiser" },
      { name: "Bucharest Regional Weekend", type: "Regional", date: "Nov 2025", location: "Bucharest, Romania", role: "Participant" },
    ],
    upcoming: [{ name: "Council Meeting Spring 2026", when: "Apr 2026", location: "Lisbon, Portugal", status: "Applied" }],
    timeline: [
      { when: "2023", title: "Joined LG Bucharest", desc: "Came in through a TIMES local qualification." },
      { when: "2025", title: "IT Committee Coordinator", desc: "Now coordinating ESTIEM digital volunteers." },
    ],
  },
  {
    id: "sofia-almeida",
    name: "Sofia Almeida",
    firstName: "Sofia",
    localGroup: "Porto",
    city: "Porto",
    country: "Portugal",
    region: "Southern",
    status: "Board",
    memberSince: 2022,
    lastActive: "Active 5h ago",
    headline: "VP of Public Relations - LG Porto",
    bio: "I make ESTIEM look good: visuals, social media and the occasional aftermovie.",
    email: "sofia.almeida@estiem.org",
    linkedin: "linkedin.com/in/sofia-almeida",
    instagram: "@sofia.estiem",
    roleTags: ["Board", "Committee"],
    interests: ["marketing", "design", "social media", "product"],
    openToHelp: ["Branding and visuals", "Social media", "Event promotion"],
    openToContact: true,
    openToExchange: true,
    activity: { label: "Active recently", kind: "active" },
    roles: [
      { title: "VP of Public Relations", scope: "Local", org: "LG Porto", period: "Since 2025" },
      { title: "Member", scope: "Committee", org: "Public Relations Committee", period: "Since 2024" },
    ],
    pastRoles: [{ title: "Design Team", scope: "Local", org: "LG Porto", period: "2023" }],
    events: [
      { name: "Porto Activity Week", type: "Activity Week", date: "Apr 2026", location: "Porto, Portugal", role: "Organiser" },
      { name: "PR Committee Meetup", type: "Committee Event", date: "Jan 2026", location: "Online", role: "Participant" },
    ],
    upcoming: [{ name: "Summer Academy 2026", when: "Jul 2026", location: "Maribor, Slovenia", status: "Interested" }],
    timeline: [
      { when: "2022", title: "Joined LG Porto", desc: "Started on the design team making event posters." },
      { when: "2025", title: "VP of Public Relations", desc: "Leading the LG communication and brand rhythm." },
    ],
  },
  {
    id: "ana-garcia",
    name: "Ana Garcia",
    firstName: "Ana",
    localGroup: "Madrid",
    city: "Madrid",
    country: "Spain",
    region: "Southern",
    status: "Newcomer",
    memberSince: 2025,
    lastActive: "Active today",
    headline: "Newcomer - LG Madrid",
    bio: "Brand-new to ESTIEM and keen to join my first international event. Still learning the acronyms.",
    email: "ana.garcia@estiem.org",
    linkedin: "linkedin.com/in/ana-garcia",
    instagram: "@ana.estiem",
    roleTags: ["Member"],
    interests: ["marketing", "design", "event management"],
    openToHelp: ["Saying yes to everything"],
    openToContact: true,
    openToExchange: true,
    activity: { label: "New this semester", kind: "event" },
    roles: [{ title: "New member", scope: "Local", org: "LG Madrid", period: "Since 2025" }],
    pastRoles: [],
    events: [{ name: "Madrid Welcome Week", type: "Local Event", date: "Oct 2025", location: "Madrid, Spain", role: "Participant" }],
    upcoming: [{ name: "Council Meeting Spring 2026", when: "Apr 2026", location: "Lisbon, Portugal", status: "Interested" }],
    timeline: [{ when: "2025", title: "Joined LG Madrid", desc: "Signed up at the welcome fair and went to her first social a week later." }],
  },
];

export const memberApplications: MemberApplication[] = [
  {
    id: "vis",
    title: "Vision Seminar: Future of Work",
    department: "academic",
    organizer: "LG Aachen",
    date: "15-18 May 2026",
    location: "Aachen, Germany",
    fee: 60,
    status: "draft",
    deadline: "Application deadline 20 Jun 2026",
    nextAction: "Finish your motivation letter to submit. 2 of 4 sections are done.",
    motivation: "I want to understand how industrial engineering roles change when teams become AI-assisted.",
    experience: "Local company visit team, two career talks organised.",
  },
  {
    id: "vee",
    title: "A Career with Veeva Systems",
    department: "career",
    organizer: "Veeva Systems x ESTIEM",
    date: "24 Jun 2026",
    location: "Online",
    fee: 0,
    status: "submitted",
    deadline: "Submitted 2 days ago",
    nextAction: "Application received. The organiser reviews applicants after the deadline.",
    motivation: "I am curious about product roles in life-science software and want to meet alumni working there.",
    experience: "Career team member in LG Krakow.",
  },
  {
    id: "bos",
    title: "Taste of the Bosphorus Activity Week",
    department: "cultural",
    organizer: "LG Istanbul-ITU",
    date: "17-22 Jun 2026",
    location: "Istanbul, Turkey",
    fee: 120,
    status: "review",
    deadline: "Decision expected by 28 Apr 2026",
    nextAction: "Upload your travel information so the organiser can plan pick-ups.",
    motivation: "I want to experience Istanbul through ESTIEM hospitality and bring ideas back to Krakow.",
    experience: "Co-organised Krakow Activity Week and volunteered as a buddy for exchanges.",
    note: "Travel info still missing",
  },
  {
    id: "peak",
    title: "PEAK: Black Forest Adventures",
    department: "personal",
    organizer: "LG Karlsruhe",
    date: "1-7 Aug 2026",
    location: "Freiburg, Germany",
    fee: 95,
    status: "accepted",
    deadline: "Confirm participation by 30 Jun 2026",
    nextAction: "You are in. Confirm your spot and add the dates to your calendar.",
    motivation: "A personal development event outdoors is exactly my kind of recharge.",
    experience: "Participant at two regional weekends.",
  },
  {
    id: "delta",
    title: "Delta Motivational Weekend",
    department: "personal",
    organizer: "LG Lisboa",
    date: "18-20 Jul 2026",
    location: "Lisbon, Portugal",
    fee: 110,
    status: "waitlist",
    deadline: "Position #3 on the waiting list",
    nextAction: "We will email you immediately if a spot opens up.",
    motivation: "I would like to learn how other LGs motivate newcomers after recruitment.",
    experience: "Buddy programme and local HR team.",
  },
  {
    id: "lss",
    title: "Summer Academy: Lean Six Sigma Green Belt",
    department: "central",
    organizer: "Education Committee",
    date: "10-17 Aug 2026",
    location: "Bremen, Germany",
    fee: 0,
    status: "rejected",
    deadline: "Decision sent 12 Apr 2026",
    nextAction: "Places were limited this round. Similar academic events are open now.",
    motivation: "I want to build practical process improvement skills.",
    experience: "TIMES local qualification participant.",
  },
  {
    id: "exch",
    title: "LG Exchange: Krakow x Zagreb",
    department: "exchange",
    organizer: "LG Krakow",
    date: "3-9 Mar 2026",
    location: "Zagreb, Croatia",
    fee: 80,
    status: "withdrawn",
    deadline: "Withdrawn 18 Feb 2026",
    nextAction: "You withdrew this application.",
    motivation: "I wanted to help our members connect with Zagreb.",
    experience: "Exchange logistics team.",
  },
];

export const dashboardTasks = [
  { id: "travel", title: "Upload travel info", sub: "Taste of the Bosphorus organiser needs arrival details", unread: true },
  { id: "confirm", title: "Confirm participation", sub: "PEAK: Black Forest Adventures is waiting for your confirmation", unread: true },
  { id: "profile", title: "Profile missing LinkedIn", sub: "Add a social link so organisers can identify you faster", unread: false },
  { id: "message", title: "Organizer sent a message", sub: "LG Istanbul-ITU asked a travel follow-up question", unread: true },
];

export const organizerEvent = {
  title: "Taste of Bosphorus",
  department: "Cultural Development",
  kind: "Activity Week",
  organizer: "LG Istanbul-ITU",
  date: "Sep 14-20, 2026",
  location: "Istanbul, Turkey",
  deadline: "Jul 31, 2026",
  capacity: 12,
  fee: "EUR 95 participation fee",
  summary: "A week exploring Istanbul where two continents meet: local culture, company visits along the Bosphorus, and warm LG Istanbul-ITU hospitality.",
};

export const organizerApplicants: OrganizerApplicant[] = [
  {
    id: "lukas-brandt",
    name: "Lukas Brandt",
    localGroup: "Aachen",
    city: "Aachen",
    country: "Germany",
    region: "Central",
    memberType: "Board member",
    status: "accepted",
    submitted: "Jul 9, 2026",
    fit: 92,
    rating: 5,
    interests: ["facilitation", "corporate relations", "culture"],
    roleTags: ["Coordinator", "Trainer"],
    attended: 7,
    organized: 3,
    motivation: "I have wanted to experience an Istanbul event since my first Council Meeting. I can bring trainer energy and help wherever needed.",
    experience: "Organised two Activity Weeks in Aachen and co-facilitated trainings at three central events.",
    travel: "Flexible on arrival; can come a day early to help set up.",
    notes: "Reached out proactively offering to run a session. Easy yes.",
    flags: ["Experienced organiser"],
  },
  {
    id: "sofia-marchetti",
    name: "Sofia Marchetti",
    localGroup: "Milan",
    city: "Milan",
    country: "Italy",
    region: "Southern",
    memberType: "Active member",
    status: "accepted",
    submitted: "Jul 6, 2026",
    fit: 88,
    rating: 4,
    interests: ["design", "culture", "photography"],
    roleTags: ["Committee", "Coordinator"],
    attended: 5,
    organized: 1,
    motivation: "I run our local cultural exchange evenings and would love to learn how Istanbul-ITU does hospitality at this scale.",
    experience: "Coordinated Milan's exchange programme and a regional cultural weekend.",
    dietary: "Vegetarian",
    notes: "Strong application. Good regional balance for us too.",
    flags: ["Strong motivation"],
  },
  {
    id: "marko-horvat",
    name: "Marko Horvat",
    localGroup: "Zagreb",
    city: "Zagreb",
    country: "Croatia",
    region: "South-Eastern",
    memberType: "Board member",
    status: "accepted",
    submitted: "Jul 4, 2026",
    fit: 84,
    rating: 4,
    interests: ["logistics", "corporate relations", "culture"],
    roleTags: ["Local Responsible", "Board"],
    attended: 9,
    organized: 4,
    motivation: "As an LR I am always looking for ideas to bring home, and Istanbul-ITU has a reputation I want to see first-hand.",
    experience: "Four Activity Weeks organised, two regional meetings.",
    notes: "",
    flags: ["Accepted to overlapping Summer Academy"],
  },
  {
    id: "elif-demir",
    name: "Elif Demir",
    localGroup: "Ankara-Bilkent",
    city: "Ankara",
    country: "Turkey",
    region: "South-Eastern",
    memberType: "Active member",
    status: "waitlist",
    submitted: "Jul 8, 2026",
    fit: 70,
    rating: 3,
    interests: ["culture", "design"],
    roleTags: ["Committee"],
    attended: 4,
    organized: 1,
    motivation: "I am Turkish but have never spent real time in Istanbul as an ESTIEMer, only as a tourist.",
    experience: "PR for Ankara-Bilkent, designed materials for two events.",
    travel: "Can travel by bus, very flexible.",
    notes: "Strong applicant but already high Turkish representation among organisers.",
    flags: ["Same country as host"],
  },
  {
    id: "greta-schwarz",
    name: "Greta Schwarz",
    localGroup: "Vienna",
    city: "Vienna",
    country: "Austria",
    region: "Central",
    memberType: "Active member",
    status: "review",
    submitted: "Jul 11, 2026",
    fit: 72,
    rating: 4,
    interests: ["facilitation", "culture", "psychology"],
    roleTags: ["Trainer", "Committee"],
    attended: 5,
    organized: 2,
    motivation: "I am a trainer working on intercultural facilitation and this event is the perfect field study.",
    experience: "Certified trainer, ran sessions at two central events.",
    dietary: "Gluten-free",
    notes: "Confirm the day-2 arrival works with the company visit schedule.",
    flags: ["Late arrival"],
  },
  {
    id: "tomasz-nowak",
    name: "Tomasz Nowak",
    localGroup: "Wroclaw",
    city: "Wroclaw",
    country: "Poland",
    region: "Eastern",
    memberType: "Active member",
    status: "review",
    submitted: "Jul 12, 2026",
    fit: 64,
    rating: 3,
    interests: ["culture", "history", "photography"],
    roleTags: ["Member"],
    attended: 3,
    organized: 0,
    motivation: "History is my obsession and Istanbul is basically an open-air museum of empires.",
    experience: "Attended three events, active in local socials.",
    notes: "",
    flags: ["Missing info"],
  },
  {
    id: "maria-andersson",
    name: "Maria Andersson",
    localGroup: "Trondheim",
    city: "Trondheim",
    country: "Norway",
    region: "Nordic",
    memberType: "Newcomer",
    status: "review",
    submitted: "Jul 12, 2026",
    fit: 60,
    rating: 3,
    interests: ["culture", "hiking", "cooking"],
    roleTags: ["Member"],
    attended: 1,
    organized: 0,
    motivation: "I joined ESTIEM two months ago and everyone says the best way to understand it is to just go to an event.",
    experience: "New member, attended one local meeting so far.",
    dietary: "Vegan",
    travel: "Needs guidance on visa and route from Norway.",
    notes: "Promising newcomer. Check readiness for a week-long trip.",
    flags: ["First-time participant", "Missing info"],
  },
  {
    id: "petar-petrov",
    name: "Petar Petrov",
    localGroup: "Darmstadt",
    city: "Darmstadt",
    country: "Germany",
    region: "Central",
    memberType: "Active member",
    status: "submitted",
    submitted: "Jul 13, 2026",
    fit: 58,
    rating: 0,
    interests: ["culture", "esports", "finance"],
    roleTags: ["Member"],
    attended: 2,
    organized: 0,
    motivation: "A friend went last year and would not stop talking about it. I want my own stories to bore people with.",
    experience: "Two events attended.",
    notes: "",
  },
  {
    id: "iris-janssen",
    name: "Iris Janssen",
    localGroup: "Eindhoven",
    city: "Eindhoven",
    country: "Netherlands",
    region: "Western",
    memberType: "Active member",
    status: "rejected",
    submitted: "Jul 5, 2026",
    fit: 38,
    rating: 1,
    interests: ["nightlife", "travel"],
    roleTags: ["Member"],
    attended: 2,
    organized: 0,
    motivation: "Looking for a fun trip and Istanbul nightlife sounds great. Pretty flexible on the programme stuff.",
    experience: "Two events attended.",
    notes: "Motivation reads more like a holiday than an ESTIEM event.",
    flags: ["Weak fit"],
  },
  {
    id: "stefan-muller",
    name: "Stefan Muller",
    localGroup: "Karlsruhe",
    city: "Karlsruhe",
    country: "Germany",
    region: "Central",
    memberType: "Active member",
    status: "withdrawn",
    submitted: "Jul 3, 2026",
    fit: 68,
    rating: 3,
    interests: ["culture", "cycling"],
    roleTags: ["Member"],
    attended: 4,
    organized: 1,
    motivation: "Always wanted to visit Istanbul and this looked like the perfect way to do it with people I trust.",
    experience: "Four events attended, helped organise one local weekend.",
    notes: "Withdrew because an exam was rescheduled onto the event week.",
  },
];

export const globalSearchResults = [
  { kind: "ESTIEMer", title: "Marta Kowalska", meta: "LG Krakow" },
  { kind: "ESTIEMer", title: "Cagan Bozkurt", meta: "Ankara-Bilkent" },
  { kind: "Member area", title: "My Applications", meta: "Dashboard" },
  { kind: "Member area", title: "Prototype Navigator", meta: "Concept screens" },
  { kind: "Member area", title: "ITC Support Request", meta: "Ticket intake concept" },
  { kind: "Event", title: "Taste of the Bosphorus", meta: "Istanbul" },
  { kind: "Event", title: "A Career with Veeva Systems", meta: "Online" },
  { kind: "Local Group", title: "Ankara-Bilkent", meta: "Alterra Region" },
  { kind: "Local Group", title: "Istanbul-ITU", meta: "Turkey" },
  { kind: "ESTIEM Group", title: "PRC", meta: "Public Relations Committee" },
  { kind: "ESTIEM Group", title: "ITC", meta: "Information Technology Committee" },
];

export const notifications = [
  { title: "Your application for Taste of the Bosphorus was accepted", time: "12 min ago", unread: true },
  { title: "Application deadline for Delta Motivational Weekend is tomorrow", time: "1 h ago", unread: true },
  { title: "You were added to ITC group", time: "Yesterday", unread: false },
  { title: "New member joined LG Istanbul-ITU", time: "Yesterday", unread: false },
  { title: "Cagan Bozkurt updated Ankara-Bilkent board information", time: "2 days ago", unread: false },
];

export function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
}

export function findGroup(slug: string) {
  return estiemGroups.find((group) => group.slug === slug) ?? estiemGroups[0];
}

export function findLocalGroup(slug: string) {
  return localGroups.find((group) => group.slug === slug) ?? localGroups[2];
}

export function findMember(id: string) {
  return estiemMembers.find((member) => member.id === id) ?? estiemMembers[0];
}

export function findApplication(id: string) {
  return memberApplications.find((application) => application.id === id) ?? memberApplications[0];
}
