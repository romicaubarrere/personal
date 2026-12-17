# Repository inventory and reorganization — 2026-12-15

Scope: all 40 account repositories classified (31 public, 9 private); root structure and repository metadata inspected for all 31 public repositories. Private repositories are intentionally excluded from this public inventory; retain their existing visibility. No configuration changes performed.

| Public repository | Proposed action | Observed evidence |
|---|---|---|
| `romicaubarrere` | Keep / feature profile | README and assets; no Pages |
| `personal` | Feature | Astro/React, npm lock, Playwright, CI; Pages enabled |
| `bajamegas` | Feature | Browser tools, Node tests; Pages enabled |
| `monopoly-mobile` | Feature conditionally | Flutter/Dart workspace, Firebase rules, CI; attribution and config review |
| `dia-del-patrimonio-2026` | Feature historical | HTML guide; Pages enabled; external images and source links require rights and link checks |
| `workspace-inicial` | Historical; retain URL for now | E-commerce coursework, HTML/JS; Pages enabled; proposed name jovenes-a-programar-2022 after validation |
| `Entrega0_grupal` | Historical; retain URL for now | HTML/CSS/JS group work; Pages enabled; confirm attribution |
| `Registro` | Historical; retain URL for now | HTML/CSS/JS; Pages enabled |
| `cuestionarios` | Private candidate | Java Eclipse project |
| `ejemplosUtec` | Private candidate | Java Eclipse exercises |
| `practicas` | Private candidate | Java exercises and README |
| `practicass` | Private candidate | Math operator exercises; compare overlap |
| `condicionales` | Private candidate | Java and ZIP; inspect archive before promotion |
| `ejemplosJava` | Private candidate | Java examples and compiled output |
| `LaboratorioClases` | Private candidate | Java sources and class files |
| `NasaRepo` | Historical / review | HTML/CSS/JS, minimal README; Pages false |
| `Exceptions` | Private candidate | Java source and compiled output |
| `JAPFLIX` | Historical / review | Nested app and empty README; Pages false |
| `OracleNextEducation` | Historical / review | Logic and games coursework |
| `github-final-project` | Historical / review | Shell interest exercise, contribution docs and license |
| `jbbmo-Introduction-to-Git-and-GitHub` | Retain fork or detach from featured list | Fork; Python and shell coursework |
| `react_todoapp` | Retain fork or detach from featured list | Fork; nested React exercises |
| `ejtos-react_budget_app` | Retain fork or detach from featured list | Fork; npm and yarn locks; compare upstream |
| `expressBookReviews` | Retain fork or detach from featured list | Fork; nested final project |
| `Web` | Private candidate | HTML/JSP/Servlet coursework |
| `DAM_Login` | Private candidate | Android Gradle app; review auth configuration |
| `ForoSemanal3` | Private candidate | Android Gradle app |
| `Portfolio` | Historical / review | Sanity backend and React frontend; check external hosting before archive |
| `habitar-lovable` | Hold promotion | Prototype, package locks; security review required before feature |
| `astra-mood-journal` | Hold promotion | AI wellness prototype, Node lock and env example; review privacy and claims |
| `api-pokemon` | Private candidate | Python script and README |

## Gates
- Six public repositories report Pages enabled: personal, bajamegas, dia-del-patrimonio-2026, workspace-inicial, Entrega0_grupal and Registro. Preserve existing URLs until migration, inbound links and live deployment are verified. Pages metadata is not an HTTP availability check.
- All other public repositories report Pages disabled; external hosting is not ruled out. Four public forks require upstream attribution and fork-specific visibility review.
- Root inspection is not a recursive dependency or vulnerability scan. Run lockfile audits, history secret scanning, license and third-party assets review, CI checks and deployment smoke tests before changing visibility or promoting projects.
- Security-sensitive findings are not reproduced in public documentation. No secrets, private repo names or private code are included here.
- No deletion, rename, archive or visibility change until the administrative operation and rollback plan are verified. Keep profile links stable.
