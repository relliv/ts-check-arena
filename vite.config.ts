import tailwindcss from '@tailwindcss/vite';
import { execFileSync } from 'node:child_process';
import { defineConfig, type Plugin } from 'vite';
import { platformBadges } from './src/lib/badges.ts';
import type { RunSummary } from './src/lib/report.ts';
import { openedRun } from './src/lib/view.ts';

// The site reads results/*/summary.json at build time, plus the runs CI committed
// to the data branch, read from git so `pnpm dev` shows them without a checkout.
// ARENA_SITE_PRIVATE=1 also shows results/private/ runs, for a local preview
// only: never deploy that build.
export default defineConfig({
  root: 'site',
  base: './',
  plugins: [tailwindcss(), dataBranch(), badges()],
  define: {
    __ARENA_PRIVATE__: JSON.stringify(process.env['ARENA_SITE_PRIVATE'] === '1'),
  },
  server: { fs: { allow: ['..'] } },
  // ECharts, tree-shaken to the charts the site uses, is most of the bundle.
  build: { outDir: '../dist', emptyOutDir: true, chunkSizeWarningLimit: 800 },
});

const DATA_REF = 'refs/remotes/origin/data';

/** `virtual:arena-data`: every summary.json on the data branch, plus the run `arena run --open` shows, as a JSON array. */
function dataBranch(): Plugin {
  const id = 'virtual:arena-data';
  let command: 'serve' | 'build' = 'build';
  return {
    name: 'arena-data-branch',
    configResolved: config => {
      command = config.command;
    },
    resolveId: source => (source === id ? `\0${id}` : null),
    load: source => (source === `\0${id}` ? `export default ${JSON.stringify([...dataBranchRuns(), ...openedRun(command)])};` : null),
  };
}

/** `badges/<platform>.json` next to the site, read by shields.io for the README. */
function badges(): Plugin {
  return {
    name: 'arena-badges',
    apply: 'build',
    generateBundle() {
      for (const [platform, badge] of Object.entries(platformBadges(dataBranchRuns()))) {
        this.emitFile({ type: 'asset', fileName: `badges/${platform}.json`, source: `${JSON.stringify(badge)}\n` });
      }
    },
  };
}

function dataBranchRuns(): RunSummary[] {
  const git = (...args: string[]): string =>
    execFileSync('git', args, { cwd: import.meta.dirname, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 15_000 });
  try {
    git('fetch', '--quiet', 'origin', `+refs/heads/data:${DATA_REF}`);
  } catch {
    // Offline, or no data branch yet: whatever was fetched last time still shows.
  }
  let dirs: string[];
  try {
    dirs = git('ls-tree', '--name-only', DATA_REF, 'results/').trim().split('\n').filter(Boolean);
  } catch {
    return [];
  }
  const runs: RunSummary[] = [];
  for (const dir of dirs) {
    try {
      runs.push(JSON.parse(git('show', `${DATA_REF}:${dir}/summary.json`)) as RunSummary);
    } catch {
      // index.json, or a directory without a summary.
    }
  }
  return runs;
}
