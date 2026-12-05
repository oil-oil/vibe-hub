type PrefetchJob = { readonly run: () => void | Promise<unknown> };

interface NetworkInformationLike {
  readonly saveData?: boolean;
  readonly effectiveType?: string;
}

/** Hover dwell before speculative prefetch; filters accidental pass-throughs while winning ~100ms+ before click. */
export const HOVER_PREFETCH_DELAY_MS = 45;

/** Respect user Data Saver / 2G signals for speculative hover & idle warmups (never blocks explicit pointerdown/click). */
export function shouldSkipSpeculativePrefetch(): boolean {
  if (typeof navigator === "undefined") return false;
  const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (!connection) return false;
  if (connection.saveData) return true;
  return connection.effectiveType === "slow-2g" || connection.effectiveType === "2g";
}

/** 短暂停留后预加载；离开取消排队任务，已经开始的请求交给资源缓存复用。 */
export function createIntentPrefetchQueue(concurrency = 2) {
  const waiting = new Set<PrefetchJob>();
  let running = 0;
  const drain = () => {
    for (const job of waiting) {
      if (running >= concurrency) break;
      waiting.delete(job);
      running += 1;
      void Promise.resolve()
        .then(job.run)
        .catch(() => {})
        .finally(() => {
          running -= 1;
          drain();
        });
    }
  };

  return (run: PrefetchJob["run"], delay = 140) => {
    const job = { run };
    const timer = setTimeout(() => {
      waiting.add(job);
      drain();
    }, delay);
    return () => {
      clearTimeout(timer);
      waiting.delete(job);
    };
  };
}

export const scheduleIntentPrefetch = createIntentPrefetchQueue(3);
