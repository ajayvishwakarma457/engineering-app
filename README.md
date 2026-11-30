# engineering-app

A local-first personal engineering learning workspace built with React, TypeScript, and Vite.

## Run locally

Requirements: Node.js 18+.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Storage and backups

Notes are saved in the current browser on the current device using browser storage. They do not sync between devices and may be lost if browser storage is cleared. Use Export regularly to download a JSON backup. Import validates the JSON first and asks for confirmation before replacing current data.

## Current limitations

This first version has no account, server sync, or collaboration. The storage adapter is isolated in `src/main.tsx` and can be moved to a small API/MongoDB repository later.
