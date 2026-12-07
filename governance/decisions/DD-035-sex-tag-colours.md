---
id: DD-035
title: Sex tags are pink and blue with dark letters; the mortality tag stays deep red
status: accepted
accepted: 2026-12-07 (System Owner)
date: 2026-12-07
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.20 }
---

# DD-035 · Sex tag colours

## Context
The female tag was a brick red (`--hue-coral-ink`, #A02104) and the male tag a dark teal-blue (`--hue-sky-ink`, #004E60),
both with white letters. The female red sat close to the danger red of the mortality tag, so a female tag could read as an
alert. The System Owner asked for blue and pink, with the female pink taken as a lighter step of the Error scale. Three
pairs were sketched on the Animal card in light and dark (`references-private/explorations/sex-tags/`, not part of the
system): Error and Info at steps 300, 200 and 400. On 7 December 2026 the System Owner chose **300**.

## Decision
1. **Female is pink, male is blue.** On the solid tag (animal card, record card, table thumbnail): female `--scale-error-300`
   (#F99196) with a `--scale-error-900` letter, male `--scale-info-300` (#8DD1E8) with a `--scale-info-900` letter. The two
   come from the same step of their scales so the tags carry equal weight. The pink and blue are the same in light and
   dark, because the solid tag sits on photographs.
2. **Dark letters, not white.** White fails on these fills; the dark letters reach 8.2:1 and 10.1:1.
3. **The small tag in lists** (letter on a soft fill) follows: Error 700 on Error 100 and Info 700 on Info 100 in light,
   Error 200 on Error 900 and Info 200 on Info 900 in dark.
4. **The mortality tag stays deep red with a white letter in every mode** (`--color-sex-mortality-solid`, red 40, #BD0538).
   It used `--color-danger-solid`, which turns a light pinkish red in dark mode (#FF8790) and would have been hard to
   tell from the female pink.
5. **Unchanged:** undetermined (amber), indeterminate (teal) and group (navy) tags; the letter always carries the meaning,
   never colour alone; cards are never tinted by sex (DD-018).
6. Ten new semantic tokens, `--color-sex-{female,male}-{solid,on-solid,soft,text}` and
   `--color-sex-mortality-{solid,on-solid}`: 973 tokens. The contrast gate checks each letter on its fill in all four
   modes. React Native: `roles.sex.M` and `roles.sex.F` carry the new colours and `roles.sex.mortality` is new.

## Not chosen
Step 200 (fades against pale photographs) and step 400 (drifts back towards the warning red). A new pink colour family:
not needed, the Error scale already has the pink.

## Consequences
Every screen that shows an animal's sex changes colour with the release; no markup changes. Products that hard-coded the
old tag colours should move to the tokens or the React Native roles.
