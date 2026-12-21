### 2. 确定性清洗流水线与不变量审计账本

串联 `trim`、`castNumber`、`castDate`、`fillNull`、`filter`、`dedupe`、`derive`、`select`、`rename`、`join`、`groupPivot`、`sort` 十二种步骤，每步自动校验：

- `JOIN_FAN_OUT`：精准拦截右表重复键引起的 `1:N` / `N:M` 扇出膨胀
- `SUM_CONSERVATION_DRIFT`：检测合表或丢行导致的金额/数量总和守恒漂移
- `NULL_KEY_JOIN_LOSS` 与 `SILENT_ROW_DROP`：追踪空键失配与静默丢行比例
