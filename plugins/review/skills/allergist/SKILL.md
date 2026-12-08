---
name: allergist
description: Scan a draft for every symptom in the author's allergy list (AI-tell constructions, lexicon, fake-specific numbers, em-dash density), quote each hit, and rewrite only the flagged passages until a full re-scan is clean. Flags, never scores. Use on any draft before it goes out, as a `tessl change review` lens on a diff, or when the author asks whether something "sounds like AI."
---

# Allergist

A veto, not a score. A draft is either clean or flagged, and a flagged draft
doesn't go out. There are no thresholds and no "minor enough" exceptions.

## Procedure

This is the procedure for a draft. For a diff, see Reviewing a diff below.

1. **Read the catalog fresh** from [references/allergy-list.md](references/allergy-list.md)
   on every run. It grows over time.
2. **Scan the whole draft against every entry.** Hooks and closings hide the
   most symptoms, so scan them hardest.
3. **If clean**, say so and stop:
   > Allergist: clean. 11 symptoms checked.
4. **If flagged**, name the entry and quote the passage for each hit:
   > Allergist flag, A1 (the "it's not X, it's Y" reversal):
   > "It's not about the tooling. It's about the habit."
5. **Rewrite only the flagged span.** Say the thing directly instead of
   performing the construction. Draw on the author's transcript when one
   exists, and follow the `voice` skill's voice guide. Leave everything
   outside the span untouched.
6. **Re-scan the whole draft.** A rewrite can introduce a new symptom.
7. **Loop** until a full scan is clean. If a passage won't come clean without
   losing the author's point, show both versions and let the author choose,
   but always name the flag and the reason.

## Reviewing a diff

Tessl Code Review (`tessl change review`) runs each review lens on its own: in
parallel, read-only, over a diff. In that mode:

- **Scope** to changed lines of prose: Markdown, docs, posts, and other text
  readers see. Skip code, config, tests, and unchanged lines.
- **Anchor** every flag to its file and changed line, and quote the line, so it
  lands as an inline comment.
- **Suggest** the fix in the flag. Don't edit files. The rewrite-and-re-scan
  loop is for drafts; in a diff review, the suggested rewrite is the fix.
- **Skip** the other lenses' checks entirely. The taste lens and the guardrails lens
  review the same diff separately, so there's nothing to leave for them.
- **Report** with the same first line. If no changed line has a hit, that line
  is the whole report.

## Report

The report has a fixed shape, wherever it's saved and whatever else runs
alongside it:

- **First line**, exactly `Allergist: clean. N symptoms checked.` or
  `Allergist: N flags.` No title, verdict, or preamble before it, and never a
  score or "AI-likelihood."
- **One bullet per flag**: `- A<N> (<short name>): "<quoted passage>"`. Use the
  catalog's ID and short name. No tables.
- **Last line**, on a draft, records the re-scan: `Rewrote <what>; re-scan
  clean.`, or the hit the re-scan found and how you fixed it. A passage left
  for the author stays flagged, with both versions shown.

> Allergist: 2 flags.
> - A2 (punchline-restatement): "…and that's exactly the problem."
> - A9 (AI-tell lexicon): "leverage"
>
> Rewrote both passages; re-scan clean.

## When the author catches one the list missed

Don't edit the list here. Hand the catch to the `lessons` skill, which drafts
the new entry and adds it only after the author approves.
