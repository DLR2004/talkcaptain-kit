"use client";
// The sample help article: what to send for an agent's knowledge base. Every statement about
// TalkCaptain is quoted from design-system/brand/facts.md; the example file and the documents in
// the list are made up, for a fictional dental practice, and labelled Sample.
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "../kit/ui/Button";
import { DemoModeBar, SampleBadge } from "../kit/demo/Honesty";
import { KnowledgeBaseList, type KnowledgeDoc } from "../kit/conversation/KnowledgeBaseList";
import { ArticleHeader, HelpCentre, Prose, type DocsNavGroup } from "./HelpCentre";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { Feedback } from "./Feedback";

const NAV: DocsNavGroup[] = [
  {
    label: "Getting started",
    links: [
      { id: "build", label: "How we build your agent", href: "#" },
      { id: "testing", label: "Test calls before go-live", href: "#" },
    ],
  },
  {
    label: "Your agent",
    links: [
      { id: "knowledge", label: "What to send for the knowledge base", href: "#" },
      { id: "handover", label: "Handing calls to your team", href: "#" },
      { id: "outbound", label: "Outbound calling", href: "#" },
    ],
  },
  {
    label: "Calls and records",
    links: [
      { id: "records", label: "Call records and summaries", href: "#" },
      { id: "data", label: "Recordings and your data", href: "#" },
    ],
  },
];

const TOC = [
  { id: "what-you-can-send", label: "What you can send" },
  { id: "answer-not-there", label: "When the answer isn't there" },
  { id: "example-file", label: "An example file" },
  { id: "before-go-live", label: "Before it takes a real call" },
  { id: "where-it-runs", label: "Where it runs" },
];

const SAMPLE_DOCS: KnowledgeDoc[] = [
  { name: "Questions callers ask", type: "MD", bytes: 14_200, loaded: "2 Dec 2026" },
  { name: "Opening hours and emergencies", type: "PDF", bytes: 248_000, loaded: "2 Dec 2026" },
  { name: "Treatments we offer", type: "DOCX", bytes: 1_310_000, loaded: "28 Nov 2026" },
];

const EXAMPLE = `# Hollyhock Dental: questions callers ask

## When are you open?
Monday to Friday, 8 am to 6 pm. Saturday, 9 am to 1 pm.

## Do you see emergency patients?
Yes. We keep emergency slots every weekday morning and on Saturdays.
Call as early as you can and we'll find you a time.

## Do you take new patients?
Yes, adults and children. The first visit is a full check-up.

## Where are you?
14 Orchard Lane, next to the library. Free parking behind.`;

export function SampleHelpArticle({ logoSrc = "/brand/talkcaptain-logo-color.svg" }: { logoSrc?: string }) {
  return (
    <HelpCentre
      logoSrc={logoSrc}
      nav={NAV}
      current="knowledge"
      toc={TOC}
      banner={
        <DemoModeBar>
          Sample help centre. What it says about TalkCaptain is from talkcaptain.com; the example file and documents are made up.
        </DemoModeBar>
      }
      contact={
        <ButtonLink href="mailto:contact@talkcaptain.com" variant="secondary" size="sm" icon={<EnvelopeSimple size={16} aria-hidden="true" />}>
          Contact us
        </ButtonLink>
      }
    >
      <article>
        <ArticleHeader
          crumbs={["Help centre", "Your agent"]}
          title="What to send for your agent's knowledge base"
          lede="Your agent answers callers from the documents you give us. Here's what it can use, who loads it, and what happens when a caller asks something your documents don't answer."
          updated="6 December 2026"
        />
        <Prose>
          <h2 id="what-you-can-send">What you can send</h2>
          <p>
            The knowledge base takes <strong>PDF, Word (DOCX), plain text, Markdown, CSV, HTML and JSON files, up to 5 MB each</strong>. Send what
            your team already uses to answer callers.
          </p>
        </Prose>

        <Callout tone="limit" title="You can't upload documents yourself yet">
          <p>We load them for you. Questions about what to send? Write to contact@talkcaptain.com.</p>
        </Callout>

        <figure className="my-6 max-w-[680px]">
          <KnowledgeBaseList documents={SAMPLE_DOCS} caption="A knowledge base once the documents are loaded" />
          <figcaption className="mt-3 flex flex-wrap items-center gap-2 t-note text-ink-soft">
            <SampleBadge />
            How the list looks once the documents are loaded, for a fictional dental practice.
          </figcaption>
        </figure>

        <Prose>
          <h2 id="answer-not-there">When the answer isn't there</h2>
          <p>
            When the answer isn't there, it doesn't make one up: it takes the caller's details and hands over to your team.
          </p>
          <p>
            The agent puts the caller through to the right person where your phone system allows a live transfer. Where it doesn't, or when
            nobody picks up, it books a callback and sends your team the details.
          </p>

          <h2 id="example-file">An example file</h2>
          <p>
            A short list of the questions callers ask, in your own words, is a good place to start. Here's one in Markdown for a fictional
            dental practice: one question per heading, then the answer.
          </p>
        </Prose>

        <CodeBlock code={EXAMPLE} filename="questions-callers-ask.md" language="Markdown" badge={<SampleBadge />} />

        <Prose>
          <h2 id="before-go-live">Before it takes a real call</h2>
          <p>
            Before go-live we run test calls on the moments that break agents: names, interruptions, the way people really talk, handovers and
            the end of the call. A person reviews every one, and you can listen too.
          </p>

          <h2 id="where-it-runs">Where it runs</h2>
        </Prose>

        <Callout tone="note" title="For UK businesses">
          <p>
            Your agent runs on our servers in London, UK. To understand and answer callers, it sends what they say to AI providers, some of which
            process it outside the UK, for example in the EU or the US. UK GDPR applies, and we go through it with you.
          </p>
        </Callout>

        <Prose>
          <p>
            Next: how each call is kept, in <a href="#">call records and summaries</a>.
          </p>
        </Prose>

        <Feedback demo className="mt-12" />
      </article>
    </HelpCentre>
  );
}
