---
name: taste-lens
description: "Style pass against the author's editorial taste: quote every adverb propping a weak verb, adjective stack, hedge, AI transition or cliché, corporate-bloat word, filler closer, emoji, bullet run in narrative, and flat opening, then check fixes against a preserve list that protects facts, links, and the author's point. Flags, never scores or proofreads. Use when the user asks to edit, tighten, or do a style pass on a draft before publishing — 'edit my draft', 'tighten this', 'does this read well'. Also runs as a `tessl change review` lens alongside the allergist and guardrails-lens."
---

# Taste lens

Fixes follow the drafting skill's your-words rule, and edited passages go back
through the allergist.

## Stay in your lane

The allergist owns every entry in its allergy list, and reviews for them on
its own. Don't flag or rewrite them here. On a full draft, list any you notice
after the flags as `Left for the allergist: "<quote>"`.

Spelling, typos, and grammar aren't taste flags either. This lens is a style
pass, not a proofread, so leave them out of the report.

## The sentence standard

The bar is a line that lands a truth in the fewest possible words, often with
dark humor or self-awareness. Clean, muscular sentences with no ornament. The
precision is the style.

Positive test: does the piece contain at least one sentence the author would
highlight? Note it when it does. Flag its absence only in long-form.

## Flag checks (quote every hit)

**Sentence level**

- **Adverbs** propping up a weak verb. Pick a better verb.
- **Adjective stacking.** One precise adjective beats three vague ones.
- **Unvaried length.** All fragments, or all compound sentences.
- **Hedges**: "various," "numerous," "myriad," "a number of," "it should be
  noted," "somewhat," "arguably."
- **General where specific was available.** "Various stakeholders" when the
  transcript names who.

**Kill lists** (cut or restructure, never swap in a synonym)

- **AI transitions**: "Moreover," "Furthermore," "Additionally,"
  "Nevertheless," too many "However"s, "While X, Y" openings.
- **AI clichés**: "Let's dive deep," "unlock your potential," "harness the
  power of," "It's important to note," "It's worth mentioning."
- **Corporate bloat**: utilize, facilitate, optimize, implement, strategize,
  synergy, alignment, ecosystem (unless it's actual ecology).
- **Robotic patterns**: a rhetorical question answered in the next breath,
  announcing emphasis ("It's crucial to understand that...").
- **Filler closers**: "Hope this helps," invitations to reach out, "Looking
  forward to your thoughts."

**Paragraph level**

- **Bullets in narrative prose.** Bullets are for reference docs. A story or
  argument gets paragraphs.
- **Emoji**, unless the channel profile allows them.
- **Flat or throat-clearing openings.** Scene-setting before substance.
- **Length without work.** Detail past the point a newcomer needs.

## The preserve list

Flag a fix that damages any of these:

- **Substance**: every fact, number, name, date, and outcome.
- **The author's point**: sharpen the expression, never reshape the argument.
- **Technical accuracy**: a precise ugly term beats a smooth wrong one.
- **Links and references**: all of them.
- **The author's voice**: if the author said it that way in the transcript,
  their wording wins over any rule here.

## Reviewing a diff

Tessl Code Review (`tessl change review`) runs each review lens on its own: in
parallel, read-only, over a diff. In that mode:

- **Scope** to changed lines of prose: Markdown, docs, posts, and other text
  readers see. Skip code, config, tests, and unchanged lines.
- **Anchor** every flag to its file and changed line, and quote the line, so it
  lands as an inline comment.
- **Suggest** the fix in the flag. Don't edit files.
- **Skip** the other lenses' checks entirely. The allergist and the guardrails lens
  review the same diff separately, so there's nothing to leave for them.
- **Report** with the same first line. If no changed line has a hit, that line
  is the whole report.

## Report

The report has a fixed shape, wherever it's saved and whatever else runs
alongside it:

- **First line**, exactly `Taste: pass. Underline sentence: "<quote>"` or
  `Taste: N flags.` No title or section headings before it, and never a score.
- **One bullet per flag**: `- <check name>: "<quoted passage>"`, plus a short
  fix when it isn't obvious.
- **Then**, on a full draft, any `Left for the allergist:` lines.

> Taste: pass. Underline sentence: "…"

> Taste: 3 flags.
> - Adverb propping a verb: "the deploy failed spectacularly"
> - Corporate bloat: "we utilized a sidecar"
> - Bullets in narrative: the three-bullet run in section 2 is a story. Write it as one.
