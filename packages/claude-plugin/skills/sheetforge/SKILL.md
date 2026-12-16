---
name: sheetforge
description: Profile CSV, TSV, JSONL, Markdown tables, and .xlsx workbooks (<800 tokens), verify join key cardinality & numeric sum conservation before merging tables, and guide deterministic data cleaning recipes and Excel formula exports.
---

# Excel Data Cleaning & Pivot · SheetForge

SheetForge enforces disciplined, deterministic tabular engineering so AI agents never blow context limits with raw CSV rows, leak PII, or multiply revenue totals through silent N:M join fan-out.

## 1. Privacy-Safe Tabular Profiling (< 800 Tokens)

- Summarize columns with inferred types (`integer`, `number`, `currency`, `boolean`, `date`, `string`), `nullRate`, `cardinality`, quantiles (`min`, `p25`, `median`, `mean`, `p75`, `max`), and Tukey `1.5×IQR` outlier counts.
- Mask PII columns (`email`, `phone`, `mobile`, `token`, `address`) inside compact histograms rather than pasting raw customer rows into chat.

## 2. Invariant Audit Ledger (Join & Sum Conservation)

Before committing any multi-table merge or aggregation recipe:

1. **Join Fan-Out Check**: Verify left vs. right join key uniqueness (`1:1`, `1:N`, `N:1`, `N:M`). Flag duplicate right-side keys that multiply rows (`fanOutRatio > 1.0`).
2. **Sum Conservation Check**: Compare numeric column totals (e.g., `amount`, `revenue`, `qty`) before and after `join`, `filter`, and `dedupe` steps to catch silent drift.
3. **Null-Key & Row-Drop Visibility**: Report null/empty join keys and dropped row percentages explicitly.

## 3. Authentic Excel Formula & BI Discipline

- Preserve live Excel formulas (`SUM(B2:B10)`) alongside cached values in `.xlsx` worksheets rather than flattening totals to static numbers.
- Choose deterministic BI chart forms (`bar`, `line`, `scatter`, `pareto`) matched to categorical vs. continuous axes.

## Documentation & Local Studio

Full documentation, interactive Data Wrangler Studio, and local OpenXML `.xlsx` guides: https://zhiyuanv.com/sheetforge.html and https://github.com/gifts1912/SheetForge.
