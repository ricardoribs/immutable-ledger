# Analytics

O fluxo de dados integra o ledger PostgreSQL, Airflow, dbt e Metabase.

## Fluxo

1. Gere dados de demonstração com `python -m scripts.generate_fake_wallet` a partir de `backend/`.
2. A DAG `ledger_etl`, em `airflow/dags/etl_ledger.py`, carrega dados do core para o warehouse e registra verificações de qualidade em `dw.dq_checks`.
3. O dbt transforma as tabelas em staging e marts; snapshots ficam em `dbt/snapshots/`.
4. O Metabase consulta os modelos do warehouse.

O serviço `dbt` do Compose executa `dbt run`. Para snapshots, use `docker compose run --rm dbt dbt snapshot`.

## CDC opcional

A partir de `backend/`, execute `python -m scripts.cdc_wal_consumer`. Para aplicar eventos ao warehouse, configure `CDC_APPLY=true` e `CDC_WAREHOUSE_DSN`. O plugin de saída pode ser definido com `CDC_OUTPUT_PLUGIN` (padrão: `pgoutput`).

## Referências de dados

- [Dicionário de dados](../docs/data/DATA_DICTIONARY.md)
- [Consultas de exemplo](../docs/data/EXAMPLES.sql)
- [Dashboard Metabase](../docs/data/metabase_dashboard.json)
