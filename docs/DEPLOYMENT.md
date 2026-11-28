# Building the terminal

Install the locked dependencies with `npm ci`. Run `npm test`, `npm run check:chinese` and `npm run typecheck` before building.

Use `npm run build` for a public preview. It provides a link to the hosted terminal when a client profile is absent. For a live build, set `AITRA_CLIENT_PROFILE` to the absolute path of the operator's JSON client profile, keep the pinned `wallet-client.js` beside it, and run `npm run build -- --live`. The build validates the profile and the wallet client before producing the live distribution.

The profile maps browser-facing data routes, response fields, explorer links, network identifiers and wallet adapters. It is maintained outside Git. Values included in a browser build are visible to its users. Keep API secrets, credentials and server-only settings in the backend.

Serve `dist/v2` at `/v2/` with the existing product backend. The chart attribution and license are included in the output.
