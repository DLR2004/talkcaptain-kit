import { ArrowRight, ChatCircleDots, Lifebuoy, ListChecks, Phone, SquaresFour, Waveform } from "@phosphor-icons/react/dist/ssr";
import { IconChip } from "@kit/ui/IconChip";

const PAGES = [
  { href: "/studio", title: "Agent studio", line: "The home of a workspace: agents, today's calls, outbound lists, documents and test calls.", icon: <SquaresFour size={22} /> },
  { href: "/call", title: "Call record", line: "One call: the recording, what the agent did, the summary and the transcript.", icon: <Phone size={22} /> },
  { href: "/live", title: "Live test call", line: "Talking to an agent: the live Captain listening, talking and thinking.", icon: <Waveform size={22} /> },
  { href: "/chat", title: "Website chat", line: "The chat panel and launcher on a page, with suggested replies and the AI disclosure.", icon: <ChatCircleDots size={22} /> },
  { href: "/docs", title: "Help centre", line: "A help article built from the facts, with callouts, an example file and feedback.", icon: <Lifebuoy size={22} /> },
  { href: "/parts", title: "Parts", line: "Every part on one page, from buttons to the call player, with its states.", icon: <ListChecks size={22} /> },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-[1120px] px-5 pt-10 pb-20 tablet:px-8 tablet:pt-16 desktop:px-10">
      <img src="/brand/talkcaptain-logo-color.svg" alt="TalkCaptain" className="h-auto w-[148px]" />
      <p className="mt-12 t-eyebrow text-accent">Product UI kit</p>
      <h1 className="mt-3 max-w-[720px] text-[34px] leading-[1.1] font-medium tracking-[-0.025em] text-balance text-ink tablet:text-[42px] tablet:tracking-[-0.03em]">
        The screens inside the product, and the widgets on a client&apos;s site.
      </h1>
      <p className="mt-4 max-w-[640px] t-body text-ink-soft">
        React 19 and Tailwind 4 parts in TalkCaptain&apos;s brand, four sample screens and a help centre. Every name, call and figure in the samples is made up and labelled.
      </p>
      <ul className="mt-12 grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
        {PAGES.map((p) => (
          <li key={p.href}>
            <a
              href={p.href}
              className="group flex h-full flex-col gap-4 rounded-card bg-surface p-6 inset-ring inset-ring-line transition-[translate] duration-300 ease-spring motion-safe:hover:-translate-y-0.5"
            >
              <IconChip>{p.icon}</IconChip>
              <span className="flex flex-col gap-1.5">
                <span className="t-card text-ink">{p.title}</span>
                <span className="t-ui text-ink-soft">{p.line}</span>
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 t-label text-ink">
                Open
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
