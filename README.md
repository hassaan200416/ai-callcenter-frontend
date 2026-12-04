# AI Call Center Frontend

React and TypeScript interface for reviewing call-center recordings. The app has dedicated upload, dashboard, and call-detail pages. The detail view displays transcripts, scores, and compliance alerts returned by the API.

## Run locally

```sh
npm ci
npm run dev
```

Use `npm run lint` for linting and `npm run build` to generate the static bundle in `dist/`.

The API client sends requests to the same-origin `/api` path. Upload and call review require a compatible backend serving the routes used by [the service layer](src/services). When deploying, route `/api` requests to that backend and configure SPA fallback for browser routes.

## Layout

- [Pages](src/pages) defines the dashboard, upload, and call-detail views.
- [Call components](src/components/call) render transcripts, scoring, and alerts.
- [Services](src/services) contains the HTTP client and call/upload requests.

[Related call-review prototype](https://github.com/hassaan200416/Forntend-ai)
