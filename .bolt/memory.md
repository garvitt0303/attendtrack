# Project memory

## Product intent & audience

- Study/subject attendance-tracking app (Vite + React): subjects list (home) → add subject; track attendance per subject.
- Attendance target is user-configurable (default 75%), stored as a single persisted setting (1–100 percentage).
- Now includes a dedicated Settings screen; audience is college students tracking minimum-attendance requirements.

## Brand personality & voice

- Clean, friendly productivity tone; short action-oriented copy ("Add Subject", "No subjects added yet").
- Target-related copy is encouraging/warning-toned (e.g., "You'll drop below 65% attendance!").
- Destructive actions use cautionary copy (confirm pop-up warns action can't be undone, nudges export first).

## Visual design & UX direction

- Tailwind CSS + lucide-react icons; React hooks; purple-indigo accent color currently.
- Home header top-right now has a gear icon opening the Settings screen; the dark/light mode toggle was moved out of the header into Settings as a proper on/off switch.
- Settings screen sections: Dark Mode toggle, Attendance Target (same setting as home Target chip), Export Attendance (CSV with item count), Clear All Data (confirmation dialog), About (name + version).
- Established patterns: tappable empty-state cards with subtle hover/press feedback; inline "Target: X%" chip editor on overview card; subject-card health colors (green/amber/red) computed relative to target.

## Decisions, constraints & rationale

- Header gear replaced the dark/light toggle to declutter the top bar; mode control lives in Settings.
- Target setting is threaded through all consumers (stats, overview card, sticky top bar, card thresholds, What If messages) so nothing computes against a stale value.
- Attendance target appears in two places (home chip + Settings) — both edit the same stored setting.
- Clear All Data required a small addition to the data hook for full reset.
- UI stack kept minimal (Tailwind + lucide-react + hooks); no extra packages unless requested.
- Build verified after each change.

## Open questions & assumptions

- Which proposed future Settings sections to build (user hasn't picked yet): target presets, week start day, backup/restore, reminders, low-attendance alerts, semester dates, grades/CGPA, timetable, per-subject targets, custom accent color.
- Settings page may eventually consolidate the inline Target chip editor — undecided.
- Assumes settings/data persist locally on device; no multi-profile or university preset system.
- Add-subject form/modal layout not fully pinned down; other empty states unverified for the clickability fix.