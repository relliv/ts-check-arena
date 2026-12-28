import { describe, expect, it } from 'vitest';
import { platformBadges } from '../src/lib/badges.ts';
import type { RunSummary } from '../src/lib/report.ts';

const checker = (family: string, median: number, speedup: number) => ({ id: `${family}@1.0.0`, family, median, speedup });
const run = (over: object = {}): RunSummary =>
  ({
    label: 'vite',
    date: '2026-12-28T20:14:29.664Z',
    source: { kind: 'ci', runner: 'ubuntu-24.04' },
    machine: { platform: 'linux-x64' },
    settings: [{ threads: 'default', checkers: [checker('tsc-rs', 1, 4.66), checker('tsgo', 4.66, 1)] }],
    parity: [
      { id: 'tsc-rs@1.0.0', differs: 0, failed: 0 },
      { id: 'tsgo@1.0.0', differs: 0, failed: 0 },
    ],
    ...over,
  }) as unknown as RunSummary;

describe('platformBadges', () => {
  it('shows the fastest checker of the newest run, and nothing for a platform without one', () => {
    const older = run({ date: '2026-11-25T10:00:00.000Z', settings: [{ threads: 'default', checkers: [checker('tsc-rs', 1, 9)] }] });
    expect(platformBadges([older, run()])).toEqual({
      'linux-x64': { schemaVersion: 1, label: 'Linux x64', message: 'tsc-rs 4.7×, Dec 28', color: 'blue' },
    });
  });

  it('passes over a checker whose diagnostics differ from the reference', () => {
    const parity = [
      { id: 'tsc-rs@1.0.0', differs: 1, failed: 0 },
      { id: 'tsgo@1.0.0', differs: 0, failed: 0 },
    ];
    expect(platformBadges([run({ parity })])['linux-x64']?.message).toBe('tsgo 1.0×, Dec 28');
  });

  it('ignores local runs and other projects', () => {
    expect(platformBadges([run({ source: { kind: 'local' } }), run({ label: 'playwright' })])).toEqual({});
  });
});
