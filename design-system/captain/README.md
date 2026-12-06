# The Captain

The face of TalkCaptain: the agent people talk to, with a face they want to talk to. He's what the C in the logo becomes when it talks. On talkcaptain.com he goes by Jack (see [the cast](../brand/brand-guidelines.md#the-cast)).

The drawing is locked. Use these files, or the live Captain in the [web kit](../web-kit/README.md). Never draw another.

## What makes him him

- **A glossy coral pebble body,** the same coral as the C's first bar (`#F04E23`, with a highlight `#FF9A7C` and a shade `#A52C0B`).
- **The white cap** with rounded corners (crown `#F4F1EC`, band `#1A1C21`). It's the brand's only nautical touch.
- **Plain black eyes** that change shape. No white highlight dots.
- **One small black mouth.** No teeth, no tongue.

**His habits:** he tips his cap to say hello. When idle he sways gently from side to side. He gives a confident smirk and a wink when he's got it handled. His cap reacts: it pops up when he's surprised or pleased and slides down when he's sorry.

## Files

| File | What | Use |
|---|---|---|
| `captain.svg` | The master, transparent | Web, anywhere that renders SVG |
| `captain-512.png`, `captain-1024.png`, `captain-2048.png` | Square PNGs, transparent | Documents, slides, video, tools that flatten SVGs |
| `expressions/captain-<name>.svg` and `.png` | The 12 expressions; PNGs are 1024 × 1024, transparent | Small sizes, emails, stickers, any moment where a live character is too much |
| `profile-pictures/captain-avatar-soft-400.png`, `-800.png`, `-1080.png` | The Captain on coral soft | Social profile pictures (the default on every platform) |
| `profile-pictures/captain-avatar-white-400.png`, `-800.png`, `-1080.png` | The Captain on white | Where a square on white is needed. Social profiles use the coral soft version |

The SVGs use gradients and a soft blur for the gloss. Browsers render them perfectly; if a tool flattens SVGs, use the PNGs. Ready-made profile pictures per platform are in [`../social/`](../social/README.md).

## The 12 expressions

| Expression | File | When |
|---|---|---|
| **smile** | `captain-smile` | The resting face. Default everywhere, idle |
| **hello** | `captain-hello` | Greeting and onboarding: he tips his cap |
| **talking** | `captain-talking` | The agent is speaking |
| **listening** | `captain-listening` | The user is speaking or typing |
| **thinking** | `captain-thinking` | Waiting, loading, working on an answer |
| **got it** | `captain-got-it` | Done: booked, saved, confirmed |
| **sorry** | `captain-sorry` | Errors: "I didn't catch that", couldn't connect |
| **curious** | `captain-curious` | A question back to the user, looking something up |
| **sleepy** | `captain-sleepy` | Paused, inactive, between chats |
| **confident** | `captain-confident` | "Leave it with me": a smirk and a wink |
| **laughing** | `captain-laughing` | Light moments only |
| **surprised** | `captain-surprised` | Something unexpected, a big win |

### App state to expression

| App state | Expression |
|---|---|
| Default, idle | smile |
| Greeting, onboarding, a call connects | hello |
| Agent is speaking | talking |
| User is speaking or typing | listening |
| Waiting, loading, processing | thinking |
| Success: booked, saved, sent | got it |
| Error, "didn't catch that" | sorry |
| A question back to the user | curious |
| Paused, inactive | sleepy |
| Big wins and light moments only | laughing, confident, surprised |

The live Captain plays the same moments as short animations (`hello`, `gotit`, `curious`, `sorry` and more); see the [web kit](../web-kit/README.md#moments).

## Where he appears

- The assistant's avatar and the chat launcher.
- Empty states, onboarding, loading, success and error moments.
- Social profile pictures, posts, stickers, video intros and outros.
- Product tours and docs, as stills or clips from [`../motion/captain/`](../motion/README.md).

## Backgrounds and size

- **Behind him:** white, canvas (`#F6F4EF`) or coral soft (`#FCE3D9`). Never coral. (The dark logo videos show him on ink; that's their design, not a background to reuse.)
- **Smallest:** 40 px on screen, 10 mm in print. Below 40 px, use the [mark](../logo/README.md) instead.
- **The live Captain** needs at least 48 px of width; 64 to 200 px works best.

## Never

- Recolour his body or his cap.
- Add arms, cheeks, teeth, eyebrows, a tongue or highlight dots in his eyes.
- Change, remove or swap the cap, or put it on anyone else.
- Put him on coral, inside a badge, or in front of the logo.
- Show him smaller than 40 px.
- Show him beside the E2 logo animation, or show two live Captains on one screen.
- Redraw him, trace him, or make a new pose by editing the files. New expressions or poses come from the brand system: ask a person on the TalkCaptain team.

## The live Captain

The Captain also exists as a live React component: he talks (lip-synced to the agent's real voice), listens, thinks, idles and reacts, and he's live on talkcaptain.com. Reuse it from [`../web-kit/`](../web-kit/README.md); never build another. Video clips of his nine movements are in [`../motion/captain/`](../motion/README.md).
