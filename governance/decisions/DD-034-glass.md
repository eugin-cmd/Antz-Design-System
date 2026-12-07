---
id: DD-034
title: Glass is a treatment, not a theme: navigation over moving content and parts on photographs
status: accepted
accepted: 2026-12-06 (System Owner)
date: 2026-12-06
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.20 }
---

# DD-034 · Glass

## Context
The System Owner asked whether a glassmorphic theme is possible. Two versions were sketched on three real screens (home
dashboard, lab dashboard, patient record) in light and dark, with a reduce-transparency fallback
(`references-private/explorations/glass/`, not part of the system):
- **A · Full glass theme:** every surface translucent and blurred over a colour field.
- **B · Glass treatment:** a solid system, with glass only on photographs and on floating navigation.

A looked good on the photo-led home but cost readability and hierarchy on data screens: small labels and table numbers sat
on panels whose tint moved with the content behind them, and cards stopped standing apart. Blur is also costly on
lower-end phones and is not built into React Native. On 6 December 2026 the System Owner chose **B**.

## Decision
1. **Glass marks what floats.** Glass is allowed on navigation over scrolling content (the top bar and the rail, from
   tablet up), on parts placed on photographs (hero figures, chips, labels, buttons on a photo hero) and on floating
   docks (the dock and the quick dock, from tablet up). Phones are solid (point 7). Cards, widgets, tables, forms, sheets, dialogs, charts and long
   text stay solid. No glass on glass.
2. **Glass navigation is opt-in:** `.shell--glass` on the shell. The top bar becomes glass and content scrolls under it,
   and the rail floats as a glass panel from tablet up.
3. **A stronger glass colour for text:** `--color-glass-strong` (80% white in light, 82% night in dark, from new alpha
   primitives) keeps text and secondary text at 4.5:1 or more **composited over black and over white**, in every mode. The
   build's contrast gate now checks translucent backgrounds at that worst case (until now it skipped them). Muted text and
   accent text are not placed straight on glass; a selected item keeps its solid soft pill. `--color-glass` stays for
   decoration over known backgrounds.
4. **Solid fallbacks:** reduce transparency (the OS setting `prefers-reduced-transparency`, or `data-transparency="reduce"`
   on any ancestor, so an app can offer it as a setting), high contrast (the glass colour resolves to a solid surface) and
   browsers without backdrop blur all get solid surfaces.
5. **React Native:** the glass colours ship in the theme. Phone apps use solid navigation and no blur view (point 7);
   tablet apps may use a blur view where the device supports it, and solid colours otherwise.
6. Docs: Foundations › Glass; Screens › Lab dashboard and Patient record with glass navigation. Three new tokens (two
   primitives, one semantic): 963 tokens.
7. **Phones stay solid** (amendment, 7 December 2026, System Owner): under 600px nothing blurs over scrolling content.
   Backdrop blur is redrawn on every scroll frame and slows lower-end phones. Glass navigation keeps its layout there
   (content under the top bar, the floating tab bar pill) on `--color-surface-raised`, and the dock, the quick dock and the
   folded home header (DD-011, released as glass in 1.2.0-beta.14) are solid on phones too. Glass parts on photographs are
   unaffected: the photo behind them does not move. Teams change nothing; the stylesheet does it by width.

## Not chosen
A full glass theme (A). It can be reconsidered for photo-led surfaces only, as a separate decision.
