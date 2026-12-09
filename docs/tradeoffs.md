# Architecture Trade-offs

## Append-only ledger vs. event sourcing

- **Current choice:** append-only ledger with transactions, postings, and hash chaining.
- **Benefits:** simple reads, straightforward auditing, and lower operational complexity.
- **Costs:** less flexibility when reprocessing state and less support for full replay.
- **Mitigation:** periodic integrity checks and automated reconciliation.

## Strong vs. eventual consistency

- **Current choice:** strong consistency for critical operations (balances and transfers).
- **Benefits:** prevents double-spending and accounting inconsistencies.
- **Costs:** lower peak throughput and higher latency in remote regions.
- **Mitigation:** read caching with a short TTL and operational limits.

## Cached balance vs. full calculation

- **Current choice:** calculate balances by summing postings and cache reads.
- **Benefits:** faster balance and statement endpoints.
- **Costs:** cached data may be briefly stale.
- **Mitigation:** invalidate the cache after commit and use a short TTL.

## Redis-based idempotency

- **Current choice:** Redis-based idempotency with a key per account.
- **Benefits:** prevents duplicate operations on retries and integrates with rate limiting.
- **Costs:** depends on the cache for fast deduplication.
- **Mitigation:** fall back to a database lookup on a cache hit and control the idempotency window.
