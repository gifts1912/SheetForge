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
- **Try before you subscribe**: the built-in example in the Studio runs without Pro and without signing in, so you see the full profile, join audit, recipe ledger and chart first. Running it on your own tables, and every export, needs Pro.
- **Pro subscription with a 7-day free trial**: SheetForge's tools need Pro. Pro is a subscription: ¥3.9 / month in mainland China (WeChat Pay) or $19.9 / year elsewhere (card), renewing automatically. First-time subscribers get a 7-day free trial: you sign the WeChat auto-renewal contract or enter a card, nothing is charged that day, and the first charge comes 7 days later. Cancel during the trial and you pay nothing; cancel any time later and access lasts to the end of the paid period.
- There is no trial without an account: sign in from the Studio (`sheetforge serve --open`) to subscribe. Earlier one-time purchases remain valid forever.

## Links

- Homepage: https://zhiyuanv.com/sheetforge.html
- Pricing & All Products: https://zhiyuanv.com/software.html#sheetforge
- Issues & Support: https://github.com/gifts1912/SheetForge/issues
- Privacy Policy: https://zhiyuanv.com/software.html#sheetforge-privacy

---

## More Local-First Tools by Zhiyuan Vision

- **[AI Notes, Memo & Second Brain · NoteRecall](https://www.zhiyuanv.com/en/noterecall.html?utm_source=github_crosspromo)** ([GitHub](https://github.com/gifts1912/NoteRecall)) — Native macOS, Windows & Linux desktop app + local `stdio` MCP server. Keep plain-text Markdown notes in `~/NoteRecall` and your own LLM API keys strictly in `~/.noterecall` (zero cloud upload, GDPR / UK-GDPR / PIPEDA / PDPA friendly), with confirm-before-filing capture, per-item TODO progress, and character-verified date-cited Q&A (`brew install --cask gifts1912/tap/noterecall`).
- **[Inkmap](https://www.zhiyuanv.com/en/inkmap.html?utm_source=github_crosspromo)** ([GitHub](https://github.com/gifts1912/InkMap)) — Two-way editable Markdown mind map, logic chart & Mermaid visual canvas.
- **[ClaimDiff](https://www.zhiyuanv.com/en/claimdiff.html?utm_source=github_crosspromo)** ([GitHub](https://github.com/gifts1912/ClaimDiff)) — Feature-grouped AI git diff verification & split-commit studio.
- **[WarmPass](https://www.zhiyuanv.com/en/warmpass.html?utm_source=github_crosspromo)** ([GitHub](https://github.com/gifts1912/WarmPass)) — Cross-agent (<1,500-token) live coding session handoff across Cursor, Claude Code, Codex & Antigravity.

