# Excel Data Cleaning & Pivot · SheetForge

[![gifts1912/SheetForge MCP server](https://glama.ai/mcp/servers/gifts1912/SheetForge/badges/score.svg)](https://glama.ai/mcp/servers/gifts1912/SheetForge)

> **100% local tabular data wrangler, privacy-safe `<800-token` profiler, N:M join invariant audit ledger, real OpenXML `.xlsx` formula engine, and deterministic SVG BI studio — zero cloud calls, zero native addons.**

![SheetForge Demo](assets/demo-sheetforge-en.gif)

## Features

When AI coding agents clean CSVs or merge spreadsheets, three costly failures happen silently: blowing context limits and leaking raw PII rows into prompts, multiplying revenue totals via unflagged `N:M` join fan-out, and exporting dead `.xlsx` sheets stripped of Excel formulas.

SheetForge runs deterministically on Node.js >= 24 with zero external cloud or Python dependencies:

- **Privacy-Safe `<800-Token` Profiler (`sheetforge_profile`)**: Parses RFC 4180 CSV/TSV, JSONL, Markdown tables, and `.xlsx` workbooks locally into inferred types, `nullRate`, `cardinality`, `min`/`p25`/`median`/`mean`/`p75`/`max`, Tukey IQR outlier counts, and PII-masked top-5 histograms.
- **Deterministic Recipe & Invariant Audit Ledger (`sheetforge_run_recipe`)**: Runs 9 deterministic ops (`trim`, `castNumber`, `fillNull`, `filter`, `dedupe`, `derive`, `join`, `groupPivot`, `sort`) with a per-step ledger catching silent row drops, `N:M` join fan-out, null-key loss, and sum conservation drift.
- **Join Cardinality Pre-Flight (`sheetforge_audit_join`)**: Checks left vs. right join keys (`1:1`, `1:N`, `N:1`, `N:M`), duplicate key offenders, unmatched/null keys, and projected sum drift before merging.
- **Real `.xlsx` Formula & SVG BI Export (`sheetforge_export`)**: Reads and writes authentic OpenXML `.xlsx` workbooks via pure-TypeScript ZIP + `node:zlib` preserving live Excel formulas (`<f>SUM(B2:B10)</f>`) alongside cached values, plus CSV, TSV, JSONL, Markdown, and deterministic SVG charts (`bar`, `line`, `scatter`, `pareto`).
- **Local Visual Studio (`sheetforge_open`)**: Opens a `127.0.0.1` bilingual Studio with a live data grid, column profiler cards, invariant ledger alerts, SVG chart panel, 1-click demo (`?demo=1`), and `<sheetforge_brief>` export.

## Install

### DeepSeek Harness (`dsh`)

```bash
dsh plugin --profile web add dsh-sheetforge
```

### Claude Code / Codex / Cursor / Antigravity (CLI + MCP)

```bash
npx -y sheetforge-mcp@latest install --hosts claude-code
npx -y sheetforge-mcp@latest install --hosts codex
npx -y sheetforge-mcp@latest install --hosts cursor
npx -y sheetforge-mcp@latest install --hosts antigravity
```

### VS Code / Cursor / Windsurf / TRAE

Install **Excel Data Cleaning & Pivot · SheetForge** (`inkmap.sheetforge-vscode`) from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=inkmap.sheetforge-vscode) or [Open VSX](https://open-vsx.org/extension/inkmap/sheetforge-vscode).

### ChatGPT & OpenAI Codex (Universal Agent Plugin & GitHub Marketplace)

- **ChatGPT Web & Desktop (`chatgpt.com/plugins`)**: Download [`sheetforge-chatgpt-plugin.zip`](https://github.com/gifts1912/SheetForge/releases/latest/download/sheetforge-chatgpt-plugin.zip) and upload it via **Add → Upload plugin archive**.
- **Codex CLI & GitHub Marketplace**:

```bash
codex plugin marketplace add gifts1912/SheetForge
```

## Example

Profile a CSV/Excel file in `<800` PII-masked tokens, audit a multi-table join for `N:M` fan-out and sum conservation drift, export a workbook or SVG chart, or launch the local Studio:

```bash
npx -y sheetforge-mcp@latest profile --file orders.csv
npx -y sheetforge-mcp@latest audit-join --left orders.csv --right customers.csv --left-key customer_id --right-key customer_id
npx -y sheetforge-mcp@latest export --file summary.csv --format xlsx --out summary.xlsx
npx -y sheetforge-mcp@latest serve --open
```

## Configuration

Add SheetForge directly to any MCP client (`mcp.json` / `.cursor/mcp.json` / `.mcp.json`):

```json
{
  "mcpServers": {
    "sheetforge": {
      "command": "npx",
      "args": ["-y", "sheetforge-mcp@latest", "mcp"]
    }
  }
}
```

Optional environment variables:

- `SHEETFORGE_HOME`: Overrides local state directory (default `~/.sheetforge`).
- `SHEETFORGE_LOCALE`: Forces Studio and summary language (`zh` or `en`).
- `SHEETFORGE_NO_BROWSER=1`: Disables auto-opening the browser when `sheetforge serve` starts.

## Pricing & Privacy

- **100% Local**: Zero spreadsheet rows leave your machine; PII columns are masked inside `<800-token` LLM summaries.
- **Free for your first 5 tables**: no sign-in needed. Profiling, join audits, recipes and exports of the same table within two hours are one use. The built-in example in the Studio never counts and stays free.
- **Pro**: once the free uses are used up, new tables need Pro. ¥19.9 one-time lifetime in mainland China (WeChat Pay; the payment code is shown at once and Pro unlocks on payment) or $5 one-time lifetime elsewhere (card), both with a 7-day full refund. Earlier purchases remain valid forever.

## Links

- Homepage: https://zhiyuanv.com/sheetforge.html
- Pricing & All Products: https://zhiyuanv.com/software.html#sheetforge
- Issues & Support: https://github.com/gifts1912/SheetForge/issues
- Privacy Policy: https://zhiyuanv.com/software.html#sheetforge-privacy
