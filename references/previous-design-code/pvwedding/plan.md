# Deployment Plan — Pallavi & Vijay Wedding Invitation

## Scope
Deploy the uploaded Vite/React TypeScript wedding invitation for Pallavi & Vijay, wedding date 10 February 2027, without rebuilding its design or removing features. Preserve the royal visual system, animations, responsive layouts, supplied event assets, English/Marathi switching, RSVP, invitation/PDF/QR flows, AI fallback, `/checkin`, `/admin`, and the no-payments policy.

## Implementation approach
- Use the existing source tree, package manifest, Vite build, Express API, local persistence fallback, and optional integration configuration.
- Run the existing TypeScript/Vite build in a production container and serve the generated `dist` frontend plus Express `/api/*` routes from the same process.
- Keep all private keys server-side; no external credentials are added unless the owner provides them through managed secrets.
- Add only managed-hosting glue: production listener binding, SPA/static serving, a route manifest, Dockerfile, and deployment configuration.
- Leave optional WhatsApp, Supabase, Gemini, Resend, Maps, Cloudinary, and monitoring integrations unconfigured so the project's documented fallbacks remain active.

## Project structure
- `src/`: existing React application, components, sections, pages, hooks, data, i18n, and styles.
- `public/`: favicon, OG image, music/photo placeholders, and managed route manifest.
- `server/`: existing Express API, validation, auth, local store, optional services, and routes.
- `supabase/`: supplied optional migration, not activated without owner credentials.
- `Dockerfile`: production install/build/start contract for the managed container.

## Build and publication
- Install with the committed npm lockfile, run `npm run build`, and start `npm run start:server`.
- Configure the managed project for container deployment with `/api/health` as its unauthenticated health endpoint.
- Publish after a successful local typecheck/build and Preview smoke test; verify root, `/invite/GUEST-1024`, `/checkin`, `/admin`, `/api/health`, and mobile rendering.
