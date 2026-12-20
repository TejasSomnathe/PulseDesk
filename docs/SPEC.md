# PulseDesk specification

PulseDesk is a MERN-style uptime monitor with Express and MongoDB. It provides account
authentication, up to 20 monitored services, SSRF-safe URL validation, scheduled checks,
incident thresholds, private analytics, public status pages, Docker deployment, and CI.

The implementation follows the 11-phase setup: server foundation, models/auth, service CRUD,
checker engine, analytics/incidents/public API, server tests, client foundation, dashboard,
incidents/settings/public UI, Docker/CI, and documentation/final review.
