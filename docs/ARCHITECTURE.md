# Architecture

## Request lifecycle

Route -> Zod validation -> auth middleware -> controller -> service -> Mongoose model.
All failures pass through the central error handler.

## Incident state machine

1. A failed check increments `consecutiveFailures`.
2. Three failures open one incident for the service.
3. A successful check increments `consecutiveSuccesses`.
4. Three successes resolve the open incident automatically.
5. Users may also resolve incidents manually.

## Manual test checklist

- Register and log in.
- Create a private URL and confirm SSRF rejection.
- Create a public service and run a check.
- Pause and resume the service.
- Verify an open incident after three failures.
- Verify resolution after three successes.
- Edit status page settings and open the public URL.
- Delete the service and confirm history is removed.
