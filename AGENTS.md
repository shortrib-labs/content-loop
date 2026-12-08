# Agent instructions

## Releases

- Don't edit `version` in `.tessl-plugin/plugin.json` (it stays `0.0.0`) or add one to `.claude-plugin/plugin.json`. The publish workflow computes the version from the Tessl registry.
- A PR that changes files under `plugins/<name>/` needs exactly one of `release:major`, `release:minor`, `release:patch`, `release:none`. Major is for removed or renamed skills or changed behavior people rely on, minor for new skills or capabilities, patch for fixes and wording, none for changes users of the published plugin wouldn't notice (evals only, manifest metadata). Post a PR comment saying why you chose it. If a human changed the label, leave it alone.

## Skill evals

- Evals run in the merge queue, not on PR pushes. Don't run `tessl eval run` locally just to report scores.
- If a merge leaves the queue because the eval failed, read the Eval job summary for the scores before changing the skill.
- `evals/model-matrix.json` lists the models the gate holds to the bar. Every model needs a `<model>-skill` variant and a `<model>-baseline` variant with `"fixtures": {"context": null}`. Each added model adds two variants to every eval run, which costs credits.
