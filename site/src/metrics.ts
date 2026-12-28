// What each metric tab of the Per pass card means, for the shared popover (variants.ts).
const METRICS: Record<string, { title: string; text: string; note: string }> = {
  wall: {
    title: 'Wall time: how long you wait',
    text: 'The time on a clock from start to finish, added up over the configs of one pass.',
    note: 'The one to read for which checker is faster.',
  },
  cpu: {
    title: 'CPU time: how much work it takes',
    text: 'The time every core spent working, added together. Four cores busy for 1 s make 1 s of wall time and 4 s of CPU time.',
    note: 'Lower leaves more of the machine free for other work and usually takes less energy.',
  },
  memory: {
    title: 'Peak memory: the most it held at once',
    text: 'The highest memory use during a pass, on the config that needed the most.',
    note: 'Compare it within one system: Windows counts it differently from macOS and Linux.',
  },
};

/** The popover's content for a metric tab; null for a name without one. */
export function metricTip(name: string): string | null {
  const m = METRICS[name];
  return m ? `<b>${m.title}</b><span>${m.text}</span><span class="variant-note">${m.note}</span>` : null;
}
