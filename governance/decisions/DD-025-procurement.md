---
id: DD-025
title: Procurement: money, bill lines, what we pay, three-way match, paper check, ageing, vendor pick, quote grid
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-025 · Procurement

## Context
Four procurement prototypes were reviewed on 4–5 December 2026 (`references-private/designers/bill-desk/`): Bill desk v2
(current) and its earlier version, the Procure web suite and the older tablet Item requests. They are one chain: request →
approval, quotes and order → receipt → bill matched to receipts → review, CEO approval and payment. The System Owner said: go
with the recommendations.

## Decision
1. **Money** (`.money`; React `Money`, `formatINR`): ₹ with Indian grouping, tabular figures, the minus **before** the symbol
   (−₹53,943), GST as a sub-line; no paise unless non-zero.
2. **Bill lines** (`.bill-lines`; React `BillLines`): quantity, rate, tax and amount; subtotal, GST and total in the foot.
3. **What we pay** (`.amount-stack`; React `AmountStack`): the bill, what is taken off (debit note, late fee, advance,
   retention), each named with a minus, ending in To pay. Red is never the only sign.
4. **Three-way match** (`.match`; React `Match`): PO, receipt and bill; icon, words and the difference on the discrepancy colour.
   Never orange text alone.
5. **Paper check** (`.doc-check`): the scanned paper beside what it must say; each line ticked or marked as differing; Match or
   Hold.
6. **Ageing** (`.ageing`; React `Ageing`): "Day 86 of 45", a meter and "41 days overdue" or "2 days left". One state per row;
   lateness shows here, not as a second badge.
7. **Vendor pick** (`.vendor-pick`; React `VendorPick`) and **quote grid** (`.quote-grid`; React `QuoteGrid`): L1 is the lowest;
   one pick per item; warnings in words; "n purchase orders".
8. **States** map with no new tokens: Draft; Submitted; review, verify and with CEO are awaiting review; Returned is rejected;
   On hold; To pay is approved; Paid is completed; Cancelled. Reading a scanned bill: Reading (in progress), Read (completed),
   Couldn't read (rejected), Needs check (unverified). Signed delivery note: received or not received; short supply:
   discrepancy. Budgets: caution at 90%, danger over 100%, always in words.
9. **Routes** use the stage tracker (DD-022); stage names come from the app. Long records (bill, order, payment) are pages;
   quick creates are side sheets; dialogs only for short confirmations. Bill desk's route with Procure's match and payment
   breakdown are one pattern.
10. Screens: Bill, Compare quotes.

## Drift corrected
Uppercase buttons, navy active items, colour-only mismatch, overdue and % used, states off the tokens, "₹-53,943", non-tabular
figures, item names in capitals, tables pushing phones sideways.
