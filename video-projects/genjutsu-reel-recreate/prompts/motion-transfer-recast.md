# Motion Transfer — recast the whole scene

**Mode:** Motion Transfer
**Source clip:** 5–30 s, one clearly readable motion, camera move that has personality
**References to attach (in order):**
1. Locked face reference of the new subject (banana-pro-director mode 0)
2. Full-body outfit reference of the new subject
3. Wide plate of the new location
4. Second angle of the location
5. Any hero prop

**Prompt**

```
Keep the exact motion, timing and camera movement of the source. The subject is now the
provided reference character, [visual description: hair, build, wardrobe], performing the same
action in [location description]. Lighting is [description, e.g. "late-afternoon hard sun from
camera-left with long shadows"]. Every beat lands at the same moment as the original.
```

**Notes**

- Motion Transfer will happily invent the world. Give it more location references than you
  think it needs
- If the source has a cut, describe both sides: `first shot ... , after the cut ...`
- Face fidelity is the thing to check first. If it drifts, re-run with the face reference
  moved to slot 1 and add `face and hair match the first reference exactly`
