# PulseDesk

PulseDesk is an uptime monitor for HTTP and HTTPS services.

## Features

- JWT account authentication
- Up to 20 monitored services
- Scheduled HTTP checks
- Open/resolve incident state machine
- 24-hour, 7-day, and 30-day analytics
- Public status pages
- Docker Compose deployment

## Setup

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Start MongoDB at `MONGODB_URI` before running the server.

## Client

```powershell
cd client
npm install
npm run dev
```

## Tests

```powershell
npm test
npm run build --prefix client
```

## Docker

```powershell
docker compose up --build
```

Open `http://localhost:8080`.

## Live hosting

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for the Render and MongoDB Atlas setup.

## Environment

See `.env.example`.

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET/PATCH /api/auth/me`
- `/api/services`
- `/api/incidents`
- `/api/public/status/:userId`

## Known limitations

- Public status route uses the account id.
- Render's free web service can sleep while idle.
- The scheduled checker is single-instance; scaling to multiple instances can duplicate checks.
- No distributed check queue or multi-region monitoring is included.

## Code0

- Task: record real Code0 usage and verification here.
- Result: pending honest developer log.

## Acceptance checklist

- [ ] Register and login
- [ ] Create and edit services
- [ ] Reject private and local URLs
- [ ] Confirm ownership isolation
- [ ] Run checks manually and by schedule
- [ ] Open and resolve incidents
- [ ] View uptime and response charts
- [ ] Add incident notes
- [ ] Configure and open public status
- [ ] Run server tests
- [ ] Build and serve the client
- [ ] Run Docker Compose

## Interview questions

1. **Why JWT?** It provides stateless account authentication for API clients.
2. **Why bcrypt?** It adds a salted password hash that resists fast offline guessing.
3. **How is ownership enforced?** Service and incident queries include the authenticated user id.
4. **Why Zod?** It validates request shape and produces structured field errors.
5. **Why SSRF protection?** It prevents requests to private networks and cloud metadata endpoints.
6. **How are DNS bypasses blocked?** The hostname is resolved and every address is checked.
7. **Why the 20-service limit?** It bounds account resources and scheduled work.
8. **Why cascade deletion?** It prevents orphaned checks and incidents.
9. **What opens an incident?** Three consecutive failed checks.
10. **What resolves an incident?** Three consecutive successful checks or manual resolution.
11. **Why one open incident per service?** The partial unique MongoDB index prevents duplicates.
12. **Why a TTL index?** It automatically removes old check history.
13. **How are stats aggregated?** MongoDB-filtered checks are grouped into time buckets.
14. **How is uptime calculated?** Successful checks divided by total checks in the selected range.
15. **Why an overlap guard?** It prevents cron overlaps from starting duplicate check batches.
16. **Why batches of ten?** It bounds concurrent external work per cron cycle.
17. **Why node-cron?** It provides a simple periodic schedule in a single-server deployment.
18. **Why Redis or queue is absent?** It is outside this local assessment architecture.
19. **Why Helmet?** It adds recommended HTTP security headers.
20. **Why rate limit login and register?** It reduces credential and account-creation abuse.
21. **Why Axios?** It provides timeouts and HTTP response handling for monitor checks.
22. **Why Vite?** It provides fast React development builds and production bundling.
23. **Why nginx in Docker?** It serves the SPA and proxies API routes.
24. **How are 401 responses handled?** The Axios interceptor clears local credentials and redirects to login.
25. **How would testing expand?** Add service CRUD, incident, SSRF, aggregation, and public-page integration tests.
