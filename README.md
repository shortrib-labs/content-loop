# content-loop

The writing loop that worked by hand, packaged as Claude Code skills:
**mirror → interview → draft → review**, with the author's voice files
underneath and a small lessons loop that grows them.

This is what survived from `shortrib-labs/content-machine`. The scheduled
engines, scoring, Slack mechanics, and auto-publishing are gone.

## Plugins

| Plugin | Skills | What it does |
|---|---|---|
| `voice` | `voice`, `lessons` | Voice guide, style guide, editorial identity, channel profiles, content lessons. `lessons` compares what you published against the draft and proposes new lessons and allergy entries. |
| `mirror` | `mirror` | Reads 90 days of daily notes, one hop of links (calls read with speaker awareness), and Readwise; clusters by the underlying question; remembers past runs so returning themes stand out; flags matching unpublished drafts. |
| `drafting` | `research`, `interview`, `drafting` | Optional brief, then the six-persona interview that turns beliefs into stories, then a draft built only from your words. |
| `review` | `dev-edit-lens`, `allergist`, `taste-lens`, `guardrails-lens` | Review lenses that flag without scoring. `dev-edit-lens` runs when asked for, and first when the drafting loop hands off a draft. The other three also run in parallel as `tessl change review` lenses on a diff. The allergist owns the allergy list. |

## Install

The plugins are published to the [Tessl](https://tessl.io) registry. Install
all four globally, since the loop isn't tied to one repository:

```
tessl install -g shortrib-labs/voice shortrib-labs/mirror shortrib-labs/drafting shortrib-labs/review
```

Drop `-g` to install into the current project instead. Add `@<version>` to
pin a release.

The repository is also a Claude Code plugin marketplace
(`/plugin marketplace add shortrib-labs/content-loop`), which tracks `main`
rather than published releases.

## Skill reviews

Every PR that touches a `SKILL.md` gets a Tessl skill review
(`.github/workflows/skill-review.yml`) against the Shortrib Labs org. The
results show up as a PR comment and under **Assessments** in Tessl.

To raise a low score:

```
tessl review fix plugins/<plugin>/skills/<skill> --workspace shortrib-labs
```

`fail-threshold` is 0 while the baseline settles. Raise it to gate merges.

[`docs/tessl-skill-review.pdf`](docs/tessl-skill-review.pdf) is a one-page
guide to setting this up, and
[`docs/guardrails-lens-demo.mp4`](docs/guardrails-lens-demo.mp4) shows the
loop end to end on `guardrails-lens`.

## Skill evals

Evals run in the merge queue, once per merge rather than on every push. When a
merge changes a skill in a plugin that has eval scenarios
(`plugins/<plugin>/evals/*/task.md`), `.github/workflows/skill-eval.yml` runs
`tessl eval run` on that plugin with every variant in `evals/model-matrix.json`:
Opus 5.5 and Sonnet 5.5 in Claude Code, GPT-6.2 Astra and GPT-6.1 Terra in
Codex, each with and without the plugin. The merge fails if any model averages
below 80% with the plugin, or scores lower with it than without. Scores land in each Eval job's
summary, and the full reports are attached to the run as artifacts. A plugin
with no scenarios isn't evaluated.

`skill-eval-gate` and `validate` are the required checks, set in the
repository ruleset for `main` along with the merge queue.

## Releases

A merge to `main` publishes each changed plugin to the Tessl registry
(`.github/workflows/publish-plugin.yml`), tags it `<plugin>-v<version>`, and
waits for registry moderation. A `release:major`, `release:minor`,
`release:patch`, or `release:none` label on the PR picks the bump. A PR that
changes `plugins/<name>/` needs exactly one, and `validate` fails without it.

The version comes from the registry's latest plus the bump, so neither
manifest carries a real one. `.tessl-plugin/plugin.json` holds the placeholder
`0.0.0`. `.claude-plugin/plugin.json` has no `version`, so Claude Code uses the
commit SHA and marketplace users pick up every change.

To publish by hand, run the **Publish plugin** workflow, or dry-run locally:

```
DRY_RUN=true scripts/publish-plugins.sh plugins/<plugin> patch
```

## License and disclosures

MIT. See [LICENSE](LICENSE).

- **Adapted work.** `guardrails-lens` and `dev-edit-lens` are adapted from
  the `guardrails` and `dev-edit` skills in Katie Parrott's
  [draft-review-kit](https://github.com/EveryInc/draft-review-kit) (MIT). Her notice ships with the plugin in
  [`plugins/review/NOTICE.md`](plugins/review/NOTICE.md).
- **Interview personas.** The six interviewers in `interview` (Studs Terkel,
  Adam Gordon Bell, Ezra Klein, Howard Stern, Terry Gross, Jad Abumrad) are
  characterizations drawn from their public work. None of them is affiliated
  with or endorses this project.
- **Voice files.** The `voice` plugin describes my writing voice. It was
  derived from my published essays and from my own side of work calls. The
  quotes in it are mine.
- **AI assistance.** These skills were written and are maintained with
  Claude Code.
- **Employer.** I work at Tessl, and this repository uses Tessl's skill
  review. It's a personal Shortrib Labs project, not a Tessl product.
