---
"@preprocess/ui": minor
---

Tabs gains `variant="contained"`, the connected track for tabs inside page
content: a 2px-padded surface-2 pill (36px default, 28px compact) whose selected
tab sits on surface-4 with a 1px shadow at weight 500. It scrolls on x with an
edge fade instead of wrapping, and `stretch` (`true` or `"mobile"`, below 640px)
shares the full width between 2 to 4 tabs. `variant` defaults to `"plain"`,
today's pill indicator for navigation, so existing callers are unchanged.
`TabsItem` takes `disabled`.
