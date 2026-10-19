---
trigger: always_on
description: Minimal UI rules for internal apps. Applies to all frontend work and overrides the frontend-design skill when they conflict.
---

## Minimal UI

### Reuse first
- Before creating a component, check `resources/js/components/` (or the project's components folder) and the design tokens (tailwind.config).
- If a component already exists, use it. Do not create a similar new one.
- Do not change existing styles unless asked.

### Content
- Never invent copy. If text is missing, write "[isi]".
- Headings: 4 words max. Descriptions: 1 sentence max, only if necessary.
- No taglines, slogans, intro sentences, or explanatory paragraphs.
- Labels, buttons, and errors must be short and specific. Write UI text in Indonesian (e.g. "Simpan", "NIS wajib diisi").
- Do not add sections, pages, or features that were not requested.

### Design
- This is a work app, not a landing page: no hero, no dramatic effects.
- Dense and functional: prefer tables, forms, and filters.
- Avoid template tells: decorative gradients, identical cards everywhere, emoji as icons, entrance animations on every section.
- These rules override the frontend-design skill when they conflict.

### Workflow
- Change only the files that were requested.
- Ask first if the page structure is unclear.