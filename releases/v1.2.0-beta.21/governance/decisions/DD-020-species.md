---
id: DD-020
title: Species: taxonomy ladder and path, IUCN status, add-and-select list, hybrid parents, new taxon form; stay on the record after saving
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-020 · Species

## Context
Three Species sections of the Antz Mobile handoff were reviewed on 4 December 2026 (`references-private/designers/species/`):
the Dec 2025 adding form and dashboard (current), the 8 Apr 2026 dev-build review notes (applied), and the older
Species / Hybrid set (for anything missing). 30 parts: 17 the same, 8 drift and 6 gaps. Some frames were judged from layer
names only (Figma's tool limit). The System Owner approved the recommendation.

## Decision
1. **Taxonomy ladder** (`.taxon-ladder`; React `TaxonLadder`): Class down to Species, **root first**, each rank with its
   common name and Latin name in italics. No pyramid. **Taxonomy path** (`.taxon-path`; React `TaxonPath`): the ranks above a
   species in one line, for rows and cards.
2. **IUCN status** (`.iucn`, `.iucn-list`; React `IucnStatus`, `IucnPicker`): the code in a disc and its name, never either
   alone. Least concern success, near threatened info, vulnerable caution, endangered warning, critically endangered danger,
   extinct in the wild and extinct solid, data deficient, not evaluated and not applicable neutral. The picker shows each
   status's meaning. No new tokens.
3. **Add-and-select list** (`.add-select`; React `AddSelect`): breeds, morphs, localities and regulatory bodies as a counted
   list with add, remove and "+N more"; the add sheet searches and offers "Add and select" what was typed.
4. **Hybrid parents** (`.parent-pair`; React `ParentPair`): two or more species joined by ×; two by default, up to four.
5. **New taxon form** (`.taxon-form`): ranks top down, each picked when it exists and named (scientific and common) when new.
6. **Forms rule: stay on the record after saving.** A create flow with more optional sections saves, shows "Species added"
   with Done, and stays on the record so the rest can be filled in; Done returns to the list.
7. **One field style** in every state: empty, filled, focused and read-only differ only by their state, not by a fill colour.
8. Each animal class has a default image for species without a photo (the app supplies it).
9. Regulatory bodies may carry one radio choice (a schedule) under a checked row.
10. Screens: Species details, Add species.

## Not system work
Adding several species at once (product backlog). Dev-review notes on padding, spacing and overlapping shapes are app-build
fixes.

## Drift corrected
Navy selected fills on choices and chips, uppercase Close, mixed field fills, breeding priority drawn as bars (use the priority
marks), a cyan "create taxonomy" callout (a picker row instead), a dark top bar on details.
