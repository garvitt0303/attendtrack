# Project memory

## Product intent & audience

- AttendTrack: study/subject attendance-tracking app (Vite + React); subjects list (home) → add subject; track attendance per subject.
- Attendance target is user-configurable (default 75%), stored as a single persisted setting (1–100 percentage).
- Audience is college students tracking minimum-attendance requirements.
- Timetable is a dedicated screen with two modes: (1) editable weekly planner — subject or custom class, day, start/end time, room/note, organized by day, subject colors beside each class; (2) image/PDF timetable upload with preview/replace/remove.
- Bottom-nav actions: Add Subject, Timetable, What If?, History.
- Mobile delivery: Expo WebView shell in `mobile/` loads the published web app full-screen (web version untouched); shell auto-picks up web updates without rebuild but requires internet.

## Brand personality & voice

- Clean, friendly productivity tone; short action-oriented copy ("Add Subject", "No subjects added yet").
- Target-related copy is encouraging/warning-toned (e.g., "You'll drop below 65% attendance!").
- Destructive actions use cautionary copy (confirm pop-up warns action can't be undone, nudges export first).

## Visual design & UX direction

- Tailwind CSS + lucide-react icons; React hooks; indigo/purple accent.
- Bottom nav: single compact row, four equal buttons, tighter spacing to minimize occlusion; iOS safe-area padding; reduced bottom padding on main content. User rejected a two-row layout (hid too much screen).
- Header top-right gear icon opens Settings; dark/light toggle lives in Settings, not the header.
- Settings sections: Dark Mode toggle, Attendance Target, Export Attendance (CSV), Clear All Data (confirmation dialog), About.
- Patterns: tappable empty-state cards with hover/press feedback; inline "Target: X%" chip editor on overview card; subject-card health colors (green/amber/red) relative to target; subject colors reused as visual keys.
- Mobile shell: indigo loading splash with app name, offline screen with "Try Again", pull-to-refresh, app named AttendTrack with icon and theme colors, tablet support.

## Decisions, constraints & rationale

- Footer consolidated to one row per user feedback; gear icon replaced header dark/light toggle to declutter header.
- Timetable promoted to dedicated bottom-nav screen as a primary feature.
- Target setting threaded through all consumers (stats, overview, sticky bar, thresholds, What If messages) to avoid stale values; editable from home chip + Settings (same stored setting).
- Timetable planner entries persist locally, stored by day; can link to subjects or be custom classes.
- Clear All Data required a small addition to the data hook for full reset.
- UI stack minimal (Tailwind + lucide-react + hooks); no extra packages unless requested.
- APK building happens via Expo EAS outside Bolt; user steps: download project zip, `npm install` in `mobile/`, `npm install -g eas-cli`, `eas login`, `eas build -p android --profile preview` (EAS config in `mobile/`).
- Shell app typechecks cleanly; WebView shell needed a version-pinned dependency to match React Native requirements.
- **Workspace instability:** the `mobile/` folder has been pruned from the Bolt environment twice; rebuilt fully each time (shell screen, app identity config, EAS build profile) and re-verified via typecheck. Advised user to download and keep a project zip as backup. Web app unaffected by the deletions.

## Open questions & assumptions

- Future Settings candidates (user hasn't picked): target presets, week start day, backup/restore, reminders, low-attendance alerts, semester dates, grades/CGPA, per-subject targets, custom accent color.
- Settings may eventually consolidate the inline Target chip editor — undecided.
- Whether timetable entries should feed attendance stats or What If — not addressed.
- Assumes settings/data persist locally on device; no multi-profile or university presets.
- Fully offline native version would require rebuilding mobile-first — offered, not requested.
- User hasn't yet run the EAS build or confirmed the published web URL / APK flow works end-to-end.
- Risk that `mobile/` may be pruned again; mitigation is the user's local zip copy — not yet confirmed done.