# Governance

How the Antz Design System is owned, changed and kept consistent. The docs page `pages/governance.html` shows the same with live registers.

| File | What it is |
| --- | --- |
| `rules.json` | The rule register: every rule with id, severity, owner and how it is enforced. `tools/check.mjs` reads it. |
| `components.json` | The component inventory: every block in `components.css` with its level (utility, atom, molecule, organism, template, domain, docs), family, lifecycle status (stable, beta, undocumented, docs-only, deprecated) and planned action. `tools/test.mjs` fails if a block is missing or listed but gone. |
| `exceptions.json` | Approved deviations, each with files, rules, reason, approver and expiry. |
| `decisions/` | Decision records (FD = foundational, DD = design, TD = technical). |
| `rfc/` | Proposals for change. Start from `rfc/TEMPLATE.md`. |

## Roles

| Role | Responsible for | Approves |
| --- | --- | --- |
| System Owner (Antz Design Governance owner): **Eugin Robinson** | Vision, principles, architecture, governance policy | Foundational changes; system-wide breaking changes |
| Design System Maintainers | Tokens, components, themes, docs, releases | Minor changes; publishing |
| Platform leads (web, native) | Platform outputs and parity | Technical changes to their platform |
| Accessibility Lead | Standards, audits, the contrast gate | Can block any release on accessibility grounds |
| Designers, developers | Using the system, proposing changes | Patch changes as code owners |
| Module owners | Adoption and debt in their module | Exception requests, upgrade plans |

The System Owner is **Eugin Robinson**, from 22 November 2026. The other names are to be assigned; until they are, the System Owner approves everything above Patch.

## Who can change the official system

The GitHub repository is the only source of truth. A local clone, a fork or a copy in a product is not.

| Who | Can | How it is enforced |
| --- | --- | --- |
| System Owner (repository owner, **@eugin-cmd**) | Approve, merge, release and deploy | Repository admin |
| Authorised maintainers (none yet) | Only what the System Owner grants | GitHub roles |
| Designers, developers, PMs, other teams | Read, use the agent, **propose** changes | No write access: a fork and a pull request |
| AI agents (Claude Code and others) | Build and audit products; prepare changes when asked | They never approve, release or deploy on their own; in this repository Claude pushes or releases only on the System Owner's explicit "push" or "release" |

**Instructions to an AI are not access control.** GitHub enforces it: nobody but the owner has write access;
`.github/CODEOWNERS` requests the owner's review on every file; the rulesets in `.github/rulesets/` protect `main`
(no deletion or force-push; pull requests need the code owner's approval) and the release tags `v*` (only the owner
creates them; they can't be moved or deleted). Published releases are also checksummed (`tools/release.mjs --verify`).

**Proposing a change:** open an issue or a pull request (from a fork) with an RFC (`rfc/TEMPLATE.md`); the agent's
`/systemdesigner` writes proposals in that shape. The System Owner decides; accepted changes ship in the next release.
**Emergency correction** (a wrong colour, a broken component, an accessibility failure): the System Owner may fix it
directly as a Patch, release it, and record a decision afterwards.

**Switch the protection on (once, GitHub settings, by the owner):**
1. Settings › Rules › Rulesets › New ruleset › **Import a ruleset** → `.github/rulesets/main.json`; then again for
   `.github/rulesets/release-tags.json`.
2. Both give the *Repository admin* role a bypass, so the System Owner can keep pushing and releasing directly. To make
   the owner use pull requests too, remove the bypass from `main.json` and add a second approver (a maintainer), since
   GitHub doesn't let an author approve their own pull request.
3. Settings › Collaborators: keep everyone else at *Read*. Settings › General › Pull requests: allow merge commits.

## Change classes

| Class | Examples | Process | Version |
| --- | --- | --- | --- |
| Patch | Fix, docs, accessibility fix without visual change | Commit; gates pass | x.y.**z** |
| Minor | New token, variant or component | Short RFC; maintainer + platform lead | x.**y**.0 |
| Major | Renamed or removed token; changed API or meaning | Full RFC + migration guide; council | **x**.0.0 |
| Foundational | Brand colour, typeface, principle, governance | RFC + decision record; System Owner | by impact |

## Exceptions

1. **Submit:** requirement, module and screens, the rule it departs from.
2. **Alternatives:** why existing tokens and components cannot meet it.
3. **Review:** design and technical review by a maintainer (weekly triage).
4. **Accessibility:** the Accessibility Lead signs if any accessibility property changes.
5. **Decision:** approved or rejected with reasons. An approved exception is added to `exceptions.json` by a maintainer.
6. **Expiry:** default six months; the owner reviews it before then. `tools/check.mjs` fails once it expires.
7. **Promotion:** if three or more modules need the same exception, it becomes an RFC. An exception never silently becomes a standard.

## Design intake: designers' screens (DD-010)

Designers' module screens are evidence of what the product needs, not the standard. Style 7 (the dated snapshot,
DD-010) and the system set the look. Each batch goes through five steps:

1. **Drop.** Screens go in `references-private/designers/<module>/` (ignored by git: the repository is public). Made-up
   data only; the latest version of each screen; phone views and awkward states (empty, loading, error, long names)
   where they exist; optionally a one-line note per screen on what it is for.
2. **Inventory.** The agent lists every component on each screen and classifies it:
   **Same** (already in the system), **Drift** (a slightly different version of something that exists: the system's
   version is used) or **Gap** (missing: proposed in the Style 7 look).
3. **Decide.** One review page per batch, with the agent's recommendation marked. Where designers overlap, the best
   version is chosen by: closest to Style 7, accessible, works on phone and desktop, built from tokens, used most.
   The System Owner decides.
4. **Build.** Approved items are built in CSS and React with tests, added to the inventory and the docs, and the agent
   starts using them. The gaps used by the most modules go first.
5. **Report.** Each batch's drift report shows, per module, how far its screens are from the system.

**Coverage, not variety:** every job the product needs gets a component, with one way to do each job. A new variant
only when it does a different job, and only with the System Owner's approval; otherwise the closest existing one.

## Cadence

Weekly RFC and exception triage · a release when there is something to ship (gated) · quarterly review of rules, debt and trends.
