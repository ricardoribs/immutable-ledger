# Operational SLOs (Ledger)

## Objectives (30 days)

- **API p95 latency:** <= 1.0s for `app_request_latency_seconds`.
- **Request error rate:** <= 0.5% of responses are 5xx.
- **Transaction failure rate:** <= 0.1% of transactions fail (4xx/5xx on critical endpoints).
- **Ledger integrity:** 100% of checks report `ledger_integrity_ok == 1`.

## SLIs and PromQL

- **p95 latency**
  - `histogram_quantile(0.95, sum(rate(app_request_latency_seconds_bucket[5m])) by (le))`
- **Request errors (5xx)**
  - `sum(rate(app_errors_total{status=~"5.."}[5m])) / sum(rate(app_request_latency_seconds_count[5m]))`
- **Transaction failures (4xx/5xx on transaction endpoints)**
  - `sum(rate(app_errors_total{path=~"/ledger/(transactions|transfers|pix/transfer)",status=~"[45].."}[5m])) / sum(rate(app_request_latency_seconds_count{path=~"/ledger/(transactions|transfers|pix/transfer)"}[5m]))`
- **Ledger integrity**
  - `ledger_integrity_ok`
  - `time() - ledger_integrity_last_run_timestamp`

## Error budget

- **Latency:** 1% of 5-minute windows may exceed the p95 target.
- **Errors:** 0.5% total errors over 30 days.
- **Ledger:** no failures; any `ledger_integrity_ok == 0` triggers a critical alert.
