---
name: dev-edit-lens
description: "Big-picture pass on whether a draft works as a whole: the spine and section order, the promise the opening makes and whether the ending pays it off, the stakes, whether the proof is lived or theory, whether the piece is about the people or the artifact, whether it reads as a field report or a vendor pitch, and how much more development it needs, checked against the interview transcript and the author's editorial identity. Flags, never scores or rewrites. Use when the author asks for a developmental edit, a structure check, or the big picture before polishing: 'dev edit this', 'does this piece work', 'is the structure right', 'what's the piece actually about'. Not for a general review, fact-check, or argument check; that's guardrails-lens. When the drafting loop hands a finished draft to review, it runs first. Drafts only: not a `tessl change review` lens."
---

# Dev-edit lens

Does the piece work? Sentence polish waits. In the drafting loop's review this
lens goes first, because a section that moves or goes makes every sentence fix
in it wasted work. It produces a findings report and never rewrites. The
drafter fixes each finding under the your-words rule.

## When it runs

- **Asked for by name or for a developmental edit.** Run it.
- **The drafting loop hands off a finished draft.** Run it first.
- **The author asked for another lens** (a review, a fact-check, an argument
  check, a style pass, an AI-tell scan). Don't run this one. Run the lens they
  asked for, in its own report format. If the piece looks structurally broken,
  that lens can suggest a dev edit as its last line.

## Read first

- The draft and its target channel.
- The piece's brief, if it has one. Its Reader, Angle, and Non-goals fields
  outrank the general audience for this piece.
- The interview transcript the draft came from. The transcript is the yardstick
  for stakes, payoff, and evidence: what the author said on the record is what
  the piece can claim.
- From the `voice` skill: the editorial identity, the profile for the target
  channel, and the content lessons. Every lesson in the `structure` and
  `evidence` categories applies here.

No transcript? Run the lens anyway, but evidence and stakes findings become
questions for the author instead of pointers into the transcript.

## Not this lens's job

- **The allergist** owns its allergy list. That includes the fortune-cookie
  close (A5) and fake-specific numbers (A10).
- **The taste lens** owns word- and sentence-level style, including a flat or
  throat-clearing first line.
- **`guardrails-lens`** owns line-level problems: an individual claim missing
  its source or so-what (Pass 1), straw men, false binaries, and inflated
  stakes (Pass 2), and a meandering intro, sentimental conclusion, or
  abandoned metaphor (Pass 3).

This lens looks at the whole piece. A single bad sentence is someone else's
finding. Stakes that are missing from the piece are this lens's. Stakes
overstated in one line are guardrails'.

## The checks

Apply the ones that fit. An agent profile doesn't need argument scrutiny, and
a Bluesky post has no section order.

**1. The pitch test.** Write a one-sentence pitch of the piece as it reads
end to end. Next to it, put the author's own pitch: the unguarded position in
the transcript, or the closing-move line the author liked. Flag any gap. When
they differ, the draft has usually drifted away from what the author meant, so
the transcript wins. If the piece has become something better than the
interview, say so and let the author choose.

**2. The spine.** Summarize each section, or each paragraph cluster in an
essay with no headers, in one sentence. Flag anything that doesn't serve its
section's sentence: a strong line that belongs somewhere else, padding, or two
arguments tangled together. Then check the order. Name the closest shape for
the channel from the channel profile (worldview essay, argument essay, agent
profile, the LinkedIn five-beat post). Flag a missing or misplaced beat only
when it costs the reader something. The shapes describe what has worked. They
aren't templates to force on a draft.

**3. People, not artifact.** Is the piece about the project, or about what
the project proves? The editorial identity keeps the center on the people:
the practice that changed, the team's reaction, the operating model. Flag a draft that
spends its length on the tool and never reaches what it means for the reader.

**4. Stakes.** Can the intended reader tell why this matters to them? Take
the reader from the brief when there is one, otherwise from the editorial
identity's audience. Then ask
whether the author's own stakes are on the page: the tension or insecurity
that makes it lived rather than theoretical. When stakes are thin, look in the
transcript first. The Gross and Stern seats usually got them on the record.
Point to where they are: who asked, and what. If the transcript has nothing, write
the finding as a question for the author.

**5. Proof.** For each load-bearing claim, ask what backs it.

| Backing | Verdict |
|---|---|
| Something the author lived, on the record in the transcript | Strong |
| A named person, company, or source, credited by role | Strong |
| A number the author owns ("I built my first team in 2004") | Strong |
| A claim outside the author's experience, labeled as such ("from the docs," "my guess") | Fine. Calibrated confidence is the voice |
| A claim resting only on confident tone | Flag |
| A worldview argument with no lived anchor anywhere | Flag as theory-only |

