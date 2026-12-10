/* eslint-disable @next/next/feature-best-practice */
import type { ReactNode } from "react";
import { AWARENESS_MODULES_KIDS } from "../lib/awareness/data/awareness-modules-kids";
import { AWARENESS_MODULES_TEENS } from "../lib/awareness/data/awareness-modules-teens";
import { AWARENESS_MODULES_PRO } from "../lib/awareness/data/awareness-modules-pro";
import { AWARENESS_MODULES_AWARE } from "../lib/awareness/data/awareness-modules-aware";

interface ModuleInfo {
  code: string;
  titleEn: string;
  titleAm: string;
  summaryEn: string;
  summaryAm: string;
  durationMin: number;
  topic: string;
  audience: string;
}

const MODULES_BY_AUDIENCE = {
  KIDS: AWARENESS_MODULES_KIDS.map((m) => ({
    code: m.code,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    topic: m.topic,
    audience: m.audience,
  })) as ModuleInfo[],
  TEENS: AWARENESS_MODULES_TEENS.map((m) => ({
    code: m.code,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    topic: m.topic,
    audience: m.audience,
  })) as ModuleInfo[],
  PRO: AWARENESS_MODULES_PRO.map((m) => ({
    code: m.code,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    topic: m.topic,
    audience: m.audience,
  })) as ModuleInfo[],
  AWARE: AWARENESS_MODULES_AWARE.map((m) => ({
    code: m.code,
    titleEn: m.titleEn,
    titleAm: m.titleAm,
    summaryEn: m.summaryEn,
    summaryAm: m.summaryAm,
    durationMin: m.durationMin,
    topic: m.topic,
    audience: m.audience,
  })) as ModuleInfo[],
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background p-4">
      <h1 className="text-2xl font-bold mb-6">
        Adwa Cyber — Awareness Platform
      </h1>
      <p className="text-muted- mb-8">
        Cyber-safety curriculum for Ethiopian audiences — Amharic first, English
        toggle
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {["KIDS", "TEENS", "PRO", "AWARE"].map((audience) => (
          <div
            key={audience}
            className="border rounded-lg p-4 hover:border-blue-500 transition-colors"
          >
            <h2 className="text-xl font-semibold mb-3">
              {audience} Module
            </h2>
            <p className="text-sm text-muted- mb-2">
              {MODULES_BY_AUDIENCE[audience].length} modules available
            </p>
            <ul className="space-y-1 text-sm">
              {MODULES_BY_AUDIENCE[audience].map((mod) => (
                <li key={mod.code} className="hover:underline">
                  {mod.code}: {mod.titleAm}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}