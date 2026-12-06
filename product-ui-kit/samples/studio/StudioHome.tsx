"use client";
// Sample: the agent studio's home in TalkCaptain's demo workspace. The agents are the demo cast
// (facts.md), the calls are test calls between AI agents about fictional businesses, and every
// figure is made up and labelled Sample.
import { useEffect, useState } from "react";
import { CalendarCheck, Clock, EnvelopeSimple, Headset, Phone, Play, Waveform } from "@phosphor-icons/react/dist/ssr";
import { Character } from "@vendor/web-kit/character";
import { Button, ButtonLink } from "@kit/ui/Button";
import { PageHeader } from "@kit/ui/PageHeader";
import { StatCard } from "@kit/ui/StatCard";
import { IconChip } from "@kit/ui/IconChip";
import { Tabs, tabPanelProps } from "@kit/ui/Tabs";
import { Modal } from "@kit/ui/Modal";
import { Select } from "@kit/ui/Field";
import { toast } from "@kit/lib/toast";
import { AgentCard } from "@kit/conversation/AgentCard";
import { CallRow } from "@kit/conversation/CallRow";
import { CampaignTable } from "@kit/conversation/CampaignTable";
import { KnowledgeBaseList } from "@kit/conversation/KnowledgeBaseList";
import { TestRunTable } from "@kit/conversation/TestRunTable";
import { SampleBadge } from "@kit/demo/Honesty";
import { StudioShell } from "../StudioShell";
import { AGENTS, BUSINESSES, CALLS, CAMPAIGNS, DOCUMENTS, TEST_RUNS } from "../data";

const TABS = [
  { value: "calls", label: "Calls", count: CALLS.length },
  { value: "campaigns", label: "Outbound lists", count: CAMPAIGNS.length },
  { value: "knowledge", label: "Knowledge base", count: DOCUMENTS.length },
  { value: "tests", label: "Test calls", count: TEST_RUNS.length },
] as const;

type Tab = (typeof TABS)[number]["value"];

