---
"@preprocess/ui": patch
---

Draw the remaining inline glyphs with Hugeicons geometry instead of Lucide's:
the Select and Combobox carets use the icon set's chevron-down, the checkbox,
copy-field and typeset checks draw Tick02 (exported as `checkPath` from
`#lib/icons`), and the Banner status glyphs follow Alert02, AlertCircle,
InformationCircle and CheckmarkCircle02.
