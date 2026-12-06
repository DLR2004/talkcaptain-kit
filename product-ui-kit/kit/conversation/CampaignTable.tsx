import { Badge, type StatusKind } from "../ui/Badge";
import { Table, type Column } from "../ui/Table";

/*
 * Outbound calling through a list (facts.md): the agent "works through your own lists: old leads
 * to win back, renewals coming up, payments and appointments to follow up, open days and
 * admissions to chase, and leads to qualify. It calls in the hours you set, tries again for the
 * people it missed and books interested people in with your team."
 * Only people you're allowed to call for that purpose. Voicemail appears as an outcome only.
 */
export type Campaign = {
  id: string;
  name: string;
  /** Which kind of list, in the words above: "Old leads to win back" */
  purpose: string;
  /** The hours you set: "Mon to Fri, 10 am to 6 pm" */
  hours: string;
  total: number;
  called: number;
  reached: number;
  booked: number;
  voicemail: number;
  /** The people it missed and will try again */
  retrying: number;
  state: "running" | "scheduled" | "done" | "paused";
  /** "Starts Mon 8 Dec", "Next try 3 pm" */
  when?: string;
};

const STATE: Record<Campaign["state"], { label: string; kind: StatusKind }> = {
  running: { label: "Calling", kind: "live" },
  scheduled: { label: "Scheduled", kind: "idle" },
  done: { label: "Finished", kind: "done" },
  paused: { label: "Paused", kind: "idle" },
};

function Progress({ called, total }: { called: number; total: number }) {
  const share = total ? called / total : 0;
  return (
    <span className="flex min-w-[120px] flex-col gap-1.5">
      <span className="t-note text-ink-soft tabular-nums">
        {called} of {total} called
      </span>
      <span
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={called}
        aria-label={`${called} of ${total} called`}
        className="block h-1.5 w-full overflow-hidden rounded-pill bg-surface-muted"
      >
        <span className="block h-full rounded-pill bg-ink" style={{ width: `${Math.round(share * 100)}%` }} />
      </span>
    </span>
  );
}

export function CampaignTable({
  campaigns,
  onOpen,
  bare = false,
}: {
  campaigns: readonly Campaign[];
  onOpen?: (c: Campaign) => void;
  bare?: boolean;
}) {
  const columns: Column<Campaign>[] = [
    {
      key: "name",
      header: "List",
      phone: "primary",
      cell: (c) => (
        <span className="flex flex-col gap-0.5">
          <span className="t-label text-ink">{c.name}</span>
          <span className="t-note text-ink-soft">{c.purpose}</span>
        </span>
      ),
    },
    { key: "hours", header: "Calling hours", phone: "secondary", cell: (c) => c.hours },
    { key: "progress", header: "Progress", desktopOnly: true, cell: (c) => <Progress called={c.called} total={c.total} /> },
    { key: "reached", header: "Reached", align: "right", cell: (c) => c.reached },
    { key: "booked", header: "Booked", align: "right", phone: "aside", cell: (c) => `${c.booked} booked` },
    { key: "voicemail", header: "Voicemail", align: "right", desktopOnly: true, cell: (c) => c.voicemail },
    { key: "retrying", header: "Trying again", align: "right", desktopOnly: true, cell: (c) => c.retrying },
    {
      key: "state",
      header: "Status",
      phone: "secondary",
      cell: (c) => (
        <span className="flex flex-col items-start gap-1">
          <Badge status={STATE[c.state].kind}>{STATE[c.state].label}</Badge>
          {c.when && <span className="t-note text-ink-soft">{c.when}</span>}
        </span>
      ),
    },
  ];
  return (
    <Table
      rows={campaigns}
      columns={columns}
      rowKey={(c) => c.id}
      caption="Outbound call lists"
      onRowClick={onOpen}
      rowLabel={(c) => `Open ${c.name}`}
      bare={bare}
    />
  );
}
