# Kyle Scudder portfolio

A static Astro site at [kylescudder.co.uk](https://kylescudder.co.uk), hosted on
The host through Cloudflare Tunnel.

```sh
bun install --frozen-lockfile
bun run dev
bun run build
bun run format:check
```

## Tests

```sh
bunx --no-install playwright install chromium   # once per machine
bun run test:markers      # rejects committed .only/.skip/.todo/.fixme
bun run test:e2e          # builds, serves on a free port, runs Playwright
bun run test:e2e:image    # the same suite against the production Caddy image (needs Docker)
```

`test:e2e` fails on any failed, skipped or flaky test, or when fewer tests run
than `MINIMUM_TESTS` in `e2e/verify-results.ts`; raise it when adding tests. Use
`bunx playwright test <filter>` for focused local runs. Tests may only contact
the site under test: Google Fonts gets an empty stylesheet and outbound links
are stubbed, so real third-party sites are not checked. Reports go to
`playwright-report/`, `test-results/` and `artifacts/`.

GitHub Actions runs CI and publishes attested images; a protected webhook triggers
CD on the host. See [deployment operations](deploy/README.md).
