# Risks, issues and decision records

## RAID log
| ID | Type | Description | Probability | Impact | Owner | Action / due | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EX-R1 | Risk | External test environment may be unavailable | Medium | High | Demo delivery lead | Prepare local fixture; before release | Open |
| EX-I1 | Issue | Test environment unavailable today | N/A | High | Demo technical lead | Restore access and rerun tests | Open |

A risk is uncertain; an issue already occurred. Assumptions require validation; dependencies require an owner and need-by date.

## Decision record
Context; decision deadline; options (including do nothing); criteria and tradeoffs; selected option; rationale; dissent; consequences; rollback/revisit trigger; decision owner and evidence.

Synthetic decision: keep the current public URL while changing display branding. Avoid breaking bookmarks; revisit only after redirect tests and rollback are proven.

## Escalation
Escalate when the owner cannot resolve a blocker within agreed limits, security or privacy is at risk, or a commitment is threatened. Include impact, options, recommendation and requested decision; avoid blame.
