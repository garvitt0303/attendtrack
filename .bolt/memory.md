# Project memory

## Product intent & audience

- Study/subject tracking app built with Vite + React; users manage a list of subjects.
- Primary flow: subjects list (home) → add subject via a form/modal.

## Brand personality & voice

- Clean, friendly productivity-app tone; UI copy is short and action-oriented ("Add Subject", "No subjects added yet").

## Visual design & UX direction

- Tailwind CSS styling; lucide-react icons (plus icon used for add-subject affordances).
- Home screen has an empty state ("No subjects added yet") card with a large plus icon.
- Bottom bar contains the primary "Add Subject" action button.
- Pattern: empty-state cards should be fully tappable with subtle hover/press feedback to signal interactivity — not just decorative illustrations.

## Decisions, constraints & rationale

- The empty-state plus icon was decorative and non-functional; fixed by making the entire empty-state card a clickable button that opens the add-subject form, while keeping the bottom-bar button working as before.
- UI stack is intentionally minimal (Tailwind + lucide-react + React hooks); no extra UI/icon packages unless necessary.
- Build is verified (passes) after each fix.

## Open questions & assumptions

- Assumes the add-subject form opens as a form/modal from any entry point; exact layout of that form not yet pinned down in memory.
- Whether other empty states elsewhere in the app share the same non-interactive-card issue is unverified.