import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openedRun } from '../src/lib/view.ts';

describe('openedRun', () => {
  let dir: string;
  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), 'arena-view-'));
    writeFileSync(join(dir, 'summary.json'), '{"id":"a-run"}');
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it('gives the dev server the run being viewed', () => {
    expect(openedRun('serve', { ARENA_OPENED_RUN: dir })).toEqual([{ id: 'a-run' }]);
    expect(openedRun('serve', {})).toEqual([]);
  });

  it('never puts it in a build, which may be published', () => {
    expect(openedRun('build', { ARENA_OPENED_RUN: dir })).toEqual([]);
  });
});
