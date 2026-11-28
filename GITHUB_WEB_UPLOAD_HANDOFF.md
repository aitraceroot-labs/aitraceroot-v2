# Public release handoff

Use the release directory as the repository root. It contains the terminal source, build scripts, tests, documentation and dependency lockfile.

## Before publishing

1. Review the changed files and confirm the target repository and branch.
2. Run `npm ci`, `npm test`, `npm run build`, `npm run check:chinese` and `npm run check:dist`.
3. Exclude credentials, private environment files, customer data, local caches and generated builds.
4. Verify the published commit and inspect the rendered README.
