---
name: guardrails-lens
description: "Argument and evidence check: scan a draft in three passes, clarity and evidence gaps, then argument problems (straw men, false binaries, AI determinism, stakes inflation), then structural mechanics, logging each finding with location, verbatim line, diagnosis, and suggested fix. Flags, never scores. Use when the user asks to review, fact-check, tighten, or edit a draft before publishing — 'review my writing', 'edit my essay', 'argument check'. Also runs as a `tessl change review` lens alongside the allergist and taste-lens."
---

# Guardrails lens

The substantive editorial layer. It pairs with the `allergist` and
`taste-lens`, which cover AI tells and word-level style, and produces a
findings report. It flags and never rewrites the
whole draft. The drafter fixes each finding under the your-words rule.

## Not this lens's job

The allergist owns its allergy list (reversals, redirects, fortune-cookie
closes, pseudo-Q&A, "Maybe" anaphora, the lexicon, unsourced numbers). The
taste lens owns hedges, filler, and word-level style. Don't log or count
those. On a full draft, note any once at the end as `Left for the allergist:
"<quote>"` (or for the taste lens).

## Pass 1: Clarity and evidence

- **Missing why or so-what.** A claim that leaves the reader to infer the
  mechanism or stakes. Put the reason on the same beat as the claim.
- **Missing specifics.** A load-bearing abstraction with no instance, or a
  number with no comparison. One example per abstraction, one anchor per
  number.
- **Unidentified people, companies, or terms.** Gloss them on first mention.
- **Attribution gaps.** Claims and quotes with no source. Attribute them, or
  narrow the claim to the author's own experience, which is usually available
  and stronger.
- **Placeholders shipped forward**: `TK`, `[link]`, `[GAP: …]`, half-filled
  templates.
- **Jargon without translation.** Define it on first use or say it plainly.
- **Tool instead of category.** Lead with the kind of tool. Name the product
  only when its identity matters.
- **Muddy connective logic.** Items grouped with the relationship left unstated.

## Pass 2: Argument

- **Straw man.** The opposing view stated weaker than its holders state it.
  The interview's Klein seat usually captured the real version. Use it.
  Read the whole piece before flagging: a rebuttal to the strong version
  often lands later, usually in the close. Flag only when nothing in the
  piece answers it.
- **False binary.** Two options where the reader can name a third.
- **AI determinism.** "AI will inevitably..." Claim what the author has seen
  tools do, not what tools will decide.
- **False universality.** "Everyone knows," "every team eventually." Scope it
  to the cases observed.
- **Technical intimidation.** Complexity used to win rather than explain.
- **Stakes inflation.** Urgency escalated past what the story supports.

## Pass 3: Structure

- **Meandering intro.** The piece circles before it lands.
- **Sentimental conclusion.** An ending that swells into unearned uplift. End
  on the last real thing.
- **Metaphor without payoff.** An image introduced and abandoned, or
  stretched past what it can carry.

## Logging

Make three full passes and log them as three sections, **Pass 1: Clarity and
evidence**, **Pass 2: Argument**, **Pass 3: Structure**, holding this lens's
findings only. Every finding records all five fields: check name, location
(¶4, or file and line in a diff), the line quoted verbatim, a one-sentence
diagnosis, and a suggested fix.

A recurring failure with no home in this lens or the allergy list goes under
**Watch-items** at the bottom. Hand watch-items to the `lessons` skill. Never
edit this file or the allergy list from here.

## Reviewing a diff

Tessl Code Review (`tessl change review`) runs each review lens on its own: in
parallel, read-only, over a diff. In that mode:

- **Scope** to changed lines of prose: Markdown, docs, posts, and other text
  readers see. Skip code, config, tests, and unchanged lines.
- **Anchor** every flag to its file and changed line, and quote the line, so it
  lands as an inline comment.
- **Suggest** the fix in the flag. Don't edit files.
- **Skip** the other lenses' checks entirely. They review the diff separately.
- **Report** in the shape below. With no hits, the first line is the report.

## Report

- **First line**, exactly `Guardrails: clean. Watch-items: none.` or
  `Guardrails: N flags.`, with no title or preamble before it.
- **Under 10 findings**, list each under its pass heading.
- **10 or more**, don't list them. Give counts per pass, the top three
  patterns, and a recommendation to revise structure before line edits.
- **Last line**, exactly `Watch-items: none` or `Watch-items:` and the items.

> Guardrails: clean. Watch-items: none.

> Guardrails: 2 flags.
>
> **Clarity/evidence**
> - Missing so-what (¶3): "We moved the queue to its own node pool." The reader can't tell why this was the hard call. Fix: one sentence on what staying put was costing.
>
> **Argument**
> - False universality (¶7): "every platform team ends up here." Scope it to the teams you watched.
>
> Watch-items: none
