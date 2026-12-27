# AttendTrack

**Track smarter. Plan better. Stay on target.**

A student-centric attendance management web application designed to simplify class attendance tracking, weekly scheduling, and attendance planning.

[Live Demo](https://university-attendanc-w75w.bolt.host/)

![Status](https://img.shields.io/badge/status-live-brightgreen) ![Development](https://img.shields.io/badge/development-AI--assisted-blueviolet) ![Platform](https://img.shields.io/badge/platform-Web-blue)

## Overview

AttendTrack helps university students monitor their overall and subject-wise attendance, plan future classes, and understand how attending or missing lectures affects their attendance targets. It brings attendance records, timetable management and predictive calculations into a single mobile-friendly interface.

## Features

- **Attendance dashboard:** Overall and subject-wise percentages, attended and total classes, and safe-to-miss calculations.
- **Subject management:** Add subjects with optional descriptions, color labels and existing attendance counts.
- **Attendance marking:** Record present or absent status for individual subjects.
- **Custom attendance target:** Set the minimum attendance percentage required by your institution.
- **What If? simulator:** Estimate future attendance after attending or missing classes, with warnings when projected attendance falls below the target.
- **Weekly timetable:** Create a schedule with subjects, start/end times and optional room notes, or upload an existing timetable.
- **Attendance history:** Review date-wise attendance records with timestamps and status.
- **CSV export:** Export attendance summaries and history for further analysis.
- **Personalization:** Dark mode and data reset controls.

## Screenshots

| Dashboard | Add subject | Settings |
|:---:|:---:|:---:|
| <img src="screenshots/dashboard.webp" width="230" alt="Attendance dashboard"> | <img src="screenshots/add-subject.webp" width="230" alt="Add subject"> | <img src="screenshots/settings.webp" width="230" alt="Settings"> |

| Create timetable | Upload timetable | History |
|:---:|:---:|:---:|
| <img src="screenshots/create-timetable.webp" width="230" alt="Weekly timetable"> | <img src="screenshots/upload-timetable.webp" width="230" alt="Uploaded timetable"> | <img src="screenshots/attendance-history.webp" width="230" alt="Attendance history"> |

| Predict missed classes | Predict attended classes | CSV export preview |
|:---:|:---:|:---:|
| <img src="screenshots/predict-missing.webp" width="230" alt="Missing classes prediction"> | <img src="screenshots/predict-attending.webp" width="230" alt="Attending classes prediction"> | <img src="screenshots/csv-export.webp" width="230" alt="Exported attendance report"> |

## Attendance calculation logic

For A attended classes, T total classes, n future classes and target p expressed as a fraction (for example, 0.75):

| Metric | Formula |
|---|---|
| Current attendance | `(A / T) * 100` |
| After attending n classes | `((A + n) / (T + n)) * 100` |
| After missing n classes | `(A / (T + n)) * 100` |
| Safe classes to miss | `max(0, floor(A / p - T))` |
| Classes required to reach target | `max(0, ceil((p*T - A)/(1-p)))` |

These are standard calculation formulas for positive class totals and targets between 0% and 100% (exclusive). A 100% target and empty records require special handling. Overall attendance does not guarantee compliance with subject-wise attendance requirements.

## Development approach

AttendTrack is a solo project built using Generative AI-assisted development and prompt engineering with Bolt.new. The project demonstrates translating student needs into application features, specifying user interface requirements, iterating on generated implementations and designing attendance planning workflows.

## Getting started

Try the hosted application using the [live demo](https://university-attendanc-w75w.bolt.host/). Add your subjects, enter existing attendance counts, set your attendance target and begin recording classes.

## Future scope

- Class reminders and notifications
- Subject-wise attendance forecasting
- Attendance trend charts and monthly reports
- Cloud synchronization and multi-device access
- Calendar integration
- Timetable recognition from uploaded images

These are proposed enhancements, not claims of currently implemented features.

## Author

**Garvit Mahour** — Solo Developer

B.Tech Computer Engineering | AI-assisted application development
