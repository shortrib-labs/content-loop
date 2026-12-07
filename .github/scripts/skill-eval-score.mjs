#!/usr/bin/env node
// Decides whether a plugin's skill eval passed, from the `tessl eval view --json`
// reports the eval job collected. Each non-baseline variant (the run with the
// plugin's skills as context) must reach MIN_SCORE on average across scenarios,
// and must not score below the baseline (no skills) over the scenarios both
// scored. Prints a Markdown summary for the job summary and exits 1 on failure.
//
// Usage: skill-eval-score.mjs <plugin-dir> <view.json>...
// Environment:
//   MIN_SCORE  lowest acceptable mean score for a skill variant, 0-100 (default 80)
//   MIN_LIFT   lowest acceptable lift over the baseline, in points (default 0)

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const BASELINE = 'baseline';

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

/** Overall mean and lift over baseline for each skill variant, and whether it passes. */
export function evaluate(scenarios, { minScore, minLift }) {
  const labels = [...new Set(scenarios.flatMap((s) => Object.keys(s.variants)))].filter((l) => l !== BASELINE);
  const scored = (label) => scenarios.filter((s) => typeof s.variants[label] === 'number');
  const baseline = round(mean(scored(BASELINE).map((s) => s.variants[BASELINE])));
  const variants = labels.map((label) => {
    const score = round(mean(scored(label).map((s) => s.variants[label])));
    const paired = scored(label).filter((s) => typeof s.variants[BASELINE] === 'number');
    const lift = paired.length === 0 ? null : round(mean(paired.map((s) => s.variants[label] - s.variants[BASELINE])));
    const problems = [];
    if (score === null) problems.push('no scores');
    else if (score < minScore) problems.push(`mean ${score}% is below ${minScore}%`);
    if (lift !== null && lift < minLift) problems.push(`lift ${lift} is below ${minLift}`);
    return { label, score, lift, problems };
  });
  if (variants.length === 0) {
    return { baseline, variants, passed: false, problems: ['no skill variant was scored'] };
  }
  const problems = variants.flatMap((v) => v.problems.map((p) => `${v.label}: ${p}`));
  return { baseline, variants, passed: problems.length === 0, problems };
}

function percent(value) {
  return typeof value === 'number' ? `${value}%` : 'n/a';
}

export function render(pluginDir, result, scenarios) {
  const lines = [`### \`${pluginDir}\`: ${result.passed ? 'passed' : 'failed'}`, ''];
  lines.push('| Variant | Mean score | Lift over baseline |', '| --- | ---: | ---: |');
  lines.push(`| baseline | ${percent(result.baseline)} | |`);
  for (const v of result.variants) {
    const lift = v.lift === null ? 'n/a' : `${v.lift > 0 ? '+' : ''}${v.lift}`;
    lines.push(`| ${v.label} | ${percent(v.score)} | ${lift} |`);
  }
  lines.push('');
  const labels = [BASELINE, ...result.variants.map((v) => v.label)];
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
