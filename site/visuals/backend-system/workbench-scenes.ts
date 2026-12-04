import {
  migrationRow,
  migrationStep,
  p,
  queueNode,
  type MigrationScene,
  type QueueTaskScene,
} from "./shared";

export const QUEUE_TASK_SCENES: readonly [QueueTaskScene, QueueTaskScene, QueueTaskScene] = [
  {
    badge: p("阶段 1 · 同步处理导致等待", "Stage 1 · Synchronous work causes waiting"),
    page: queueNode(
      p("导出页面", "Export page"),
      p("点击“导出账单”", "Clicks “Export invoices”"),
      "active",
    ),
    queue: queueNode(p("消息队列", "Message queue"), p("尚未接入", "Not used"), "blocked"),
    worker: queueNode(
      p("生成文件", "File generation"),
      p("占用当前请求处理", "Runs inside the request"),
      "active",
    ),
    result: queueNode(
      p("页面状态", "UI state"),
      p("持续等待，可能超时", "Keeps waiting and may time out"),
      "error",
    ),
    jobId: p("任务编号：未生成", "Task ID: not created"),
    evidence: p(
      "请求在文件生成期间一直未结束，页面没有可供后续查询的任务编号",
      "The request remains open during generation, with no task ID the page can check later",
    ),
    outcome: p(
      "耗时工作和页面请求绑在一起；一旦等待中断，用户难以判断任务是否仍在继续。",
      "Long-running work is tied to the page request; after an interruption, task state is unclear.",
    ),
  },
  {
    badge: p("阶段 2 · 创建任务并写入队列", "Stage 2 · Create and enqueue the task"),
    page: queueNode(
      p("导出接口", "Export API"),
      p("返回 export_104", "Returns export_104"),
      "success",
    ),
    queue: queueNode(
      p("消息队列", "Message queue"),
      p("暂存 export_104", "Buffers export_104"),
      "active",
    ),
    worker: queueNode(
      p("后台工作进程", "Background worker"),
      p("等待领取任务", "Waiting to claim the task"),
      "blocked",
    ),
    result: queueNode(
      p("页面状态", "UI state"),
      p("已排队，可继续查询", "Queued and trackable"),
      "success",
    ),
    jobId: p("任务编号：export_104", "Task ID: export_104"),
    evidence: p(
      "接口响应和队列消息都包含 export_104，页面能够用它查询状态",
      "Both the API response and queued message contain export_104, which the page can use for status checks",
    ),
    outcome: p(
      "写入队列只证明任务已被受理，不能把“已排队”显示成“导出完成”。",
      "Enqueueing proves acceptance only; queued must not be presented as completed.",
    ),
  },
  {
    badge: p("阶段 3 · 工作进程交付最终结果", "Stage 3 · Worker delivers the final result"),
    page: queueNode(
      p("导出页面", "Export page"),
      p("查询 export_104", "Checks export_104"),
      "active",
    ),
    queue: queueNode(
      p("消息队列", "Message queue"),
      p("任务已领取并确认", "Task claimed and acknowledged"),
      "success",
    ),
    worker: queueNode(
      p("后台工作进程", "Background worker"),
      p("生成文件并记录地址", "Builds the file and stores its location"),
      "success",
    ),
    result: queueNode(
      p("页面状态", "UI state"),
      p("已完成，可下载", "Completed and downloadable"),
      "success",
    ),
    jobId: p("任务编号：export_104", "Task ID: export_104"),
    evidence: p(
      "同一编号能够对上接口响应、队列消息、执行日志和最终下载状态",
      "The same ID matches the API response, queued message, worker log, and final download state",
    ),
    outcome: p(
      "验收要看到完成或失败的最终状态；重试时还要检查重复消息不会产生两份结果。",
      "Acceptance needs a completed or failed terminal state, plus duplicate-safe behavior on retries.",
    ),
  },
];

