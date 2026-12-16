# Delivery metrics and learning

## Metric contract
Name; purpose; definition; numerator/denominator; unit; source; window; baseline; target; exclusions; owner; limitations; action if threshold breached.

| Metric | Example definition | Caution |
| --- | --- | --- |
| Lead time | elapsed time from agreed work entry to delivery | use distributions, clarify boundaries |
| Cycle time | elapsed time from work start to done | avoid ranking individuals |
| Escaped defects | confirmed defects after release per agreed window | severity and exposure matter |
| Acceptance coverage | verified criteria / applicable criteria | distinguish skips and partial checks |
| Outcome | user success rate in representative task | define sample and bias |

Synthetic example: 18 of 20 eligible acceptance checks pass, 1 fails and 1 is blocked. Report 90% pass of eligible checks, plus explicit failure and blocker; do not count 18 of 18 as full coverage.

## Review
Compare like-for-like windows; inspect trends and outliers; identify a hypothesis, action, owner and review date. Metrics support decisions, not surveillance or compensation by proxy. Keep raw personal data and real organization metrics out of public examples.
