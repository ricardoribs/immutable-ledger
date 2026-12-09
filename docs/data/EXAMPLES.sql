-- Daily KPIs
select * from fact_daily_kpis order by tx_date desc;

-- Average transaction amount by operation type
select
  operation_type,
  avg(amount) as avg_amount
from fact_transactions
group by operation_type;

-- Top 10 customers by balance
select
  user_id,
  sum(balance) as total_balance
from dim_account
group by user_id
order by total_balance desc
limit 10;

-- Customer activity (last 90 days)
select
  user_id,
  count(*) as tx_count_90d,
  sum(amount) as volume_90d
from fact_transactions
where tx_date >= current_date - interval '90 days'
group by user_id
order by volume_90d desc;

-- Unbalanced postings (expected to be zero)
select transaction_id, sum(amount) as total
from fact_postings
group by transaction_id
having abs(sum(amount)) > 0.01;
