// TalkCaptain web kit: generated from the website (site/components/ui/character/space.ts at b709f85) by brand/system/source/webkit.mjs.
// Don't edit this copy. Ask for changes (brand/system/ANIMATIONS.md), then copy the kit again.
/*
 * The box every character layer shares, in the brand's 1000-unit character space, and the
 * resting face for the first paint. Tiny on purpose: <Character> imports only this up front.
 */

/** x, y, width, height: room above the head for the cap to tip and pop. */
export const VIEWBOX = [40, -60, 920, 1060] as const;
/** Pivot points: the body rocks on its base, the cap on its crown. */
export const BODY_PIVOT = [500, 880] as const;
export const CAP_PIVOT = [500, 330] as const;

/** The resting face (eyes open, smiling): the rig's own paths, pinned by a unit test. */
export const REST = {
  eyeL: "M400 566C400 510 450 510 450 566C450 622 400 622 400 566Z",
  eyeR: "M550 566C550 510 600 510 600 566C600 622 550 622 550 566Z",
  mouth: "M438 668C462.8 686 537.2 686 562 668C537.2 686 462.8 686 438 668Z",
};
