# Delivery and backlog

## Work item
Title / outcome / scope / non-goals / acceptance criteria / dependencies / owner / estimate range / risks / evidence / status.

Acceptance format: Given [state], when [action], then [observable result]. Include negative paths, permission boundaries, empty states and recovery when relevant.

## Synthetic example
**Reserve a room:** Given an available time and authorized member, when a booking is submitted, then a persisted reservation is shown. Given a concurrent booking, reject the overlapping request without double allocation. Given an unauthorized member, do not expose booking data. Evidence: unit test, transaction test and browser test.

## Planning routine
1. Prioritize by outcome, risk and dependencies, not ticket count.
2. Separate discovery spikes from implementation; define a decision deliverable for spikes.
3. Estimate with uncertainty; identify external dependencies and owner.
4. Review blocked work daily; replan without silently changing commitments.
5. Close only after acceptance evidence, documentation and ownership handoff.

## Definition of done
Acceptance criteria pass; review complete; security/privacy checks where applicable; documentation and rollback updated; unresolved exceptions recorded and approved.
