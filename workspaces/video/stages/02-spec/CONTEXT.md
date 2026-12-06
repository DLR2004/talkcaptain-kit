# Stage 02: Spec

Turn the script into a build plan: scenes, timing, compositions and sizes.

## Inputs

| Source | File/Location | Section/Scope | Why |
|---|---|---|---|
| Previous stage | `../01-script/output/` | Full | What to show |
| Video system | `video/README.md` | Full file | The compositions and sizes |
| Motion | `video/motion-for-video.md` | Full file | Timing, easing, safe areas |

## Process

1. Match each scene to a composition in `video/compositions/`.
2. Set each scene's duration, holds and transitions, following `video/motion-for-video.md`.
3. Pick the sizes: 16:9, 9:16, 1:1.
4. List the brand files each scene uses (logo, Captain clips, expressions), all from `design-system/`.

## Audit

| Check | Pass condition |
|---|---|
| Compositions | Every scene maps to an existing composition or a clearly specified new one |
| Brand files | Only existing logo and Captain files; nothing redrawn |

## Outputs

| Artifact | Location | Format |
|---|---|---|
| Spec | `output/[slug]-spec.md` | Scenes table: time, composition, params, files |