export default function StudioHome() {
  const [tab, setTab] = useState<Tab>("calls");
  const [asking, setAsking] = useState(false);

  // The sidebar's Outbound lists and Knowledge base links open their tab here
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("tab");
    if (want && TABS.some((t) => t.value === want)) setTab(want as Tab);
  }, []);

  const current = tab === "campaigns" ? "campaigns" : tab === "knowledge" ? "knowledge" : "home";

  return (
    <StudioShell current={current} crumb="Home">
      <PageHeader
        eyebrow="Agent studio"
        title="Today"
        badge={<SampleBadge />}
        line="Sunday 6 December. Test calls between AI agents, about fictional businesses."
        actions={
          <>
            <ButtonLink href="/call" variant="secondary" icon={<Play size={16} weight="fill" aria-hidden="true" />}>
              Hear a call
            </ButtonLink>
            <Button variant="accent" icon={<Waveform size={18} aria-hidden="true" />} onClick={() => setAsking(true)}>
              Make a test call
            </Button>
          </>
        }
      />

      <section aria-label="Today in figures" className="grid grid-cols-2 gap-3 tablet:gap-4 desktop:grid-cols-4">
        <StatCard
          label="Test calls"
          value="24"
          note="Since 8 am"
          badge={<SampleBadge />}
          icon={
            <IconChip size="sm">
              <Phone size={18} />
            </IconChip>
          }
        />
        <StatCard
          label="Bookings made"
          value="9"
          note="Viewings and check-ups"
          badge={<SampleBadge />}
          icon={
            <IconChip size="sm">
              <CalendarCheck size={18} />
            </IconChip>
          }
        />
        <StatCard
          label="Handed to a person"
          value="5"
          note="Transfers and callbacks"
          badge={<SampleBadge />}
          icon={
            <IconChip size="sm">
              <Headset size={18} />
            </IconChip>
          }
        />
        <StatCard
          label="Average call"
          value="1:54"
          note="Across 24 calls"
          badge={<SampleBadge />}
          icon={
            <IconChip size="sm">
              <Clock size={18} />
            </IconChip>
          }
        />
      </section>

      <section aria-labelledby="agents-title" className="mt-10 tablet:mt-12">
        <div className="mb-5 flex flex-col gap-1">
          <h2 id="agents-title" className="t-card text-ink">
            Agents
          </h2>
          <p className="t-note text-ink-soft">Live demo agents. Uses your microphone, no sign-up needed.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 tablet:grid-cols-3 desktop:gap-5">
          {AGENTS.map((a) => (
            <AgentCard
              key={a.id}
              name={a.name}
              role={a.role}
              line={a.line}
              featured={a.featured}
              character={<Character who={a.character} seed={a.name.charCodeAt(0) * 7} className="w-full" />}
              status={{ kind: "live", label: "Live" }}
              note={a.playing}
              actions={
                <>
                  {a.id === "jack" ? (
                    <ButtonLink href="/live" size="sm" icon={<Waveform size={16} aria-hidden="true" />}>
                      Talk live
                    </ButtonLink>
                  ) : (
                    <Button
                      size="sm"
                      icon={<Waveform size={16} aria-hidden="true" />}
                      onClick={() => toast(`${a.name}'s test call opens in the live sample: try Jack`, { demo: true, tone: "info" })}
                    >
                      Talk live
                    </Button>
                  )}
                  <ButtonLink href="/call" size="sm" variant="secondary">
                    Hear a call
                  </ButtonLink>
                </>
              }
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="activity-title" className="mt-10 rounded-card bg-surface inset-ring inset-ring-line tablet:mt-12">
        <div className="flex flex-col gap-4 px-5 pt-5 pb-4 tablet:flex-row tablet:items-center tablet:justify-between tablet:px-6 tablet:pt-6">
          <div className="flex items-center gap-2">
            <h2 id="activity-title" className="t-card text-ink">
              Activity
            </h2>
            <SampleBadge />
          </div>
          <Tabs value={tab} options={TABS} onChange={(v) => setTab(v as Tab)} label="Activity" idBase="activity" />
        </div>

        <div {...tabPanelProps("activity", tab)} className="border-t border-line outline-none">
          {tab === "calls" && (
            <ul aria-label="Today's calls">
              {CALLS.map((c) => (
                <CallRow
                  key={c.id}
                  direction={c.direction}
                  title={c.title}
                  meta={`${c.agent} · ${c.business} · caller: ${c.persona}`}
                  extra={c.noSummary}
                  duration={c.seconds}
                  time={c.time}
                  status={c.status}
                  href={c.id === "c-1042" ? "/call" : undefined}
                  onOpen={c.id === "c-1042" ? undefined : () => toast("This sample opens one call record: the 10:42 am call", { demo: true, tone: "info" })}
                />
              ))}
            </ul>
          )}
          {tab === "campaigns" && (
            <div>
              <p className="px-5 pt-4 pb-3 t-note text-ink-soft tablet:px-6">
                Jack for {BUSINESSES.lettings}. It calls in the hours you set, tries again for the people it missed and books interested people in with your team.
              </p>
              <CampaignTable campaigns={CAMPAIGNS} bare onOpen={(c) => toast(`${c.name}: the list's own page isn't in this sample`, { demo: true, tone: "info" })} />
            </div>
          )}
          {tab === "knowledge" && (
            <div>
              <div className="flex flex-col gap-3 px-5 pt-4 pb-3 tablet:flex-row tablet:items-center tablet:justify-between tablet:px-6">
                <p className="t-note text-ink-soft">
                  Amy for {BUSINESSES.dental}. You can&apos;t upload documents yourself yet. We load them for you.
                </p>
                <ButtonLink href="mailto:contact@talkcaptain.com" size="sm" variant="secondary" icon={<EnvelopeSimple size={16} aria-hidden="true" />}>
                  Send us a document
                </ButtonLink>
              </div>
              <KnowledgeBaseList documents={DOCUMENTS} bare />
            </div>
          )}
          {tab === "tests" && (
            <div>
              <p className="px-5 pt-4 pb-3 t-note text-ink-soft tablet:px-6">
                Jack for {BUSINESSES.lettings}. One agent plays your business and another plays a caller from a written persona. A person reviews the result.
              </p>
              <TestRunTable runs={TEST_RUNS} bare onListen={() => toast("Playing the test call", { demo: true, tone: "info" })} />
            </div>
          )}
        </div>
      </section>

      <Modal
        open={asking}
        onClose={() => setAsking(false)}
        title="Make a test call"
        description="Talk to an agent yourself, as the caller. It uses your microphone."
        footer={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              Cancel
            </Button>
            <ButtonLink href="/live" icon={<Waveform size={18} aria-hidden="true" />}>
              Start the test call
            </ButtonLink>
          </>
        }
      >
        <Select
          label="Agent"
          defaultValue="jack"
          options={AGENTS.map((a) => ({ value: a.id, label: `${a.name}, ${a.role.toLowerCase()}` }))}
          hint="In this sample, Jack takes the call."
        />
      </Modal>
    </StudioShell>
  );
}
