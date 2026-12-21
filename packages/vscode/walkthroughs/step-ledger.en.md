### 2. Deterministic Recipes & Invariant Audit Ledger

Chain deterministic transformations (`trim`, `castNumber`, `castDate`, `fillNull`, `filter`, `dedupe`, `derive`, `select`, `rename`, `join`, `groupPivot`, `sort`) while the Invariant Audit Ledger flags:

- `JOIN_FAN_OUT`: `1:N` / `N:M` duplicate join keys multiplying rows
- `SUM_CONSERVATION_DRIFT`: numeric total inflation or shrinkage across joins/filters
- `NULL_KEY_JOIN_LOSS` & `SILENT_ROW_DROP`: silent key mismatches and filtered rows
