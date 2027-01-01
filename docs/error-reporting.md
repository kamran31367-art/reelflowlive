# Error reporting setup

Client-side error reporting is built into the site (src/assets/js/errors.js).
It is disabled by default: no data leaves the browser unless an endpoint is set.

## How to enable

1. Deploy the worker in deploy/ (Cloudflare Workers):
   - Install wrangler: `npm i -g wrangler`
   - `cd deploy && wrangler login && wrangler deploy`
   - (Optional) Create a KV namespace and bind it in wrangler.toml to store reports for 30 days.
   - Note the deployed URL, e.g. https://reelflow-error-reporter.<account>.workers.dev

2. Point the site at the endpoint. Choose one:
   - Meta tag (recommended): add to src/_includes/layouts/base.njk:
     `<meta name="error-report-endpoint" content="https://reelflow-error-reporter.<account>.workers.dev">`
   - Global variable: set `window.ERROR_REPORT_ENDPOINT` before errors.js loads.

3. Rebuild and deploy the site.

## Privacy

- The client strips query/hash from URLs and keeps pathname only.
- Messages are truncated to 300 chars; stacks to 1500 chars.
- No cookies, IPs, or user identifiers are sent.
- The worker stores only the trimmed payload and never logs request metadata.
- Reports are deduplicated per kind+message+source within 60 seconds.
- At most 10 reports per page load are sent.
- Reports are also kept locally in localStorage for inspection/export via `window.__errorReport`.

## Inspecting reports locally

- `window.__errorReport.list()` returns stored reports.
- `window.__errorReport.download()` downloads them as JSON.
- `window.__errorReport.clear()` clears them.
