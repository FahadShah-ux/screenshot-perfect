# Teacher Workspace implementation notes

[2026-12-06 06:28] Started — the three required project notes were created before app code; implementation has not started yet.

## Files

| File | Status | Purpose / run instructions |
| --- | --- | --- |
| `Plan.md` | In progress | Task checklist and completion status. |
| `Implementation.md` | In progress | File-by-file build notes; run the app with the project’s existing `bun run dev` command. |
| `Decision.md` | In progress | Design and technical decisions with alternatives and rationale. |
| `AGENTS.md` | Pending | Add the chosen source-organization rule without changing Lovable-managed guidance. |
| `src/styles.css` | Pending | Semantic colors, type, motion and shared scene styling. |
| `src/routes/index.tsx` | Pending | Landing page assembly and unique page metadata. |
| `src/components/landing/*` | Pending | Focused page scenes and interactive UI. |

## Verification

[2026-12-06 06:28] Pending — desktop, 390px mobile, reduced-motion, automated routing tests, and preview diagnostics.

[2026-12-08 14:42] Implementation update — landing-page source is now in place; verification remains open.

| File | Status | Purpose / run instructions |
| --- | --- | --- |
| `src/routes/index.tsx` | Built | Navigation, hero, page metadata, estimator/FAQ/final scenes, and motion preference state. |
| `src/routes/__root.tsx` | Built | Product-wide fallback metadata and Carlito/Caveat font links. |
| `src/styles.css` | Built | Light-only semantic OKLCH palette, page styling, responsive scenes, focus states, and reduced-motion rules. |
| `src/components/ui/button.tsx` | Built | Added the semantic CTA button variant while retaining blue standard buttons. |
| `src/components/landing/workspace-window.tsx` | Built | Styled workspace, lesson plan, coordinated Doc/Sheet/Slides, workflow, and safe-edit preview. |
| `src/components/landing/product-story.tsx` | Built | Scroll-observed sticky desktop stage and separate inline mobile scenes. |
| `src/components/landing/hours-estimator.tsx` | Built | Editable local estimator form and result display. |
| `src/components/landing/estimator-math.ts` | Built | Pure monthly-hours calculation and editable starting assumptions. |
| `src/test/hours-estimator.test.ts` | Built | Checks estimate conversion and non-negative result behavior. |
| `Plan.md`, `Implementation.md`, `Decision.md` | Built | Requested checklist and ongoing file/decision records. |

[2026-12-08 14:42] Run instructions — use `bun run dev` for the preview and `bun run test` for the project tests.