# Kryterion Labs — Minimal NestJS API (Vercel-ready, no DB)

This is a tiny NestJS API packaged to run as a **single Vercel Serverless Function**.
It exposes the endpoints your mobile app expects, with **stub data** so you can verify connectivity now.

## Endpoints
- `GET /health` → `{ ok: true }`
- `GET /rounds/current` → stub round with documents
- `GET /commitments/me` → `[]`
- `POST /commitments` → echoes a new commitment with status `SOFT`

## Deploy on Vercel (no CLI needed)
1. Create a **new GitHub repo** and upload these files (you can just upload the ZIP contents on github.com).
2. On **vercel.com**, click **New Project → Import Git Repository**.
3. Set **Root Directory** to the repo root (where `api/` and `src/` live).
4. Framework preset: **Other**.
5. Build settings:
   - Install Command: leave default
   - Build Command: `npm run vercel-build`
   - Output Directory: leave blank
6. Deploy.

Your API will be at `https://<project>.vercel.app/`.
Test `https://<project>.vercel.app/health`.

## Next: Swap stub data for real DB
Once your database is ready (Neon/Supabase), add Prisma and real services, or switch to your full FF Hub backend. For now, this stub is enough to let the mobile app **stop throwing Network Error** and move forward with UI flows.
