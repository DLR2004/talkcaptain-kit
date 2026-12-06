/*
 * Sample data for the playground: TalkCaptain's own demo workspace, where the demo agents (Amy,
 * Jack and Zoe) take test calls from AI callers about fictional businesses. Every business,
 * call, figure and document here is made up and every screen labels it Sample. Callers are
 * personas, never named people. What the agents are and do is quoted from
 * design-system/brand/facts.md.
 */
import type {
  Campaign,
  CallAction,
  CallSummary,
  KnowledgeDoc,
  StatusKind,
  TestRun,
  TranscriptLineData,
} from "@kit/index";

/** The disclosure for a scripted sample call, word for word from facts.md */
export const EXAMPLE_CALL_DISCLOSURE = "Example call. Both voices are AI. Business details are fictional.";

export const BUSINESSES = {
  dental: "Hollyhock Dental",
  lettings: "Juniper Row Lettings",
  garden: "Fernleaf Garden Supplies",
} as const;

export type AgentId = "amy" | "jack" | "zoe";

/** The cast, in card order: Amy, Jack, Zoe (facts.md). Jack is drawn by the Captain. */
export const AGENTS: ReadonlyArray<{
  id: AgentId;
  name: string;
  role: string;
  line: string;
  character: "amy" | "captain" | "zoe";
  playing: string;
  featured?: boolean;
}> = [
  {
    id: "amy",
    name: "Amy",
    role: "Receptionist",
    line: "Answers every call, handles questions and books appointments.",
    character: "amy",
    playing: `Playing ${BUSINESSES.dental}, a fictional practice`,
  },
  {
    id: "jack",
    name: "Jack",
    role: "Sales qualifier",
    line: "Calls new leads back in seconds, qualifies them and books the meeting.",
    character: "captain",
    playing: `Playing ${BUSINESSES.lettings}, a fictional letting agent`,
    featured: true,
  },
  {
    id: "zoe",
    name: "Zoe",
    role: "Customer support",
    line: "Resolves routine questions, tracks orders and hands tricky cases to a person.",
    character: "zoe",
    playing: `Playing ${BUSINESSES.garden}, a fictional shop`,
  },
];

export type SampleCall = {
  id: string;
  direction: "inbound" | "outbound";
  title: string;
  agent: string;
  business: string;
  persona: string;
  seconds: number;
  time: string;
  status: { label: string; kind: StatusKind };
  /** Why there's no summary, when there isn't one */
  noSummary?: string;
};

/** Today's test calls in the demo workspace */
export const CALLS: SampleCall[] = [
  {
    id: "c-1042",
    direction: "outbound",
    title: "Viewing booked",
    agent: "Jack",
    business: BUSINESSES.lettings,
    persona: "new lead from the website",
    seconds: 88,
    time: "10:42 am",
    status: { label: "Booked", kind: "done" },
  },
  {
    id: "c-1031",
    direction: "inbound",
    title: "Check-up booked",
    agent: "Amy",
    business: BUSINESSES.dental,
    persona: "new patient, a little anxious",
    seconds: 125,
    time: "10:31 am",
    status: { label: "Booked", kind: "done" },
  },
  {
    id: "c-1018",
    direction: "inbound",
    title: "Order tracked",
    agent: "Zoe",
    business: BUSINESSES.garden,
    persona: "customer waiting on a delivery",
    seconds: 107,
    time: "10:18 am",
    status: { label: "Answered", kind: "done" },
  },
  {
    id: "c-1005",
    direction: "inbound",
    title: "Put through to the practice",
    agent: "Amy",
    business: BUSINESSES.dental,
    persona: "caller in pain, asks for a person",
    seconds: 52,
    time: "10:05 am",
    status: { label: "Handed over", kind: "done" },
  },
  {
    id: "c-0947",
    direction: "outbound",
    title: "Voicemail",
    agent: "Jack",
    business: BUSINESSES.lettings,
    persona: "new lead from a property portal",
    seconds: 12,
    time: "9:47 am",
    status: { label: "Trying again", kind: "idle" },
    noSummary: "No summary: summaries are never written for calls under 15 seconds or voicemail.",
  },
  {
    id: "c-0930",
    direction: "inbound",
    title: "Callback booked for the team",
    agent: "Zoe",
    business: BUSINESSES.garden,
    persona: "customer with a damaged order",
    seconds: 182,
    time: "9:30 am",
    status: { label: "Callback booked", kind: "done" },
  },
];

