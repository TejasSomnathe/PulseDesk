# Live deployment: Render and MongoDB Atlas

PulseDesk is configured as one Render web service. It serves the React app and API
from the same origin; the Atlas connection string and generated JWT secret stay in
Render's environment settings.

## 1. Create the Atlas database

1. Create an Atlas project and cluster.
2. Create a database user with a strong password. This is separate from your Atlas login.
3. Add Render's outbound IP addresses to the Atlas project's Network Access list.
   Find the addresses in the Render service settings. Avoid opening Atlas to all IPs
   unless you deliberately accept that exposure.
4. Copy the Atlas application's connection string. Replace the password placeholder
   and add the `pulsedesk` database name, for example:

   `mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/pulsedesk?retryWrites=true&w=majority`

   URL-encode special characters in the database user's password.

## 2. Push the project to GitHub

Render deploys this Blueprint from a connected Git repository. Push the project,
including `render.yaml` and `Dockerfile.render`. Do not commit `.env` or database
credentials.

## 3. Create the Render service

1. In Render, choose **New → Blueprint** and connect the repository.
2. Render reads `render.yaml`. Set `MONGODB_URI` to the Atlas connection string when
   prompted. Render generates `JWT_SECRET` automatically.
3. Start the deploy and wait for `/api/health` to pass.
4. Open the Render service URL. Register a new PulseDesk account on the live site.

## Local data

The local development database is separate from Atlas. It is not copied automatically.
If you need to migrate local users or services, export/import them with MongoDB Database
Tools before switching users to the live URL. Never put a database password in Git or
paste it into chat.

## Notes

- Render's free web service can sleep while idle, so the first request may be slower.
- Set Atlas network access to the Render service's outbound IP addresses.
- The live service requires both `MONGODB_URI` and `JWT_SECRET`; it will fail fast if
  either is missing.
