# Video scripts

Scripts, voice-over, captions and on-screen text for product videos, explainers, social clips and logo stings. How videos are built and rendered is in `video/`.

## Decide first

- **The one thing** the viewer should know or do afterwards.
- **Where it plays and for how long.** Most social clips play muted, so the words on screen carry the message.
- **What it shows:** the product working (a sample call with captions, a lead called back, a booking landing, the Captain reacting). No stock footage, and none of the imagery the brand rules out (see `design-system/icons-and-imagery/`).

## Shape of a short video

1. **The opening seconds:** the outcome on screen, from facts.md ("Every call answered.").
2. **Show it:** the agent answering, the lead called back, the booking made, the hand-over to a person.
3. **What we can say about it,** from facts.md.
4. **End card:** the logo, talkcaptain.com and **Book a free call**. Templates are in `design-system/templates/`.

## Words on screen

- **Short enough to read twice** while the picture moves. One line where possible, two at most.
- **Sentence case.** A single phrase takes no full stop; a headline statement may keep one.
- **The same facts rules** as everything else: no number, client or claim that facts.md doesn't hold.
- **Never cover the captions** or the product moment you're showing.

## Voice-over

- **Written to be heard:** short sentences, contractions, numbers as people say them.
- **Who speaks:** a person, or one of our AI agents. A synthetic voice is labelled AI, either on screen or in the description.
- **No vendor names,** no model names, no "powered by".

## Sample calls in a video

- **The disclosure from facts.md, section 8, word for word,** on screen for as long as the call plays, with its badge ("Real AI call" or "Example call"). Put it in the description too.
- **Never "a customer call",** and never name the personas. Speaker labels say "Agent" and "Caller".

## Captions

- **On every video:** burned in for social clips, as a caption file for the website and video platforms.
- **True to the audio,** in British English and sentence case, two lines at most.
- **Speaker labels** where there are two voices.

## Titles and descriptions

- **Title:** what the video shows, in sentence case. No teasers.
- **Description:** the first line says what it is; then any disclosure; then the link to the matching page.

## Template

```
Title: [What it shows]
Length: [seconds] · Plays: [where] · Sound: [on / muted by default]

| Time | Picture                         | Words (VO = voice-over, OS = on screen) |
|------|---------------------------------|-----------------------------------------|
| 0:00 | [The outcome, shown]            | OS: [line from facts.md]                |
| 0:03 | [The product working]           | VO: [what happens]                      |
| ...  | [Sample call, captions on]      | OS: [its disclosure, word for word]     |
| end  | End card                        | OS: Book a free call · talkcaptain.com  |

Description: [What it is.] [Disclosure, if a sample call plays.] [Link.]
```

## Before handing over

- `node writing/lint.mjs <script file> --public` shows no errors.
- [review.md](../review.md) passes, and a person approves the final cut.