/** The call record: Jack calls back a new lead for a fictional letting agent */
export const RECORD = {
  id: "c-1042",
  title: "Viewing booked for the flat on Elm Terrace",
  agentName: "Jack",
  duration: 88,
  started: "Sun 6 Dec 2026, 10:42 am",
  lines: [
    { speaker: "agent", t: 0, text: "Hi, it's Jack, the AI assistant for Juniper Row Lettings. You sent us an enquiry a moment ago. This call is recorded. Is now a good time?" },
    { speaker: "caller", t: 10, text: "Oh, that was quick. Yes, go ahead." },
    { speaker: "agent", t: 14, text: "Great. You asked about the two-bedroom flat on Elm Terrace. When are you hoping to move?" },
    { speaker: "caller", t: 21, text: "Early January, ideally. It's me and my partner." },
    { speaker: "agent", t: 26, text: "Thanks. And is the advertised rent within your budget?" },
    { speaker: "caller", t: 31, text: "Yes, it is." },
    { speaker: "agent", t: 34, text: "Any pets, or anything the landlord should know?" },
    { speaker: "caller", t: 39, text: "No pets. We both work full time." },
    { speaker: "agent", t: 44, text: "That all fits. I can offer a viewing on Thursday at 5:30 pm or Saturday at 11 am. Which suits you?" },
    { speaker: "caller", t: 53, text: "Thursday at half five, please." },
    { speaker: "agent", t: 57, text: "Done. You're booked for Thursday 10 December at 5:30 pm, at the flat." },
    { speaker: "caller", t: 64, text: "Is there parking there?" },
    { speaker: "agent", t: 68, text: "I don't have the parking details for that flat, so I've passed your question to the lettings team. They'll answer it before the viewing." },
    { speaker: "caller", t: 79, text: "Perfect, thanks." },
    { speaker: "agent", t: 82, text: "You're welcome. See you on Thursday. Goodbye." },
  ] satisfies TranscriptLineData[],
  actions: [
    { t: 57, title: "Viewing booked", detail: "Thu 10 Dec, 5:30 pm" },
    { t: 70, title: "Question passed on", detail: "Parking, to the lettings team" },
    { t: 86, title: "CRM updated", detail: "Lead qualified" },
    { t: 87, title: "Team alerted", detail: "Lettings team" },
  ] satisfies CallAction[],
  summary: {
    text: "A new lead for the two-bedroom flat on Elm Terrace, moving in early January with a partner. No pets, both working full time, and the advertised rent is within budget. A viewing is booked for Thursday 10 December at 5:30 pm. They asked about parking, which the agent couldn't answer, so it went to the lettings team.",
    outcome: "Viewing booked",
    details: [
      { label: "Move-in", value: "Early January" },
      { label: "Budget", value: "Within the advertised rent" },
      { label: "Pets", value: "None" },
      { label: "Viewing", value: "Thu 10 Dec, 5:30 pm" },
    ],
  } satisfies CallSummary,
};

/** The voicemail call: no summary, as facts.md says */
export const VOICEMAIL = {
  id: "c-0947",
  title: "Voicemail",
  agentName: "Jack",
  duration: 12,
  lines: [
    { speaker: "caller", t: 0, text: "(Voicemail greeting) Sorry, I can't take your call. Leave a message after the tone." },
  ] satisfies TranscriptLineData[],
};

export const CAMPAIGNS: Campaign[] = [
  {
    id: "win-back",
    name: "Enquiries from the autumn",
    purpose: "Old leads to win back",
    hours: "Mon to Fri, 10 am to 6 pm",
    total: 120,
    called: 84,
    reached: 37,
    booked: 6,
    voicemail: 18,
    retrying: 29,
    state: "running",
    when: "Next try 3 pm",
  },
  {
    id: "renewals",
    name: "Tenancies ending in February",
    purpose: "Renewals coming up",
    hours: "Mon to Sat, 9 am to 5 pm",
    total: 46,
    called: 0,
    reached: 0,
    booked: 0,
    voicemail: 0,
    retrying: 0,
    state: "scheduled",
    when: "Starts Mon 8 Dec",
  },
  {
    id: "viewings",
    name: "Viewing reminders, this week",
    purpose: "Appointments to follow up",
    hours: "Every day, 10 am to 7 pm",
    total: 22,
    called: 22,
    reached: 19,
    booked: 17,
    voicemail: 3,
    retrying: 0,
    state: "done",
  },
];

export const DOCUMENTS: KnowledgeDoc[] = [
  { name: "Questions callers ask", type: "MD", bytes: 14_200, loaded: "2 Dec 2026" },
  { name: "Opening hours and emergencies", type: "PDF", bytes: 248_000, loaded: "2 Dec 2026" },
  { name: "Treatments we offer", type: "DOCX", bytes: 1_310_000, loaded: "28 Nov 2026" },
  { name: "Practice policies", type: "PDF", bytes: 3_420_000, loaded: "28 Nov 2026" },
  { name: "Dentists and their days", type: "CSV", bytes: 46_000, loaded: "28 Nov 2026" },
  { name: "Website pages", type: "HTML", bytes: 412_000, loaded: "26 Nov 2026" },
  { name: "Booking rules", type: "JSON", bytes: 9_400, loaded: "26 Nov 2026" },
  { name: "Directions and parking", type: "TXT", bytes: 3_100, loaded: "26 Nov 2026" },
];

export const TEST_RUNS: TestRun[] = [
  { id: "t1", check: "Names", persona: "Says the street name three different ways", seconds: 96, review: "passed", date: "5 Dec" },
  { id: "t2", check: "Interruptions", persona: "Cuts in halfway through every answer", seconds: 131, review: "passed", date: "5 Dec" },
  { id: "t3", check: "Real speech", persona: "Strong accent, half-finished sentences", seconds: 154, review: "changes", date: "5 Dec" },
  { id: "t4", check: "Handovers", persona: "Asks for a person straight away", seconds: 47, review: "passed", date: "6 Dec" },
  { id: "t5", check: "Endings", persona: "Says goodbye before the booking is confirmed", seconds: 72, review: "waiting", date: "6 Dec" },
];
