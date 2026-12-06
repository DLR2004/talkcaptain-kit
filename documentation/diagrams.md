# Diagrams

Call flows, handovers and system diagrams in our documents. Two ways to draw them, one look: **Mermaid** for anything that lives next to the words in a repository (any agent can write it, and GitHub renders it), and **hand-written SVG** for a diagram that goes into a PDF, a slide or a web page and has to be exactly right.

## When to draw

Draw when the reader needs to see **a conversation with branches** (a call flow), **who hands what to whom** (a handover), **parts and how they connect** (a system diagram) or **what happens in what order over time** (a sequence). If a numbered list says it, use the list.

## Rules

1. **One idea per diagram,** said in its caption: "An inbound call: answered and booked, or handed to your team."
2. **Up to about 12 boxes.** More means two diagrams.
3. **Left to right** for flows and systems; top to bottom only for a hierarchy.
4. **Boxes say what happens,** in the buyer's words ("Books straight into your calendar"). **Arrows carry the condition or the verb** ("asks for a person", "when the call ends").
5. **Every call flow shows where a person steps in,** and what happens when nobody picks up.
6. **Neutral by default. Coral marks the one highlighted path,** the route the diagram is about. Never two coral paths, never coral boxes or coral text.
7. **Start and end are pills** on canvas; steps are rounded boxes on white. No diamonds: a decision is a box that asks the question, or a branch label on the arrow.
8. **No icons, shadows, gradients, glows or 3D** inside a diagram. Words do the work.
9. **Facts only.** A box that says what the agent does must match `../design-system/brand/facts.md`; a client's flow uses their own rules, from their agent spec.
10. **Alt text** that says what the diagram shows in two or three sentences, and a caption under it.

## Mermaid theme

Put this line at the top of every Mermaid diagram. It sets Satoshi (with its fallbacks), white boxes with 1 px `#E3DFD6` borders, ink text, grey `#8A8F97` arrows and canvas groups.

```text
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Satoshi, ui-sans-serif, system-ui, sans-serif", "fontSize": "15px", "primaryColor": "#FFFFFF", "primaryBorderColor": "#E3DFD6", "primaryTextColor": "#121417", "secondaryColor": "#F6F4EF", "tertiaryColor": "#FFFFFF", "lineColor": "#8A8F97", "textColor": "#4A4F57", "clusterBkg": "#F6F4EF", "clusterBorder": "#E3DFD6", "edgeLabelBackground": "#FFFFFF", "noteBkgColor": "#EFECE5", "noteBorderColor": "#E3DFD6", "noteTextColor": "#121417"}, "flowchart": {"curve": "basis", "nodeSpacing": 36, "rankSpacing": 48}}}%%
```

Then, at the end of the diagram:

```text
classDef ends fill:#F6F4EF,stroke:#E3DFD6,stroke-width:1px,color:#121417;
class A,E ends
linkStyle 0,1,2,3 stroke:#F04E23,stroke-width:2px;
```

- **Shapes:** `A([Start or end])` for pills, `B(A step)` for rounded boxes. Break long labels with `<br/>`; keep each line under about 22 characters.
- **The highlighted path:** list its links in `linkStyle`, counted from 0 in the order they're written. Mermaid keeps the arrowheads grey; that's expected.
- **Keep `"curve": "basis"`.** The step curve clips descenders in some renderers.
- **Sequences** (`sequenceDiagram`) take the same line; their actors pick up the white boxes and grey lines.

## Example: a lead callback in Mermaid

