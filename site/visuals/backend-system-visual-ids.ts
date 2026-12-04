export const BACKEND_SYSTEM_VISUAL_IDS = [
  "transaction",
  "atomicity",
  "database-write",
  "idempotency",
  "side-effect",
  "process",
  "thread",
  "coroutine",
  "lock",
  "race-condition",
  "enqueue",
  "message-consumer",
  "backpressure",
  "circuit-breaker",
  "lease",
  "distributed-system",
  "single-instance",
  "multi-instance",
  "audit-log",
  "load-testing",
  "message-queue",
  "database-migration",
] as const;

export type BackendSystemVisualId = (typeof BACKEND_SYSTEM_VISUAL_IDS)[number];

export const BACKEND_SYSTEM_VISUAL_ID_SET = new Set<string>(BACKEND_SYSTEM_VISUAL_IDS);
