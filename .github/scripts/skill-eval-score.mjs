#!/usr/bin/env node
// Decides whether a plugin's skill eval passed, from the `tessl eval view --json`
// reports the eval job collected.
//
// The eval runs the variants in evals/model-matrix.json: for each model, a
// `<model>-skill` variant with the plugin as context and a `<model>-baseline`
// variant without it. Each skill variant must average at least MIN_SCORE
// across scenarios, and must beat its own model's baseline by at least
// MIN_LIFT over the scenarios both scored. A run without variants has one
// skill variant compared against `baseline`, which still works.
//
// A skill variant with no score on some scenario fails, since the gate would
// otherwise pass on partial evidence; re-run the job. A missing baseline
// score only drops that scenario from the lift. Prints a Markdown summary for
// the job summary and exits 1 on failure.
//
// Usage: skill-eval-score.mjs <plugin-dir> <view.json>...
// Environment:
//   MIN_SCORE  lowest acceptable mean score for a skill variant, 0-100 (default 80)
//   MIN_LIFT   lowest acceptable lift over the baseline, in points (default 0)

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const BASELINE = 'baseline';
const BASELINE_SUFFIX = '-baseline';
const SKILL_SUFFIX = '-skill';

function mean(values) {
  return values.length === 0 ? null : values.reduce((sum, v) => sum + v, 0) / values.length;
}

function round(value) {
  return value === null ? null : Math.round(value * 10) / 10;
}

/** Mean score per variant for each scenario of one eval view report. */
export function scenarioScores(view) {
  const attributes = view?.data?.attributes ?? {};
  return (attributes.scenarios ?? []).map((scenario) => {
    const variants = {};
    for (const solution of scenario.solutions ?? []) {
      const scores = (solution.runs ?? []).map((run) => run.score).filter((s) => typeof s === 'number');
      (variants[solution.variant] ??= []).push(...scores);
    }
    return {
      name: scenario.shortDescription || scenario.path || scenario.id,
      variants: Object.fromEntries(Object.entries(variants).map(([label, s]) => [label, mean(s)])),
    };
  });
}

const isBaseline = (label) => label === BASELINE || label.endsWith(BASELINE_SUFFIX);

/** The baseline a skill variant is compared against, or null when there is none. */
export function baselineFor(label, labels) {
  if (label.endsWith(SKILL_SUFFIX)) {
    const paired = `${label.slice(0, -SKILL_SUFFIX.length)}${BASELINE_SUFFIX}`;
    if (labels.includes(paired)) return paired;
  }
  return labels.includes(BASELINE) ? BASELINE : null;
}

/** Each skill variant's mean, its baseline's mean, the lift, and whether it passes. */
export function evaluate(scenarios, { minScore, minLift }) {
  const labels = [...new Set(scenarios.flatMap((s) => Object.keys(s.variants)))];
  const has = (s, label) => typeof s.variants[label] === 'number';
  const variants = labels
    .filter((label) => !isBaseline(label))
    .sort()
    .map((label) => {
      const base = baselineFor(label, labels);
      const scored = scenarios.filter((s) => has(s, label));
      const missing = scenarios.filter((s) => !has(s, label)).map((s) => s.name);
      const score = round(mean(scored.map((s) => s.variants[label])));
      const baseline = base === null ? null : round(mean(scenarios.filter((s) => has(s, base)).map((s) => s.variants[base])));
      const paired = base === null ? [] : scored.filter((s) => has(s, base));
      const lift = paired.length === 0 ? null : round(mean(paired.map((s) => s.variants[label] - s.variants[base])));
      const problems = [];
      if (missing.length > 0) problems.push(`no score for ${missing.join(', ')} (re-run the job)`);
      if (score !== null && score < minScore) problems.push(`mean ${score}% is below ${minScore}%`);
      if (lift !== null && lift < minLift) problems.push(`lift ${lift} is below ${minLift}`);
      return { label, base, score, baseline, lift, problems };
    });
  if (variants.length === 0) {
    return { variants, passed: false, problems: ['no skill variant was scored'] };
  }
  const problems = variants.flatMap((v) => v.problems.map((p) => `${v.label}: ${p}`));
  return { variants, passed: problems.length === 0, problems };
}

function percent(value) {
  return typeof value === 'number' ? `${value}%` : 'n/a';
}

export function render(pluginDir, result, scenarios) {
  const lines = [`### \`${pluginDir}\`: ${result.passed ? 'passed' : 'failed'}`, ''];
  lines.push('| Variant | With plugin | Baseline | Lift |', '| --- | ---: | ---: | ---: |');
  for (const v of result.variants) {
    const lift = v.lift === null ? 'n/a' : `${v.lift > 0 ? '+' : ''}${v.lift}`;
    lines.push(`| ${v.label} | ${percent(v.score)} | ${percent(v.baseline)} | ${lift} |`);
  }
  lines.push('');
  const labels = result.variants.flatMap((v) => (v.base ? [v.label, v.base] : [v.label]));
  if (scenarios.length > 0) {
    lines.push(`| Scenario | ${labels.join(' | ')} |`, `| --- | ${labels.map(() => '---:').join(' | ')} |`);
    for (const s of scenarios) {
      const name = String(s.name).replaceAll('|', '\\|').replaceAll('\n', ' ');
      lines.push(`| ${name} | ${labels.map((l) => percent(round(s.variants[l] ?? null))).join(' | ')} |`);
    }
    lines.push('');
  }
  if (!result.passed) lines.push(`Failed: ${result.problems.join('; ')}`, '');
  return lines.join('\n');
}

function threshold(name, fallback) {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isFinite(value)) throw new Error(`${name} must be a number`);
  return value;
}

function main(argv) {
  const [pluginDir, ...files] = argv;
  if (!pluginDir || files.length === 0) {
    console.error('Usage: skill-eval-score.mjs <plugin-dir> <view.json>...');
    return 2;
  }
  const scenarios = files.flatMap((file) => scenarioScores(JSON.parse(readFileSync(file, 'utf8'))));
  const result = evaluate(scenarios, { minScore: threshold('MIN_SCORE', 80), minLift: threshold('MIN_LIFT', 0) });
  console.log(render(pluginDir, result, scenarios));
  return result.passed ? 0 : 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exitCode = main(process.argv.slice(2));
}
