// The README's benchmark badges: one shields.io endpoint file per platform, built
// with the site from the newest CI run there (https://shields.io/badges/endpoint-badge).
import type { RunSummary } from './report.ts';

export interface Badge {
  schemaVersion: 1;
  label: string;
  message: string;
  color: string;
}

const PLATFORMS: Record<string, string> = {
  'linux-x64': 'Linux x64',
  'linux-arm64': 'Linux arm64',
  'darwin-arm64': 'macOS arm64',
  'win32-x64': 'Windows x64',
  'win32-arm64': 'Windows arm64',
};

/** The default corpus project: other projects run by hand only, so mixing them in would make the badges jump. */
const PROJECT = 'vite';

/**
 * Per platform, the fastest checker that reports the reference's diagnostics, its
 * speedup over the reference, and the day it was measured, since a runner can miss a run.
 */
export function platformBadges(runs: RunSummary[]): Record<string, Badge> {
  const badges: Record<string, Badge> = {};
  for (const [platform, label] of Object.entries(PLATFORMS)) {
    const latest = runs
      .filter(r => r.source.kind === 'ci' && r.label === PROJECT && r.machine.platform === platform && r.settings.some(s => s.threads === 'default'))
      .sort((a, b) => b.date.localeCompare(a.date))[0];
    if (!latest) continue;
    const agrees = new Set(latest.parity.filter(p => p.differs === 0 && p.failed === 0).map(p => p.id));
    const fastest = latest.settings
      .find(s => s.threads === 'default')!
      .checkers.filter(c => agrees.has(c.id))
      .sort((a, b) => a.median - b.median)[0];
    if (!fastest) continue;
    const day = new Date(latest.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    badges[platform] = { schemaVersion: 1, label, message: `${fastest.family} ${fastest.speedup.toFixed(1)}×, ${day}`, color: 'blue' };
  }
  return badges;
}
