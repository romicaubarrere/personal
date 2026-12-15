# Migration runbook — Cajito and historical coursework

## Preconditions
- Preserve existing repository IDs, history, PRs and Pages settings. Do not create replacement repositories without approval.
- Cajito regression at 776ae6c: Actions run 49605020013, 20 pass / 0 fail, syntax check success. Browser QA and trademark clearance remain pending.
- Record actual Pages URL and settings, inbound links, deployment health, default branch head and rollback owner for each repo. Verify target slug availability immediately before rename.

## Preferred rollout
1. Release Cajito branding at the existing URL after browser QA and CI pass. Keep package identifier and local storage keys stable.
2. Update portfolio in ES/EN/PT via existing PR #243; verify its own CI and screenshots before merge.
3. Rename bajamegas to cajito and workspace-inicial to jovenes-a-programar-ecommerce only after establishing a compatible URL plan. Git repository redirects are not evidence of Pages redirects. If old Pages URLs cannot be preserved without additional repositories or services, retain existing slugs and use new display names instead.
4. Validate new and old URLs, assets, relative module imports, navigation, downloads, theme persistence, mobile and desktop rendering. Test anonymous access and check all profile and portfolio links.
5. On failure, restore previous naming/settings and verify old Pages deployment; rollback is not assumed to be instantaneous.

## Browser acceptance
- Chromium desktop 1440x900, tablet 768x1024, mobile 390x844 and narrow 320x640; light and dark themes.
- Check header overflow, logo/favicon, focus order, tool search, theme persistence, file selection, PDF and document conversion using synthetic files, download and error states. No real user documents.
- Capture screenshots, console errors, network failures and actual outcomes by commit. Safari/iOS behavior remains unverified unless tested separately.

No paid services, no changes to existing production until gates pass.
