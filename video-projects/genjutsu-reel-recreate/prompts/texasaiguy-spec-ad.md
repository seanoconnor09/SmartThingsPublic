# Trending clip → local-business spec ad (TexasAiGuy recipe)

The reusable move: one well-shot source clip becomes a template that gets re-skinned per
prospect. Shoot it once, swap it forever.

## Source clip to shoot (once)

- Vertical 9:16, 12–15 s, phone is fine
- Beat 1 (0–3 s): handheld push-in on a person (Sean or a stand-in) walking up to a vehicle /
  storefront / product
- Beat 2 (3–9 s): the person turns, gestures at the thing, delivers a line or a look to camera
- Beat 3 (9–15 s): whip pan or orbit ending on the hero object filling frame
- Light: outdoors, overcast or open shade. Neutral light swaps cleanest
- Keep the hero object (truck, door, sign, product) unoccluded for beats 2 and 3

## Per-prospect swap (Object Swap, 1–3 generations)

Pull from the tracker row: owner name (for the caption, never the prompt), business type,
the story thread, and any photos on their Google or Facebook listing.

**References**
1. Their work truck / storefront / hero product, best available photo
2. Second angle of the same
3. Their sign, tight

**Prompt**

```
Replace the [white pickup truck] with the provided reference vehicle, a [generic description
from their photo, e.g. "white service van with a blue side wrap and ladder rack"], and replace
the [wall signage] with the provided reference sign, keeping the person, their movement, the
camera move and the lighting unchanged.
```

If the owner appears in reviews and has a usable photo, run a second Motion Transfer pass with
the owner as the subject using `motion-transfer-recast.md`. Ask before using a real person's
likeness in something you send them cold. Safer default: keep Sean or a stand-in as the
on-camera person and swap only the business's stuff.

## Caption pattern

Hook on their story thread from the prospector output, one line, then the soft CTA.
The prompt never contains the business name. The caption does.
