# Featured projects — evidence briefs

## Personal portfolio
Problem: present professional work through a personal website in ES/EN/PT, with a project catalog, technical case studies and legacy routes. Architecture: Astro 7.5.1, React, static GitHub Pages build, Node 22.24.0 and npm 11.9.0. Commands: `npm ci --ignore-scripts --engine-strict`, `npm run build`, `npm test`, `npm run test:e2e`.

Verified quality evidence, 2026-12-15: [commit 3ec90d6](https://github.com/romicaubarrere/personal/commit/3ec90d66a95879e036c6ece57c1802f45553ce08), [CI run 49619883299](https://github.com/romicaubarrere/personal/actions/runs/49619883299). 181 Node tests and 801 browser passes across legacy, transition and custom-domain modes; 30 browser skips; zero failures. Axe-core checks covered desktop/mobile Chromium and all three languages (18 executions included in the browser total). Full and omit-dev npm audits report zero known vulnerabilities at that run, down from 12. Strict install and blocking audit gate passed. CSS dependency overrides are covered by existing regression scope, not an exhaustive third-party API compatibility claim. Deploy and production verification skipped in PR CI.

Delivery: existing Pages pipeline validates all three modes before deploying from main; rollback workflow exists. Next: confirm latest reconciled PR CI, manual accessibility and visual QA, public link smoke tests and attribution review. Do not claim production already uses these changes.


## Cajito (formerly Bajamegas)
Problem: simplify everyday file work with browser-based video compression, PDF utilities, document conversion, OCR and transcription. Rebranding is in progress in [PR #1](https://github.com/romicaubarrere/bajamegas/pull/1); the existing Pages URL and internal storage keys remain unchanged. Architecture: modular HTML/CSS/JavaScript, browser APIs, pinned remote libraries and workers. No root npm dependencies declared; the temporary browser QA toolchain is separate. Local processing varies by tool; external resources and BookDrop transfer must be distinguished from local processing.

Verified quality evidence, 2026-12-15: [commit 8a1429c](https://github.com/romicaubarrere/bajamegas/commit/8a1429c2ab39eeb88b9ef862f9630702fbc319e2), [CI run 49612900411](https://github.com/romicaubarrere/bajamegas/actions/runs/49612900411). 20/20 Node tests, syntax check and 8/8 Chromium viewport/theme scenarios passed; axe-core document-panel audit, keyboard search, theme persistence, navigation, invalid file rejection and TXT round-trip passed. Synthetic PDF split/download, real OCR recognition, speech recognition and video compression/download passed. The temporary QA dependency audit reported zero known vulnerabilities; this does not cover remote browser libraries. Commands: `npm test`, `npm run check`; browser QA is defined in the existing Regression workflow.

Limits: no exhaustive format, transcription accuracy, compression ratio, Safari, offline operation, manual accessibility, trademark or production sign-off. Next: verify live URL and rollback plan, third-party library advisories, asset licensing and contribution attribution before rename/release.


## Monopoly Mobile — paused
Problem: mobile multiplayer board-game foundation. Evidence: Flutter/Dart workspace, pure Dart domain/contracts, backend boundary and command service; Firebase config and rules, CI and preflight. README documents Flutter 3.47.0, Dart 3.13 and `./tool/preflight.py`. Pages disabled. Next: verify CI status, Firebase configuration, branding/IP and role attribution before broader promotion.

## Historical project — Día del Patrimonio 2026 (not featured)
Problem: independent cultural activity guide for Uruguay. Evidence: static HTML, source links to public institutions, map links and external images. Pages enabled. Next: document dated scope, image rights, source verification, historical status and accessibility; avoid claiming current activity availability. No test suite identified at root.

These briefs describe observed repository artifacts, not fresh test results or independent proof of individual authorship.