export const MIGRATION_SCENES: readonly [MigrationScene, MigrationScene, MigrationScene] = [
  {
    badge: p("阶段 1 · 旧记录没有 status", "Stage 1 · Existing rows have no status"),
    rows: [
      migrationRow("101", p("张三", "Zhang San"), p("NULL", "NULL"), "error"),
      migrationRow("102", p("李四", "Li Si"), p("NULL", "NULL"), "error"),
      migrationRow("103", p("王五", "Wang Wu"), p("NULL", "NULL"), "error"),
    ],
    steps: [
      migrationStep(p("0001_init.sql", "0001_init.sql"), p("已应用", "Applied"), "success"),
      migrationStep(
        p("直接 ADD status NOT NULL", "Direct ADD status NOT NULL"),
        p("旧记录不满足约束，迁移被拒绝", "Rejected because old rows violate the constraint"),
        "error",
      ),
      migrationStep(
        p("0002_add_status_nullable.sql", "0002_add_status_nullable.sql"),
        p("尚未执行", "Not run"),
        "blocked",
      ),
      migrationStep(
        p("0003_backfill_status.sql", "0003_backfill_status.sql"),
        p("尚未执行", "Not run"),
        "blocked",
      ),
    ],
    history: p("migration history: 0001_init", "migration history: 0001_init"),
    evidence: p(
      "执行结果明确指出旧记录的 status 为空，不能直接增加非空约束",
      "The result shows existing NULL values prevent the required constraint from being added directly",
    ),
    outcome: p(
      "先确认存量数据是否满足新规则，再决定迁移顺序；不要把失败描述成数据库“崩溃”。",
      "Inspect existing data before choosing the migration order; a rejected change is not a database crash.",
    ),
  },
  {
    badge: p("阶段 2 · 先兼容并回填旧记录", "Stage 2 · Stay compatible and backfill"),
    rows: [
      migrationRow("101", p("张三", "Zhang San"), p("active", "active"), "success"),
      migrationRow("102", p("李四", "Li Si"), p("NULL → active", "NULL → active"), "active"),
      migrationRow("103", p("王五", "Wang Wu"), p("NULL → active", "NULL → active"), "active"),
    ],
    steps: [
      migrationStep(p("0001_init.sql", "0001_init.sql"), p("已应用", "Applied"), "success"),
      migrationStep(
        p("0002_add_status_nullable.sql", "0002_add_status_nullable.sql"),
        p("已应用：允许 NULL", "Applied: NULL allowed"),
        "success",
      ),
      migrationStep(
        p("0003_backfill_status.sql", "0003_backfill_status.sql"),
        p("执行中：按业务规则回填", "Running: backfill under a business rule"),
        "active",
      ),
      migrationStep(
        p("0004_enforce_not_null.sql", "0004_enforce_not_null.sql"),
        p("等待空值归零", "Waiting for zero NULL values"),
        "blocked",
      ),
    ],
    history: p(
      "migration history: 0001 → 0002 → 0003（执行中）",
      "migration history: 0001 → 0002 → 0003 (running)",
    ),
    evidence: p(
      "回填日志记录处理行数，空值查询仍有结果，因此约束步骤继续等待",
      "The backfill log records affected rows; the NULL query still returns rows, so enforcement waits",
    ),
    outcome: p(
      "先让结构兼容新旧代码，再转换存量数据；是否能不停机还取决于应用和数据库方案。",
      "Make the schema compatible before transforming old data; downtime depends on the wider deployment design.",
    ),
  },
  {
    badge: p("阶段 3 · 空值归零后收紧约束", "Stage 3 · Enforce after NULL count reaches zero"),
    rows: [
      migrationRow("101", p("张三", "Zhang San"), p("active", "active"), "success"),
      migrationRow("102", p("李四", "Li Si"), p("active", "active"), "success"),
      migrationRow("103", p("王五", "Wang Wu"), p("active", "active"), "success"),
    ],
    steps: [
      migrationStep(p("0001_init.sql", "0001_init.sql"), p("已应用", "Applied"), "success"),
      migrationStep(
        p("0002_add_status_nullable.sql", "0002_add_status_nullable.sql"),
        p("已应用", "Applied"),
        "success",
      ),
      migrationStep(
        p("0003_backfill_status.sql", "0003_backfill_status.sql"),
        p("已完成：NULL 数量为 0", "Complete: NULL count is zero"),
        "success",
      ),
      migrationStep(
        p("0004_enforce_not_null.sql", "0004_enforce_not_null.sql"),
        p("已应用：NOT NULL 生效", "Applied: NOT NULL enforced"),
        "success",
      ),
    ],
    history: p(
      "migration history: 0001 → 0002 → 0003 → 0004",
      "migration history: 0001 → 0002 → 0003 → 0004",
    ),
    evidence: p(
      "空值查询返回 0，迁移记录完整，新旧应用读写检查均通过",
      "The NULL query returns zero, migration history is complete, and old/new application checks pass",
    ),
    outcome: p(
      "这些证据只验收本次变更；迁移记录不是数据备份，破坏性操作仍需恢复方案。",
      "This evidence accepts this change only; migration history is not a backup for destructive operations.",
    ),
  },
];
