# Analytics

The data pipeline integrates the PostgreSQL ledger, Airflow, dbt, and Metabase.

## Pipeline

1. From `backend/`, generate sample data with `python -m scripts.generate_fake_wallet`.
2. The `ledger_etl` DAG in `airflow/dags/etl_ledger.py` loads core data into the warehouse and records data quality checks in `dw.dq_checks`.
3. dbt transforms the tables into staging models and marts; snapshots are stored in `dbt/snapshots/`.
4. Metabase queries the warehouse models.

The Compose `dbt` service runs `dbt run`. To create snapshots, run `docker compose run --rm dbt dbt snapshot`.

## Optional CDC

From `backend/`, run `python -m scripts.cdc_wal_consumer`. To apply events to the warehouse, set `CDC_APPLY=true` and `CDC_WAREHOUSE_DSN`. Set the output plugin with `CDC_OUTPUT_PLUGIN` (default: `pgoutput`).

## Data references

- [Data dictionary](../docs/data/DATA_DICTIONARY.md)
- [Sample queries](../docs/data/EXAMPLES.sql)
- [Metabase dashboard](../docs/data/metabase_dashboard.json)