The source is `diagrams/lead-callback-flow.mmd`. Every label is from `facts.md`, section 3.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Satoshi, ui-sans-serif, system-ui, sans-serif", "fontSize": "15px", "primaryColor": "#FFFFFF", "primaryBorderColor": "#E3DFD6", "primaryTextColor": "#121417", "secondaryColor": "#F6F4EF", "tertiaryColor": "#FFFFFF", "lineColor": "#8A8F97", "textColor": "#4A4F57", "clusterBkg": "#F6F4EF", "clusterBorder": "#E3DFD6", "edgeLabelBackground": "#FFFFFF", "noteBkgColor": "#EFECE5", "noteBorderColor": "#E3DFD6", "noteTextColor": "#121417"}, "flowchart": {"curve": "basis", "nodeSpacing": 36, "rankSpacing": 48}}}%%
flowchart LR
  A([A portal, ad or<br/>website enquiry]) -->|within a minute| B(The agent calls<br/>and says it's an AI)
  B --> C(Answers questions<br/>and qualifies the lead)
  C --> D(Books the meeting<br/>before interest fades)
  D --> E([A summary, the CRM<br/>updated and an alert])
  B -->|no answer| F(Follows up)
  C -->|wants a person| G([A warm conversation<br/>handed to your team])
  classDef ends fill:#F6F4EF,stroke:#E3DFD6,stroke-width:1px,color:#121417;
  class A,E,G ends
  linkStyle 0,1,2,3 stroke:#F04E23,stroke-width:2px;
```

Caption: *A new enquiry gets a call within a minute; the agent qualifies the lead and books the meeting, or hands the conversation to your team.*

## SVG style

For a call flow or system diagram in a PDF, a slide or on the web. Write the SVG by hand (or export Mermaid and tidy it), following these values:

| Part | Value |
|---|---|
| Canvas | Transparent; the page or the figure frame supplies white or canvas. A `viewBox` about 1000 units wide fills an A4 text column with 16-unit text at about 7 pt |
| Step box | White `#FFFFFF`, 1 px `#E3DFD6` border, 14-unit corners, at least 16 units of padding |
| Start and end | A pill: canvas `#F6F4EF`, 1 px `#E3DFD6` border, corners half the height |
| Box text | Satoshi 500, 16 units, ink `#121417`, centred, `-0.01em`; a second line of detail in Satoshi 400, 13.5 units, ink soft `#4A4F57` |
| Arrows | 1.25 px `#8A8F97`, round caps, an open chevron head; straight runs and right angles |
| The highlighted path | 2 px coral `#F04E23`, with a coral head. One path only |
| Branch labels | Satoshi 400, 13.5 units, ink soft, beside the line, never on it |
| Legend | Only when coral needs explaining: a short coral line and a grey one, with their meanings |
| Groups (system diagrams) | Canvas fill, 1 px `#E3DFD6` border, 20-unit corners, the group's name in 12-unit uppercase ink soft at `+0.08em` |
| Font loading | `font-family="Satoshi, ui-sans-serif, system-ui, sans-serif"` on the root, plus the Fontshare `@import` in a `<style>` block for when the SVG is opened on its own |
| Accessibility | `role="img"`, a `<title>` and a `<desc>` that says what the diagram shows |

Prefix class names and ids (`cf-box`, `cf-arrow`) so the SVG can be pasted inline into a page without clashing with the page's own styles.

**In a PDF, paste the SVG inline** rather than linking it with `<img>`: an SVG loaded as an image can't fetch Satoshi, so it would print in a fallback font. The A4 proposal and agent spec templates in `../design-system/documents/` show this.

## Example: an inbound call in SVG

![An inbound call: answered and booked, or handed to your team](diagrams/inbound-call-flow.svg)

*An inbound call: answered and booked, or handed to your team.* The source is `diagrams/inbound-call-flow.svg`, written by hand. The coral path is the call the agent completes on its own; the grey routes are the handover, live where the phone system allows it and a callback where it doesn't.

## On dark slides

<!-- lint:off -->
Ink `#121417` background, white box text, boxes in white at 6% with a border of white at 18%, arrows in white at 45%, and coral for the one path (coral on ink is 5.1 : 1).
<!-- lint:on -->

## Exporting

- **Mermaid to SVG:** the Mermaid CLI (`mmdc -i flow.mmd -o flow.svg`), or copy the SVG from any renderer. Keep the `.mmd` beside the export so the next person can edit it.
- **SVG to PNG,** for tools that can't take SVG: `sh tools/still.sh <file.svg> <out.png> <width> <height>` renders it at twice the size.
