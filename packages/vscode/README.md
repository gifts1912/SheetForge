# Excel Data Cleaning & Pivot · SheetForge

**Excel data cleaning and pivot table: dedupe, fill blanks and filter CSV, JSONL and .xlsx files, join tables with fan-out and sum checks, export Excel with live formulas or SVG charts. Local data wrangler for Cursor, Claude Code, VS Code.**

SheetForge keeps spreadsheet cleaning, profiling, joining, and BI charting 100% on your machine — no cloud uploads, no Python/pandas runtime, and no native C++ addons.

## Features

- **Privacy-Safe `<800-Token` Profiler**: Infers types, null rates, cardinality, quantiles (`p25`/`median`/`p75`), Tukey IQR outliers, and PII-masked top-5 histograms.
- **Invariant Audit Ledger**: Executes 12 deterministic ops (`trim`, `castNumber`, `castDate`, `fillNull`, `filter`, `dedupe`, `derive`, `select`, `rename`, `join`, `groupPivot`, `sort`) while flagging silent row drops, `N:M` join fan-out, null-key loss, and numeric sum drift.
- **Real `.xlsx` Formula Engine**: OpenXML workbook reader/writer supporting real dates, multiple worksheets and live `<f>SUM(B2:B10)</f>` formulas alongside cached values.
- **Deterministic SVG BI Charts**: Crisp `bar`, `line`, `scatter`, and `pareto` SVG generators.

## Commands

- **SheetForge: Open Data Wrangler & BI Studio** (`sheetforge.openStudio`)
- **SheetForge: Profile Active CSV / TSV / JSONL File** (`sheetforge.profileActiveFile`)
- **SheetForge: Rate 5 Stars ⭐** (`sheetforge.rateExtension`)

## Privacy & Pricing

- 100% local tabular computation; raw PII rows are never sent off-machine.
- Free for your first 5 tables, without sign-in. After that Pro is a one-time purchase: ¥19.9 lifetime in mainland China (WeChat Pay) or $5 lifetime elsewhere (card), both with a 7-day full refund.
- Documentation: https://zhiyuanv.com/sheetforge.html · Privacy Policy: https://zhiyuanv.com/software.html#sheetforge-privacy
