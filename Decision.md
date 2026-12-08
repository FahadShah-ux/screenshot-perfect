# Teacher Workspace decisions

[2026-12-06 06:28] Scope — implement the supplied landing page as one long, scroll-driven page at `/`; alternatives were adding routes for scenes or building a generic marketing page. The brief specifically requires one continuous product story and defines every scene.

[2026-12-06 06:28] Product behavior — keep the primary action pointed to `#` and make the estimator work locally; alternatives were real sign-in, Google integrations, or persistence. The brief says no external API calls and permits local-only behavior for now.

[2026-12-06 06:28] Product visuals — render the editor, documents, sheet chart, and slides from styled React/CSS; alternatives were stock imagery, external images, or static screenshots. The brief prohibits stock/remote media and requires the workspace to transform through the story.

[2026-12-06 06:28] Motion — keep the hero still on load, use lightweight scroll observation and CSS for one purposeful movement per scene, and provide a working footer toggle that respects reduced-motion preferences; alternatives were continuous animation and a heavy scroll library. The brief forbids first-load animation and heavy motion.

[2026-12-06 06:28] Responsive layout — use a sticky traveling workspace on desktop and separate inline scene cards below 768px; alternative was shrinking the desktop composition. The brief explicitly calls for independent mobile composition.

[2026-12-06 06:28] Visual system — use the specified cloud-white, sky-blue, navy, and CTA-only orange palette with semantic OKLCH tokens; alternatives were adding extra hues or styling colors directly in components. The brief gives a strict 60/30/10 palette and the project requires semantic tokens.

[2026-12-08 14:42] Estimator starting point — use editable defaults of 4 lesson plans/week, 2 marks sheets/month, 4 slide decks/month; typical times 40/55/90 minutes; and a clearly labeled 4-minute tool-time assumption. Alternatives were blank fields or a fixed public savings claim. These are sample inputs only and all remain editable.

[2026-12-08 14:42] Primary-action destination — point every “Try it free” button to the local estimator section instead of a sign-up flow. The brief allows a hash destination and asks for no external service calls; the estimator is the available free sample.

[2026-12-08 14:42] Preview controls — Approve and Reject change only the local sample status, not a real Drive file. A connected account and real file workflow were explicitly outside this landing-page request.

[2026-12-08 14:42] Three-file moment — after the visitor scrolls into the peak scene, reveal the Doc, Sheet, then Slides card in sequence; show all outputs immediately when motion is disabled or not yet started. This follows the requested assembly moment without moving multiple cards at once.