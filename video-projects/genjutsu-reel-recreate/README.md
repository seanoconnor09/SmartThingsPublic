# Genjutsu reel recreate — project brief

Source inspiration: https://www.instagram.com/reel/DdHRVOrtkuC/
Likely tool: Higgsfield **Genjutsu** (video-to-video: keeps the camera, motion and timing of a
real clip, rebuilds what's in front of the lens).

## Status

- [ ] Reel broken down shot by shot (see `reel-breakdown.md` — needs eyes on the reel)
- [ ] Mode picked: Motion Transfer vs Object Swap
- [ ] Source clip chosen / shot (3–30 s, one clip per generation)
- [ ] Reference photos gathered (up to 30 per generation)
- [ ] Prompt written from the matching template in `prompts/`
- [ ] First generation reviewed, notes in `runs.md`
- [ ] Final cut + caption

## Why this format works (and why it fits TexasAiGuy)

Genjutsu's whole trick is that the *camera work is real*. Handheld shake, rack focus, whip pans,
cut points, lens grain all come from actual footage, so the output dodges the "AI look" that
text-to-video still has. For spec ads that means: shoot a 10–15 s clip on a phone with good
motion, then recast it with the prospect's truck, product, storefront, or owner. One good source
clip becomes a template you can re-skin for every prospect in the tracker.

## Folder map

| File | What it's for |
| --- | --- |
| `genjutsu-playbook.md` | How the tool works, limits, prompt grammar, do/don't list |
| `reel-breakdown.md` | Worksheet to describe the inspiration reel so prompts can be written to match it |
| `prompts/object-swap-product.md` | Swap one product/prop, keep everything else |
| `prompts/object-swap-wardrobe.md` | Swap outfit on one performer |
| `prompts/object-swap-location.md` | Swap the background/location, keep the subject |
| `prompts/motion-transfer-recast.md` | Rebuild the whole scene around the source motion |
| `prompts/texasaiguy-spec-ad.md` | Trending-clip → local-business spec ad recipe |
| `runs.md` | Log of generations: mode, refs, prompt, what worked |
