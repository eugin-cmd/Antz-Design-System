---
id: DD-018
title: Pedigree: family tree canvas, nodes, stems, pairs, litters, references, highlight, kinship
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-018 · Pedigree

## Context
The Family tree section of the Antz Mobile handoff (27 Oct 2026, tablet; `references-private/designers/family-tree/`) and its
prototype (antz-family-tree-tab) were reviewed on 4 December 2026: about 30 parts, 14 the same, 9 drift and 9 gaps. The
pedigree is new to the system. 18 frames were judged from names only (Figma's tool limit); the prototype covers them. The
System Owner approved the recommendation.

## Decision
1. **Canvas** (`.ped`, `.ped__stage`, `.ped-gen`, `.ped-row`): generations top to bottom, scrolling inside its own area, zoom
   50–150% (`--ped-zoom`). Built with CSS layout and simple stems, **no graph library**.
2. **Stems** (`.ped-stem`): solid for confirmed parentage, **dashed** (`--probable`) for probable; the same colour, so the line
   style and the word carry the meaning.
3. **Node** (`.ped-node`; React `PedigreeNode`): photo, sex tag, origin in one neutral tag, name, AID, date, and parentage as an
   icon and a word. Variants: focus (ringed), died (mortality tag, muted photo), restricted (no details), placeholder (dashed,
   "Add sire/dam" or "Unresolved · 3 candidates"). Sex is shown **only** by the sex tag: no pink or blue cards.
4. **Parentage**: Confirmed success with a check, Probable caution with a question mark, Unknown muted, Candidate neutral.
5. **Pairs and litters** (`.ped-pair`, `.ped-pill`, `.ped-litter`): two animals joined at a junction, "with Asha · 1 litter",
   and siblings under "Litter · date · n".
6. **References** (`.ped-ref`): an animal drawn elsewhere in the tree is a dashed chip, never a second node.
7. **Highlight** (`[data-ped-highlight]`): chosen relations stay, the rest fade, and a bar says "Showing: … · n" with Clear.
   Never colour alone.
8. **Inbreeding** (`.ped-pill--inbred`, `.kinship`): any inbreeding is a **caution** with an alert icon and "Inbred F x%" on the
   pair and the litter; danger only above a threshold the studbook team sets. Inbreeding and mean kinship show as figures with
   how complete the pedigree is.
9. **Dock** (`.ped-dock`): descendant generations − n + and zoom, on the system dock (no navy).
10. **Phones** open the list by generation (`.ped-indent` in a pinned table); the tree is one tap away.
11. Screen: Family tree. No new tokens.

## Drift corrected
Cards and sheets tinted pink or teal by sex, a teal M tag, sex-filled filter chips, origin chips in many colours, cyan
Probable, navy floating bars, tabs and choice cards, uppercase buttons, a mint focus card, a red-only inbred warning.
