# Dependency security updates (December 2026)

Branch: `security-updates`. Not merged into `develop` or `main` yet.

## What changed
- **Next.js** 15.5.23 → 15.5.29 in dashboard, pos, pos-portal, super-admin and website. Fixes critical remote-code-execution bugs in image optimization and a Server Actions denial of service.
- **Better Auth** 1.6.5 → 1.6.35, pinned and kept on the 1.6 line, in api, pos-portal-api, dashboard and pos. Fixes pre-account hijacking, stored XSS and insecure OIDC defaults. Two critical advisories stay open because they only apply to the OAuth proxy and magic-link plugins, which we don't use. Closing them needs 1.7.7+, which is a minor-version upgrade to test separately.
- **Fastify** → 5.12.9 and @fastify/multipart → 10.1.10 (api, pos-portal-api). Fixes an auth bypass via malformed URLs and request-validation bypasses.
- **socket.io / socket.io-client** → 4.8.4, **express** → 4.22.3, **ws** → 8.23.2.
- `pnpm.overrides` in the root package.json pins 56 indirect dependencies to patched versions **within the same major version**. Examples: axios 1.20, engine.io 6.6.13, undici 6.29, fast-uri 3.1.9, protobufjs 7.6, node-forge 1.4.4, form-data, follow-redirects, js-yaml, postcss 8.5, xmldom.

`pnpm audit`: 516 → 196 advisories (critical 26 → 9, high 253 → 87).

## Still open: each needs a major upgrade, test before changing
- `apps/qr-menu`: astro 5 → 7 and @astrojs/node (critical RCE in AVIF image optimization).
- `apps/standalone`: electron 31 → 42 and electron-builder 26 (several high).
- `packages/pos-logic` dev tools: vitest 2 → 3.2.6+ / tinypool (critical, but only while the Vitest UI server is running).
- tar 6 (pulled in by build tools), websocket-driver 0.7 → 0.8 (via firebase-admin), sharp 0.33/0.34 → 0.35, zod 3 → 4.
- `xlsx` 0.18.5 (dashboard, super-admin): no fixed version on npm. Switch to the SheetJS CDN build (0.20.3+) or exceljs.

## How to test before merging
1. Check that the Vercel preview builds for this branch pass (website, dashboard, pos, super-admin).
2. Deploy the branch to the dev environment (dev-api on Railway, dev-pos, dev-console) and check:
   - Email/password login and logout on the dashboard and POS, PIN login on POS, password reset email.
   - Realtime: a POS order shows up on the KDS and dashboard (socket.io).
   - Menu image upload (multipart), Excel export, PDF receipts.
3. If all pass, merge `security-updates` into `develop`, then `main`.
