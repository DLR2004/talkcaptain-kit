# Demo

From a request to a clickable product demo or prototype: agent studio screens, call records, a live test call or the website chat, built from the product UI kit and honest about what is sample data.

## Stages

| Stage | Does | Reads | Writes |
|---|---|---|---|
| `stages/01-brief/` | Pins down who sees it, the story it tells and the honesty plan | The request | `output/[slug]-brief.md` |
| `stages/02-screens/` | Plans each screen and its sample data | The brief, the kit | `output/[slug]-screens.md` |
| `stages/03-build/` | Builds the screens from the kit | The screen plan, the kit | `output/[slug]/` |
| `stages/04-check/` | Checks widths, keyboard and honesty | The build | `output/[slug]-check.md` |

## What to load

| Stage | Load | Don't load |
|---|---|---|
| 01 brief | `product-ui-kit/README.md`, `design-system/brand/facts.md` | `video/`, `writing/channels/` |
| 02 screens | The brief, `product-ui-kit/README.md`, `product-ui-kit/samples/` | `documentation/` |
| 03 build | The screen plan, `product-ui-kit/kit/`, `design-system/tokens/` | `writing/` beyond product copy |
| 04 check | The build, `product-ui-kit/README.md` | The brief's background |

## Short jobs

A single screen for a slide or an article can be a sample from `product-ui-kit/samples/` with the words changed.
