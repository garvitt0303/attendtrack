# Project memory

## Product intent & audience

- Study/subject tracking app built with Vite + React; users manage a list of subjects and track attendance per subject.
- Primary flow: subjects list (home) → add subject via a form/modal.
- Attendance target is user-configurable (default 75%) because minimum required attendance varies by university/college; target is a percentage input (1–100) with a persisted setting.

## Brand personality & voice

- Clean, friendly productivity-app tone; UI copy is short and action-oriented ("Add Subject", "No subjects added yet").
- Target-related copy is target-aware and encouraging/warning-toned (e.g., "You'll drop below 65% attendance!").

## Visual design & UX direction

- Tailwind CSS styling; lucide-react icons (plus icon used for add-subject affordances).
- Home screen has an empty state ("No subjects added yet") card with a large plus icon; bottom bar holds the primary "Add Subject" action.
- Pattern: empty-state cards should be fully tappable with subtle hover/press feedback — not decorative.
- Target editor pattern: a tappable "Target: 75%" chip on the overview card opens a quick inline editor (percentage input + confirm checkmark), used instead of a separate settings page for this single setting.
- Subject-card health uses green/amber/red thresholds computed relative to the target.

## Decisions, constraints & rationale

- Attendance target (default 75%) was hardcoded; replaced with a single stored setting threaded through all consumers: stats calculations, overview card, sticky top bar, subject-card color thresholds, and What If calculator warnings/success messages — so no component computes against a stale value.
- Kept the UI stack minimal (Tailwind + lucide-react + React hooks); no extra packages.
- Empty-state card made fully clickable after the original plus icon was non-functional; bottom-bar button unchanged.
- Build is verified (passes) after each change.

## Open questions & assumptions

- Assumes the add-subject form opens as a form/modal from any entry point; exact layout not yet pinned down.
- Assumes target should persist locally on device; no multi-profile/university preset system exists yet (user enters the percentage manually).
- Whether other empty states share the non-interactive-card issue is unverified.
- Whether a settings page will eventually consolidate the target editor (vs. the inline chip) is undecided.