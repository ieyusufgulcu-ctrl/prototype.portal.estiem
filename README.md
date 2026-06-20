# MyESTIEM Portal Concept Prototype

Clickable concept prototype for a redesigned MyESTIEM portal experience.

The best entry point for review is:

```text
/prototype
```

The prototype uses mock data and is intended as a discussion tool, not a final implementation proposal.

## Run

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000/prototype`.

## Notes

- The page uses a local Next.js route at `/api/estiem/events` to read public event data from `https://api.estiem.org/api`.
- Private/member-specific data is mocked in the UI. The prototype does not call user profile, participant list, or authenticated group endpoints.
- If the public ESTIEM API is unavailable, the UI falls back to local mock events.
- Local reference files under `kaynaklar/` are intentionally not part of the repository.

## Checks

```bash
npm run build
```
