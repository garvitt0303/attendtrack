# Project memory

## Product intent & audience

- Study/subject attendance-tracking app (Vite + React): subjects list (home) → add subject; track attendance per subject.
- Attendance target is user-configurable (default 75%), stored as a single persisted setting (1–100 percentage).
- Audience is college students tracking minimum-attendance requirements.
- Timetable has two modes, now on its own dedicated screen: (1) editable weekly planner — subject or custom class, day, start/end time, room/note, entries editable/deletable, organized by day, subject colors beside each class; (2) image/PDF timetable upload with preview/replace/remove.

## Brand personality & voice

- Clean, friendly productivity tone; short action-oriented copy ("Add Subject", "No subjects added yet").
- Target-related copy is encouraging/warning-toned (e.g., "You'll drop below 65% attendance!").
- Destructive actions use cautionary copy (confirm pop-up warns action can't be undone, nudges export first).

## Visual design & UX direction

- Tailwind CSS + lucide-react icons; React hooks; purple-indigo accent color currently.
- Home header top-right gear icon opens Settings; dark/light toggle lives in Settings as an on/off switch, not the header.
- Settings sections: Dark Mode toggle, Attendance Target (same setting as home Target chip), Export Attendance (CSV with item count), Clear All Data (confirmation dialog), About (name + version). Timetable is no longer in Settings.
- Bottom navigation actions: Add Subject → **Timetable** → What If; Timetable opens a dedicated screen with a back button to home. Navigation uses a mobile-friendly two-row layout to keep all actions tappable.
- Established patterns: tappable empty-state cards with subtle hover/press feedback; inline "Target: X%" chip editor on overview card; subject-card health colors (green/amber/red) computed relative to target; subject colors reused as visual keys (e.g., beside timetable entries).

## Decisions, constraints & rationale

- Header gear replaced the dark/light toggle to declutter the top bar; mode control lives in Settings.
- Timetable moved out of Settings into a dedicated screen accessed via a bottom-nav button between Add Subject and What If, to make it a primary feature rather than buried in Settings; planner + upload modes preserved as-is.
- Target setting is threaded through all consumers (stats, overview card, sticky top bar, card thresholds, What If messages) so nothing computes against a stale value; editable from home chip + Settings (same stored setting).
- Timetable planner entries persist locally on device, stored by day; entries can link to existing subjects or be custom classes.
- Clear All Data required a small addition to the data hook for full reset.
- UI stack kept minimal (Tailwind + lucide-react + hooks); no extra packages unless requested.
- Build verified after each change.

## Open questions & assumptions

- Remaining proposed future Settings sections (user hasn't picked): target presets, week start day, backup/restore, reminders, low-attendance alerts, semester dates, grades/CGPA, per-subject targets, custom accent color.
- Settings page may eventually consolidate the inline Target chip editor — undecided.
- Whether timetable entries should feed into attendance stats or What If calculations — not addressed yet.
- Assumes settings/data persist locally on device; no multi-profile or university preset system.
- Add-subject form/modal layout not fully pinned down; other empty states unverified for the clickability fix.