The voice drifts toward theory, so the last row is the most common finding.
The fix is almost always a story the interview already collected. Point to it.

**6. Frame before proof.** Does the reader have the frame to interpret this
proof yet? Artifact stories land after the worldview that explains them. Flag
proof that arrives before its frame. Note when the frame lives in an earlier
published piece the draft could link instead of re-arguing.

**7. Promise and payoff.** What does the opening promise? Does the ending
deliver that promise, or a different one? The author's closes hand the reader
an obligation earned by the argument. Flag a close that lands on a claim the
body never argued, or that leaves the opening's promise hanging.

**8. Field report, not pitch.** The author works at Tessl, and what he writes
here is his, not Tessl's. Read the piece as a skeptical engineering leader
would: does it report what happened, or sell something? Flag:

- Tessl, or the category Tessl sells into, presented as the answer rather than
  as where the author saw something happen.
- Outcomes stated without the cost, the tradeoff, or the part that didn't
  work.
- A close that steers the reader toward a product or a purchase instead of a
  practice.
- Tessl mentioned without a disclosure, or a disclosure that does the pitching
  itself.

A pitch usually covers for missing material. Where the transcript has the
failure, the friction, or the team's reaction, the piece reads as a field
report. Where it doesn't, vendor confidence fills the gap. So a pitch finding
is almost always a pull or an ask, and it counts toward the development
verdict below.

## Fixes follow the your-words rule

A suggested fix is one of four things:

- **Move**: reorder sections or paragraphs.
- **Cut**: the paragraph, section, or tangent.
- **Pull**: transcript material the draft left out, cited the way the author
  would remember it: who asked and what about ("what you told Stern when he
  asked how much you were actually reading"). Never a question number.
- **Ask**: a question for the author when the transcript can't fix it.

Never write replacement prose. A structural gap with no material behind it
becomes a `[GAP: …]` question, the same as in drafting.

## Logging

For each finding, record the check, the location (section or paragraph
number), what's wrong in one sentence, and the fix as a move, cut, pull, or
ask.

A recurring structural failure the lens has no check for goes under
**Watch-items** at the bottom. Hand watch-items to the `lessons` skill. Never
edit this file or the voice files from here.

## Development verdict

End the findings with how much more development the piece needs. This isn't
a score. It names the next step.

- **Holds.** No moves or cuts. Hand it to the `allergist`.
- **Revise.** The fixes are moves, cuts, and pulls. The material is already in
  the transcript, and the drafter can make them now.
- **Develop.** The piece needs material the transcript doesn't have. Asks
  outnumber pulls, the proof is theory-only, the pitch test shows the draft
  became a different piece, or the field-report check found the piece selling
  to cover for missing material. Name what to go back for: another interview
  session and the seat that should lead it, or a `research` brief when the
  author watched the topic rather than lived it.

## Drafts only

This lens judges the whole piece, so it doesn't run as a `tessl change review`
lens over a diff. A changed paragraph can't show whether the spine holds or
the ending pays off the opening. When a diff review turns up structural
trouble, run this lens on the full draft.

## Report

- **First line**, exactly `Dev edit: holds. Watch-items: none.`, or
  `Dev edit: revise, N flags.` or `Dev edit: develop, N flags.`, with no title
  or preamble before it.
- **Then the pitch comparison**, then the findings in the order to fix them:
  moves and cuts first, then pulls, then asks.
- **For develop**, end the findings with what to go back for.
- **Last line**, exactly `Watch-items: none` or `Watch-items:` and the items.

> Dev edit: holds. Watch-items: none.

> Dev edit: revise, 3 flags.
>
> **Pitch**: the draft argues that good engineering practice was always
> partly fashion. When Klein asked which of your two claims the post is
> about, you said "this post is about not being the loop." The draft drifted
> to the other claim.
>
> - People, not artifact (¶2–5): four paragraphs on the eval scores, none on
>   what your days looked like. Pull the sixteen-windows day you walked
>   Terkel through. Cut ¶4.
> - Proof, theory-only (¶7): "nobody was really judging the work" has no
>   lived anchor. Pull your answer when Stern asked how much you were
>   actually reading.
> - Promise and payoff (close): the opening promises to say what changed and
>   the close recommends a plugin. Ask: was the plugin the point, or a second
>   piece?
>
> Watch-items: none

What comes next depends on the verdict:

- **Holds.** Hand off to the `allergist`, then `taste-lens`, then
  `guardrails-lens`.
- **Revise.** Recommend making the moves and cuts before the sentence lenses
  run.
- **Develop.** Recommend holding the sentence lenses until the new material is
  in, since they'd polish prose that's about to change.

These are recommendations to the author. The verdict never cancels a lens the
author asked for, and this report never stands in for another lens's report.
