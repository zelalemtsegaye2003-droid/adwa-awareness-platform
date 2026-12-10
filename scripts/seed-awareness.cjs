#!/usr/bin/env bun
/**
 * Seed script for the independent Adwa Awareness Platform.
 * Adapted from the original adwa awareness data.
 *
 * Usage: bun run seed:awareness
 *
 * This script persists the module definitions to a JSON file
 * that the LMS engine can load at runtime.
 */

import { AWARENESS_MODULES_KIDS } from "../src/lib/awareness/data/awareness-modules-kids.ts";
import { AWARENESS_MODULES_TEENS } from "../src/lib/awareness/data/awareness-modules-teens.ts";
import { AWARENESS_MODULES_PRO } from "../src/lib/awareness/data/awareness-modules-pro.ts";
import { AWARENESS_MODULES_AWARE } from "../src/lib/awareness/data/awareness-modules-aware.ts";
import { createWriteStream } from "node:fs";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

// Transform module data for persistence
const seedData = {
  generatedAt: new Date().toISOString(),
  version: "0.1.0",
  kidModules: AWARENESS_MODULES_KIDS.map((m) => ({
    code: m.code,
    topic: m.topic,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    gradeBand: m.gradeBand,
    audience: m.audience,
    questionCount: m.questions.length,
    questions: m.questions.map((q) => ({
      promptEn: q.promptEn,
      promptAm: q.promptAm,
      optionsEn: q.optionsEn,
      optionsAm: q.optionsAm,
      answerIdx: q.answerIdx,
      explainEn: q.explainEn,
      explainAm: q.explainAm,
    })),
  })),
  teenModules: AWARENESS_MODULES_TEENS.map((m) => ({
    code: m.code,
    topic: m.topic,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    gradeBand: m.gradeBand,
    audience: m.audience,
    questionCount: m.questions.length,
    questions: m.questions.map((q) => ({
      promptEn: q.promptEn,
      promptAm: q.promptAm,
      optionsEn: q.optionsEn,
      optionsAm: q.optionsAm,
      answerIdx: q.answerIdx,
      explainEn: q.explainEn,
      explainAm: q.explainAm,
    })),
  })),
  proModules: AWARENESS_MODULES_PRO.map((m) => ({
    code: m.code,
    topic: m.topic,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    gradeBand: m.gradeBand,
    audience: m.audience,
    questionCount: m.questions.length,
    questions: m.questions.map((q) => ({
      promptEn: q.promptEn,
      promptAm: q.promptAm,
      optionsEn: q.optionsEn,
      optionsAm: q.optionsAm,
      answerIdx: q.answerIdx,
      explainEn: q.explainEn,
      explainAm: q.explainAm,
    })),
  })),
  awareModules: AWARENESS_MODULES_AWARE.map((m) => ({
    code: m.code,
    topic: m.topic,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    gradeBand: m.gradeBand,
    audience: m.audience,
    questionCount: m.questions.length,
    questions: m.questions.map((q) => ({
      promptEn: q.promptEn,
      promptAm: q.promptAm,
      optionsEn: q.optionsEn,
      optionsAm: q.optionsAm,
      answerIdx: q.answerIdx,
      explainEn: q.explainEn,
      explainAm: q.explainAm,
    })),
  })),
};

// Write to the project's data directory
const outputPath = join("src", "lib", "awareness", "data", "seed-output.json");
const stream = createWriteStream(outputPath);
stream.write(JSON.stringify(seedData, null, 2));
stream.end();

await writeFile(outputPath, JSON.stringify(seedData, null, 2));
console.log(`✅ Awareness seed data written to ${outputPath}`);
console.log(`   - Kids modules: ${AWARENESS_MODULES_KIDS.length}`);
console.log(`   - Teens modules: ${AWARENESS_MODULES_TEENS.length}`);
console.log(`   - Pro modules: ${AWARENESS_MODULES_PRO.length}`);
console.log(`   - Aware modules: ${AWARENESS_MODULES_AWARE.length}`);
console.log(`   - Total questions: ${[
  ...AWARENESS_MODULES_KIDS,
  ...AWARENESS_MODULES_TEENS,
  ...AWARENESS_MODULES_PRO,
  ...AWARENESS_MODULES_AWARE,
].reduce((sum, m) => sum + m.questions.length, 0)}`);