# Object Swap — wardrobe on one performer

**Mode:** Object Swap
**Source clip:** 5–20 s, performer's full body visible, motion that shows fabric (walk, turn, gesture)
**References to attach (in order):**
1. Outfit full-body reference on a neutral background (banana-pro-director mode 1 output works)
2. Outfit detail: texture, closure, hem
3. Shoes, if they matter

**Prompt**

```
Change the outfit worn by the [performer as they appear, e.g. "man in the grey hoodie"] to the
provided reference outfit, a [generic description, e.g. "charcoal wool overcoat over a black
turtleneck and straight black trousers"], keeping the performer's face, hair, body movement,
the camera move and the entire background unchanged. Fabric moves with the body.
```

**Notes**

- Keep the silhouette class similar (loose → loose, fitted → fitted) on the first pass. Big
  silhouette jumps are a second-pass problem
- If hair or face drifts, add `identity, hair and skin tone stay exactly as in the source`
