"use client";
// Sample: one call record. Jack, playing a fictional letting agent, calls back a new lead from an
// AI caller, qualifies them and books a viewing. A scripted example call with no audio, so the
// player runs on a clock (Demo mode) and the record carries the example-call disclosure.
import { ArrowLeft, CalendarCheck, Check, ChatCircleDots, FileText, Hash, Microphone, AddressBook } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@kit/ui/Button";
import { PageHeader } from "@kit/ui/PageHeader";
import { Card } from "@kit/ui/Card";
import { Badge } from "@kit/ui/Badge";
import { IconChip } from "@kit/ui/IconChip";
import { CallDetail } from "@kit/conversation/CallDetail";
import { DemoModeTag, SampleBadge } from "@kit/demo/Honesty";
import { StudioShell } from "../StudioShell";
import { BUSINESSES, EXAMPLE_CALL_DISCLOSURE, RECORD } from "../data";

const DETAILS = [
  { label: "Agent", value: "Jack, sales qualifier" },
  { label: "Business", value: `${BUSINESSES.lettings} (fictional)` },
  { label: "Call", value: "Outbound callback" },
  { label: "Trigger", value: "Website enquiry" },
  { label: "Caller", value: "An AI caller playing a new lead" },
  { label: "Started", value: RECORD.started },
  { label: "Length", value: "1:28" },
];

const SENT = [
  { icon: <CalendarCheck size={18} />, tool: "Google Calendar", what: "Viewing booked, Thu 10 Dec, 5:30 pm" },
  { icon: <AddressBook size={18} />, tool: "HubSpot", what: "Lead updated: qualified" },
  { icon: <Hash size={18} />, tool: "Slack", what: "Lettings team told about the parking question" },
];

const KEPT = [
  { icon: <Microphone size={18} />, label: "A recording of the call" },
  { icon: <FileText size={18} />, label: "A written transcript of what both sides said" },
  { icon: <ChatCircleDots size={18} />, label: "A summary, because this agent has the review step" },
];

export default function CallRecord() {
  return (
    <StudioShell current="calls" crumb="Calls">
      <PageHeader
        back={
          <a href="/studio" className="inline-flex items-center gap-1.5 t-note font-medium text-ink-soft transition-colors hover:text-ink">
            <ArrowLeft size={14} aria-hidden="true" />
            Today&apos;s calls
          </a>
        }
        eyebrow="Call record"
        title={RECORD.title}
        badge={<SampleBadge />}
        line={`Jack called back a new lead for ${BUSINESSES.lettings} within a minute of the enquiry, and booked a viewing.`}
        actions={
          <ButtonLink href="/live" variant="secondary">
            Make a test call
          </ButtonLink>
        }
      />

      <div className="grid grid-cols-1 gap-5 desktop:grid-cols-[minmax(0,1fr)_340px] desktop:gap-6">
        <CallDetail
          id={RECORD.id}
          title="Lead callback"
          context={`${BUSINESSES.lettings} · ${RECORD.started}`}
          badge={
            <>
              <Badge>Example call</Badge>
              <DemoModeTag />
            </>
          }
          avatar={<img src="/brand/captain/captain-smile.svg" alt="" className="h-auto w-11" />}
          agentName={RECORD.agentName}
          duration={RECORD.duration}
          lines={RECORD.lines}
          actions={RECORD.actions}
          summary={RECORD.summary}
          disclosure={EXAMPLE_CALL_DISCLOSURE}
        />

        <div className="flex flex-col gap-5">
          <Card title="Details" right={<SampleBadge />}>
            <dl className="flex flex-col">
              {DETAILS.map((d) => (
                <div key={d.label} className="flex justify-between gap-4 border-b border-line py-2.5 first:pt-0 last:border-b-0 last:pb-0">
                  <dt className="t-note text-ink-soft">{d.label}</dt>
                  <dd className="text-right t-ui text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card title="Sent to the business's tools" sub="The moment the call ended">
            <ul className="flex flex-col gap-3">
              {SENT.map((s) => (
                <li key={s.tool} className="flex items-start gap-3">
                  <IconChip size="sm">{s.icon}</IconChip>
                  <span className="flex min-w-0 flex-col gap-0.5 pt-0.5">
                    <span className="t-label text-ink">{s.tool}</span>
                    <span className="t-note text-ink-soft">{s.what}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Kept for this call">
            <ul className="flex flex-col gap-2.5">
              {KEPT.map((k) => (
                <li key={k.label} className="flex items-start gap-2.5 t-ui text-ink">
                  <Check size={16} className="mt-[3px] shrink-0 text-success" aria-hidden="true" />
                  {k.label}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-line pt-4 t-note text-ink-soft">
              There&apos;s no client sign-in to browse your calls yet. Records reach you through your own tools.
            </p>
          </Card>
        </div>
      </div>
    </StudioShell>
  );
}
