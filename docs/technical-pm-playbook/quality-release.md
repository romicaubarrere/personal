# Quality, security and release readiness

## Evidence matrix
| Control | Expected | Result | Evidence / commit | Owner |
| --- | --- | --- | --- | --- |
| Unit and integration | Required assertions pass | NOT RUN | | |
| E2E and negative paths | Acceptance scenarios pass | NOT RUN | | |
| Authorization and data isolation | Cross-role attempts denied | NOT RUN | | |
| Dependency audit | Findings reviewed against policy | NOT RUN | | |
| Accessibility | Automated and manual scope documented | NOT RUN | | |
| Backup/rollback | Recovery tested in safe environment | NOT RUN | | |
| Monitoring | Alerts and responsible owner verified | NOT RUN | | |

Record test environment, run ID, timestamp, commit, skips and limitations. A green build is not proof of exhaustive security or accessibility. Never label a skipped check PASS.

## Release decision
Confirm exact artifact/version; review changes and data migrations; confirm approvals; define deployment steps, abort criteria and rollback; verify smoke tests and monitoring; communicate results.

Synthetic gate: any failed authorization check blocks deployment. A network outage during an external smoke test is BLOCKED, not a verified broken link or a pass. Revalidate before approval.
