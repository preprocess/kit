---
"@preprocess/ui": patch
---

The skeleton reveal is shorter: 150 ms (down from 400 ms), an opacity-only
cross-fade (the 2px blur is gone), and the content starts fading on the frame it
mounts through `@starting-style`. `--reveal-blur` is removed.
