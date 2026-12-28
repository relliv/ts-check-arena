// `arena run --open`: the site on this machine with one run on screen, until Ctrl+C.
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { ROOT } from './paths.ts';
import type { RunSummary } from './report.ts';

/** The run folder vite.config.ts adds to the site, set by viewRun for its own server. */
const OPENED_RUN = 'ARENA_OPENED_RUN';

/** The run being viewed. Only ever for the dev server: a build is published, and the run may be private. */
export function openedRun(command: 'serve' | 'build', env: NodeJS.ProcessEnv = process.env): RunSummary[] {
  const dir = env[OPENED_RUN];
  if (command !== 'serve' || !dir) return [];
  return [JSON.parse(readFileSync(join(dir, 'summary.json'), 'utf8')) as RunSummary];
}

/** Serves the site and opens it on the run in `dir`. The process stays up until it is interrupted. */
export async function viewRun(dir: string): Promise<void> {
  process.env[OPENED_RUN] = dir;
  // Imported here: only this command needs vite.
  const { createServer } = await import('vite');
  const path = `/?run=${encodeURIComponent(basename(dir))}`;
  const server = await createServer({ configFile: join(ROOT, 'vite.config.ts'), logLevel: 'warn', server: { open: path } });
  await server.listen();
  const base = server.resolvedUrls?.local[0] ?? `http://localhost:${server.config.server.port}/`;
  console.log(`open: ${new URL(path, base).href} (Ctrl+C to stop)`);
  for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) process.on(signal, () => process.exit(0));
}
