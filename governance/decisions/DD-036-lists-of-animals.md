---
id: DD-036
title: A list of animals is a grid of Animal cards on every size; picking animals uses the selectable Animal card
status: accepted
accepted: 2026-12-07 (System Owner)
date: 2026-12-07
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.20 }
---

# DD-036 · Lists of animals

## Context
An agent trial (an Enrichment prototype built from a designer's prompt) showed animals three ways: small record cards,
plain record rows and a checkbox list of names. The system itself showed animals six ways: the Animal card, the record
card, rows with a thumbnail and sex tag, photo tiles, table thumbnails and pedigree nodes. The System Owner asked that
wherever animals are listed the system uses only the Animal card, on phones and on every other size, and on desktop
chose a grid of Animal cards over a dense table. A sketch compared a desktop list, a form picker and a hospital patient
as a card (`references-private/explorations/animal-lists/`, not part of the system).

## Decision
1. **A list whose items are animals is a grid of Animal cards, on every size.** Compact cards in `.animal-cards`; the
   grid fits three, two or one to the space, and a card expands in place. This covers recently added, the animals in
   an enclosure, animals overdue for something and the animals attached to a record, in every module.
2. **A fourth fact may say what the list is about** (for example Added: Today), keeping the limit of four facts.
3. **Picking animals in a form uses the selectable Animal card** (`animal-card--select`): the card is the label of a
   checkbox, or a radio for one animal, that sits on the photo. A tap anywhere ticks it; a ticked card has the accent
   ring and the selected surface. Its photo carries only the sex tag and the tick: no CITES badge (amended
   7 December 2026, after 1.2.0-beta.20: the badge crowded the photo on a phone). Never a plain checkbox list of names.
4. **Lists of something else stay record rows.** A row that is an admission, a transfer, a lab request, a death record,
   a necropsy case or an activity keeps its record row, with the animal's photo and sex tag. As a card it would lose
   the reason, the day count and the columns people scan. The same holds for dashboard photo tiles and pedigree nodes
   (DD-018).
5. **The record card is deprecated** (`animal-card--record`, DD-007). It still works; the checker reports it
   (ANTZ-DEP-01) and it is removed in 2.0.
6. Converted: Recently added, the Recently added list on the Animals home, and the animals in the enclosure sheet
   (Housing · site, Side sheets). The agent's guidance carries the rule.

## Not chosen
A dense table of animals on desktop with cards on phones and tablets only (more animals per screen, but two formats to
keep in step). Turning event lists such as hospital patients into Animal cards (loses what vets scan).

## Consequences
Fewer animals fit on a desktop screen than with record cards: two across in the 1440 frame beside the module
navigation, three on wider screens. Products using the record card should move to the Animal card.
