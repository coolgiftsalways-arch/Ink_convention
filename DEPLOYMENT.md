# Deployment

One Node process (`backend/server.js`) serves everything on one domain:

| URL | Served by |
| --- | --- |
| `/api/*` | Express API |
| `/uploads/*` | Uploaded files (`backend/uploads`) |
| everything else | React build (`frontend/dist`) |

Requires Node.js 22.12 or newer.

## Hosting settings

| Setting | Value |
| --- | --- |
| Root directory | repository root |
| Build command | `npm run build` |
| Start command | `npm start` |
| Entry file (if asked) | `backend/server.js` |

`npm run build` installs the backend and frontend packages and builds React.

## Environment variables

- Backend: see `backend/.env.example`.
- Frontend: see `frontend/.env.example`. These are read during the **build**, so
  set them first and rebuild after changing them.
- `VITE_API_URL` must be unset, otherwise the site calls that address instead.

## Moving from the two-domain setup

1. Copy the existing `uploads` folder from the old API server to
   `backend/uploads`. The database only stores file paths.
2. Make sure the host keeps `backend/uploads` between deploys (persistent disk).
3. Point the domain at the Node app, not at a static folder.
4. Keep `api.inkconvention.com` running until webhooks and other services that
   use it have been moved to the new domain.

## Check it

- `https://your-domain/api/health` should show `"database": "connected"`.
- Open `/artists` directly and refresh: the page should load, not a 404.

## Local development

Run each in its own terminal:

    npm --prefix backend run dev
    npm --prefix frontend run dev
