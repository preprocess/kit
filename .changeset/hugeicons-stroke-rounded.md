---
"@preprocess/ui": minor
"@preprocess/config": minor
---

Icons are Hugeicons' free Stroke Rounded set (MIT) instead of Lucide. Every
export of `@preprocess/ui/lib/icons` keeps its name and now draws the closest
Hugeicons glyph at 18px, held at the `--icon-stroke` weight; each glyph is
imported on its own, and `lucide-react` is no longer a dependency. The ESLint
preset also rejects `@hugeicons/*` and `@hugeicons-pro/*` imports outside the
icon module. New exports: `UserPlus`, `RefreshCw`, `Key`, `FlaskConical` and
`CreditCard`.
