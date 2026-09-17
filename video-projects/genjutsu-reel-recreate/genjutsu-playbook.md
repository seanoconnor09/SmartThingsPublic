# Higgsfield Genjutsu playbook

## What it is

A video-to-video model. You give it a real clip and it keeps the **motion, camera, lighting
behaviour, grain, lens character and cut points**, then rebuilds the content you tell it to
change. It is not text-to-video: the source clip is the skeleton and everything hangs on it.

## The two modes

| Mode | Keeps | Changes | Use when |
| --- | --- | --- | --- |
| **Motion Transfer** | The motion and camera path | Everything else: subject, wardrobe, location, props | You want a whole new scene that moves exactly like the source (recast a dance, a walk-and-talk, a product reveal) |
| **Object Swap** | Everything in the shot | One targeted element: an outfit, a prop, a product, a background, one character | The shot is already right and you only want one thing different |

Rule of thumb: if you'd describe the change with "replace X", it's Object Swap. If you'd
describe it with "same move, different world", it's Motion Transfer.

## Hard limits (as of Sept 2026)

- Source video: **3–30 seconds**, one clip per generation
- Reference photos: **up to 30** per generation
- A long prompt is usually not needed. References or a preset carry most of the weight; add a
  short sentence when you need to steer

## What makes source footage work

- Clear, readable motion. One subject doing one thing beats a crowd
- Camera moves are your friend (handheld push-in, orbit, whip pan). That's the realism you keep
- Even, motivated lighting. The model keeps the light behaviour, so weird light stays weird
- The thing you're swapping should be fully visible and not occluded for most of the clip
- Shoot vertical 9:16 for reels so you are not cropping after
- 8–15 s is the sweet spot: long enough for a hook + reveal, short enough to iterate cheaply

## Reference photos

- Product swaps: 3–6 clean angles of the product on neutral background, plus 1–2 in-context
- Character recast: a locked face reference (see banana-pro-director face lock) plus a full-body
  outfit reference. Same lighting direction as the source clip if you can
- Location swaps: 2–4 wide plates of the new place at roughly the same time of day as the source

## Prompt grammar

Keep it to one or two sentences. Structure:

```
[ACTION VERB] the [target as it appears in the source] with [the reference / description],
keeping [everything you want untouched: motion, camera, other elements, lighting] intact.
```

Reference example that ships in Higgsfield's own material (product swap):

```
Replace the smartwatch on the defender's wrist with the provided reference image of the
'Quantum Chronos X', keeping all other elements of the scene and the character's movement intact.
```

Motion Transfer shape:

```
Same motion and camera as the source. The subject is now [visual description], in
[location description], wearing [wardrobe]. Lighting [describe]. Keep the timing of every beat.
```

## House rules (carry over from the Seedance and Banana Pro skills)

1. No real brand names in the prompt. "Matte black over-ear headphones", not the brand
2. No tool or platform names in the prompt
3. No character names. Describe by hair, wardrobe, identity markers
4. Age-blind. Describe by role, build, clothing
5. Pure visual description. No "like the previous shot", no meta-commentary
6. Diegetic audio only if audio is ever described. Music goes in as a separate track in the UI

## Iteration loop

1. Run once with references only and a one-line prompt
2. Look for the three classic failures: identity drift on the swapped subject, the swap
   bleeding onto neighbouring objects, and lighting mismatch on the new element
3. Fix one thing per re-run. Add a clause naming the untouched element that got disturbed
   ("keeping the background signage and the second performer unchanged")
4. Log every run in `runs.md` so the next prospect's version starts from what worked
