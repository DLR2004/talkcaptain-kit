import { Play } from "@phosphor-icons/react/dist/ssr";
import { formatTime } from "../lib/format";
import { Badge, type StatusKind } from "../ui/Badge";
import { Table, type Column } from "../ui/Table";

/*
 * Test calls before go-live (facts.md): "we run test calls on the moments that break agents:
 * names, interruptions, the way people really talk, handovers and the end of the call. A person
 * reviews every one, and you can listen too." One agent plays the business and another plays a
 * caller from a written persona. The result is a person's review, never an automatic score.
 */
export type TestCheck = "Names" | "Interruptions" | "Real speech" | "Handovers" | "Endings";
export type TestReview = "passed" | "changes" | "waiting";
export type TestRun = { id: string; check: TestCheck; persona: string; seconds: number; review: TestReview; date: string };

/** What each check covers, in the words of facts.md */
export const TEST_CHECKS: Record<TestCheck, string> = {
  Names: "Names",
  Interruptions: "Interruptions",
  "Real speech": "The way people really talk",
  Handovers: "Handovers",
  Endings: "The end of the call",
};

const REVIEW: Record<TestReview, { label: string; kind: StatusKind }> = {
  passed: { label: "Reviewed: ready", kind: "done" },
  changes: { label: "Reviewed: needs a change", kind: "error" },
  waiting: { label: "Waiting for a person", kind: "idle" },
};

export function TestRunTable({
  runs,
  onListen,
  bare = false,
}: {
  runs: readonly TestRun[];
  /** Play the test call: "you can listen too" */
  onListen?: (run: TestRun) => void;
  bare?: boolean;
}) {
  const columns: Column<TestRun>[] = [
    { key: "check", header: "What it tests", phone: "primary", cell: (r) => TEST_CHECKS[r.check] },
    { key: "persona", header: "Caller persona", phone: "secondary", cell: (r) => r.persona },
    { key: "length", header: "Length", align: "right", phone: "aside", desktopOnly: true, cell: (r) => formatTime(r.seconds) },
    {
      key: "review",
      header: "Review",
      phone: "secondary",
      cell: (r) => <Badge status={REVIEW[r.review].kind}>{REVIEW[r.review].label}</Badge>,
    },
    {
      key: "listen",
      header: "Listen",
      align: "right",
      phone: "aside",
      cell: (r) =>
        onListen ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onListen(r);
            }}
            aria-label={`Listen to the ${TEST_CHECKS[r.check].toLowerCase()} test call`}
            className="inline-flex size-9 items-center justify-center rounded-full bg-surface-muted text-ink transition-colors hover:bg-line"
          >
            <Play size={14} weight="fill" aria-hidden="true" />
          </button>
        ) : (
          r.date
        ),
    },
  ];
  return <Table rows={runs} columns={columns} rowKey={(r) => r.id} caption="Test calls and their reviews" bare={bare} />;
}
